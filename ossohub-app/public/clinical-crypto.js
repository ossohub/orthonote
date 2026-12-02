/* Cifra da sala clínica (OssoHub).
   Isto é criptografia em repouso: a chave aleatória fica em clinical_room_keys,
   no mesmo banco, legível pela sessão do dono. Não é ponta a ponta.
   v3  — AES-256-GCM com chave aleatória de 32 bytes (sala da conta).
   v3p — AES-256-GCM + PBKDF2-SHA256 (senha manual, 600 000 iterações).
   v2  — só leitura, para migrar o formato antigo (AES-CBC + PBKDF2 10 000).
   O formato v1 (EVP_BytesToKey / MD5 do CryptoJS) não é mais lido. */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.OssoCrypto = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  const PBKDF2_ITERATIONS = 600000;
  const textEncoder = new TextEncoder();
  const textDecoder = new TextDecoder();

  function bytesToB64(bytes) {
    let s = "";
    for (let i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
    return btoa(s);
  }

  function b64ToBytes(b64) {
    const s = atob(b64);
    const out = new Uint8Array(s.length);
    for (let i = 0; i < s.length; i++) out[i] = s.charCodeAt(i);
    return out;
  }

  function hexToBytes(hex) {
    if (hex.length % 2 !== 0) throw new Error("hex");
    const out = new Uint8Array(hex.length / 2);
    for (let i = 0; i < out.length; i++) out[i] = parseInt(hex.substr(i * 2, 2), 16);
    return out;
  }

  function importRawKey(raw, usages) {
    return crypto.subtle.importKey("raw", raw, { name: "AES-GCM" }, false, usages);
  }

  async function encryptWithKey(data, keyB64) {
    const key = await importRawKey(b64ToBytes(keyB64), ["encrypt"]);
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const plain = textEncoder.encode(JSON.stringify({ _v: "ossohub-3", ...data }));
    const buf = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, plain);
    return "v3:" + bytesToB64(iv) + ":" + bytesToB64(new Uint8Array(buf));
  }

  async function decryptWithKey(payload, keyB64) {
    try {
      if (typeof payload !== "string" || !payload.startsWith("v3:")) return null;
      const parts = payload.split(":");
      if (parts.length !== 3) return null;
      const iv = b64ToBytes(parts[1]);
      const cipher = b64ToBytes(parts[2]);
      if (iv.length !== 12) return null;
      const key = await importRawKey(b64ToBytes(keyB64), ["decrypt"]);
      const buf = await crypto.subtle.decrypt({ name: "AES-GCM", iv }, key, cipher);
      const obj = JSON.parse(textDecoder.decode(buf));
      return obj && obj._v === "ossohub-3" ? obj : null;
    } catch (e) {
      return null;
    }
  }

  async function derivePasswordKey(password, salt, iterations, usages) {
    const base = await crypto.subtle.importKey(
      "raw",
      textEncoder.encode(password),
      "PBKDF2",
      false,
      ["deriveKey"]
    );
    return crypto.subtle.deriveKey(
      { name: "PBKDF2", salt, iterations, hash: "SHA-256" },
      base,
      { name: "AES-GCM", length: 256 },
      false,
      usages
    );
  }

  async function encryptWithPassword(data, password) {
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const key = await derivePasswordKey(password, salt, PBKDF2_ITERATIONS, ["encrypt"]);
    const plain = textEncoder.encode(JSON.stringify({ _v: "ossohub-3", ...data }));
    const buf = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, plain);
    return "v3p:" + PBKDF2_ITERATIONS + ":" + bytesToB64(salt) + ":" + bytesToB64(iv) + ":" + bytesToB64(new Uint8Array(buf));
  }

  async function decryptWithPassword(payload, password) {
    try {
      if (typeof payload !== "string" || !payload.startsWith("v3p:")) return null;
      const parts = payload.split(":");
      if (parts.length !== 5) return null;
      const iterations = Number(parts[1]);
      if (!Number.isInteger(iterations) || iterations < 100000 || iterations > 1000000) return null;
      const salt = b64ToBytes(parts[2]);
      const iv = b64ToBytes(parts[3]);
      const cipher = b64ToBytes(parts[4]);
      if (salt.length < 16 || iv.length !== 12) return null;
      const key = await derivePasswordKey(password, salt, iterations, ["decrypt"]);
      const buf = await crypto.subtle.decrypt({ name: "AES-GCM", iv }, key, cipher);
      const obj = JSON.parse(textDecoder.decode(buf));
      return obj && obj._v === "ossohub-3" ? obj : null;
    } catch (e) {
      return null;
    }
  }

  /* Lê o formato v2 (AES-256-CBC, PBKDF2-SHA256, 10 000 iterações).
     Não grava mais nesse formato. Retorna null para v1 e para lixo. */
  async function decryptV2(payload, password) {
    try {
      if (typeof payload !== "string" || !payload.startsWith("v2:")) return null;
      const rest = payload.slice(3);
      const colon = rest.indexOf(":");
      if (colon < 0) return null;
      const header = rest.slice(0, colon);
      const cipherB64 = rest.slice(colon + 1);
      if (!/^[0-9a-f]{64}$/i.test(header)) return null;
      const salt = hexToBytes(header.slice(0, 32));
      const iv = hexToBytes(header.slice(32, 64));
      const cipher = b64ToBytes(cipherB64);
      const base = await crypto.subtle.importKey(
        "raw",
        textEncoder.encode(password),
        "PBKDF2",
        false,
        ["deriveKey"]
      );
      const key = await crypto.subtle.deriveKey(
        { name: "PBKDF2", salt, iterations: 10000, hash: "SHA-256" },
        base,
        { name: "AES-CBC", length: 256 },
        false,
        ["decrypt"]
      );
      const buf = await crypto.subtle.decrypt({ name: "AES-CBC", iv }, key, cipher);
      const obj = JSON.parse(textDecoder.decode(buf));
      return obj && obj._v === "ossohub-2" ? obj : null;
    } catch (e) {
      return null;
    }
  }

  /* URL de figura que pode ir para um atributo HTML. Recusa javascript:, SVG e caminhos fora de /img. */
  function figuraPermitida(src) {
    if (typeof src !== "string" || src.length === 0 || src.length > 1200000) return false;
    if (/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(src)) return true;
    if (src.includes("..") || src.includes("\\") || /[\u0000-\u001f]/.test(src)) return false;
    return /^\/img\/(cl|va|pe)\/[^/\\?#"'<>]+\.(jpe?g|png|webp)$/i.test(src);
  }

  /* permission-denied (regras publicadas, até para doc inexistente) segue em frente.
     Não é migração concluída e não autoriza apagar. Rede continua erro. */
  function classificarFalhaLegada(erro) {
    const code = String((erro && erro.code) || "").replace(/^firestore\//, "");
    const msg = String((erro && erro.message) || "");
    if (code === "permission-denied" || /insufficient permissions|permission-denied/i.test(msg)) return "negado";
    if (
      code === "unavailable" ||
      code === "deadline-exceeded" ||
      code === "cancelled" ||
      /network|offline|failed to fetch|unavailable/i.test(msg)
    ) return "erro-rede";
    return "erro";
  }

  function seguirAposLeituraLegada(status) {
    if (status === "negado") return { abrir: true, gravarVazia: false, apagar: false, migrado: false };
    if (status === "erro" || status === "erro-rede") return { abrir: false, gravarVazia: false, apagar: false, migrado: false };
    if (status === "ok") return { abrir: true, gravarVazia: false, apagar: false, migrado: true };
    return { abrir: true, gravarVazia: true, apagar: false, migrado: false };
  }

  return {
    PBKDF2_ITERATIONS,
    encryptWithKey,
    decryptWithKey,
    encryptWithPassword,
    decryptWithPassword,
    decryptV2,
    figuraPermitida,
    classificarFalhaLegada,
    seguirAposLeituraLegada,
  };
});
