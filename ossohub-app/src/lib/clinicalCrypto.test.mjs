import assert from "node:assert/strict";
import { createRequire } from "node:module";
import test from "node:test";

const Osso = createRequire(import.meta.url)("../../public/clinical-crypto.js");

const sample = { anamnese: { nome: "Ana", idade: "40" }, nota: { texto: "dor no joelho" } };

test("AES-GCM com chave aleatória faz round-trip e rejeita outra chave", async () => {
  const raw = crypto.getRandomValues(new Uint8Array(32));
  let s = "";
  for (const b of raw) s += String.fromCharCode(b);
  const key = btoa(s);
  const other = btoa("0123456789abcdef0123456789abcdef");
  const enc = await Osso.encryptWithKey(sample, key);
  assert.match(enc, /^v3:/);
  const back = await Osso.decryptWithKey(enc, key);
  assert.equal(back.anamnese.nome, "Ana");
  assert.equal(back._v, "ossohub-3");
  assert.equal(await Osso.decryptWithKey(enc, other), null);
  assert.equal(await Osso.decryptWithKey("v2:nao", key), null);
});

test("senha manual usa PBKDF2 >= 600k e não abre com senha errada", async () => {
  const enc = await Osso.encryptWithPassword(sample, "senha-manual-forte");
  assert.match(enc, /^v3p:600000:/);
  const back = await Osso.decryptWithPassword(enc, "senha-manual-forte");
  assert.equal(back.nota.texto, "dor no joelho");
  assert.equal(await Osso.decryptWithPassword(enc, "outra-senha-manual"), null);
  assert.equal(await Osso.decryptWithPassword("v3p:10:aa:bb:cc", "senha-manual-forte"), null);
});

test("v2 do CryptoJS ainda é lido e v1 EVP/MD5 não é", async () => {
  // Vetor gerado com crypto-js 4.2.0 (PBKDF2-SHA256, 10 000, AES-256-CBC).
  const password = "ossohub-clinical-11111111-2222-4333-8444-555555555555";
  const payload = "v2:00112233445566778899aabbccddeeffffeeddccbbaa99887766554433221100:I5esgAJecU9PRXoJn/2ZZYKxVA+wGt6HmG743KpPl66qpoGE6Nm8Kc2LV/biUYysVG5hpB41U/OvAX6bWxbvkQ==";
  const back = await Osso.decryptV2(payload, password);
  assert.equal(back.anamnese.nome, "Paciente v2");
  assert.equal(await Osso.decryptV2(payload, "senha-errada"), null);
  const v1 = "U2FsdGVkX1+mA9qzpF4DB5epGowoxazqAh034jaPzxaR0EWL6ZjbxUTmaTYDfA4CJX25clw5mZpIWtWZbZejJA==";
  assert.equal(await Osso.decryptV2(v1, password), null);
});

test("permission-denied na sala antiga segue sem gravar vazio e sem apagar", () => {
  assert.equal(Osso.classificarFalhaLegada({ code: "permission-denied" }), "negado");
  assert.equal(Osso.classificarFalhaLegada({ message: "Missing or insufficient permissions." }), "negado");
  assert.equal(Osso.classificarFalhaLegada({ code: "unavailable" }), "erro-rede");
  assert.equal(Osso.classificarFalhaLegada({ code: "deadline-exceeded" }), "erro-rede");
  const negado = Osso.seguirAposLeituraLegada("negado");
  assert.equal(negado.abrir, true);
  assert.equal(negado.gravarVazia, false);
  assert.equal(negado.apagar, false);
  assert.equal(negado.migrado, false);
  const rede = Osso.seguirAposLeituraLegada("erro-rede");
  assert.equal(rede.abrir, false);
  assert.equal(rede.apagar, false);
  const ausente = Osso.seguirAposLeituraLegada("ausente");
  assert.equal(ausente.gravarVazia, true);
  assert.equal(ausente.apagar, false);
  assert.equal(Osso.seguirAposLeituraLegada("ok").apagar, false);
});

test("figuraPermitida recusa javascript, SVG e path traversal", () => {
  assert.equal(Osso.figuraPermitida("/img/cl/garden_cb.jpg"), true);
  assert.equal(Osso.figuraPermitida("/img/va/va-joelho.jpg"), true);
  assert.equal(Osso.figuraPermitida("data:image/jpeg;base64,aaaa"), true);
  assert.equal(Osso.figuraPermitida("data:image/svg+xml;base64,aaaa"), false);
  assert.equal(Osso.figuraPermitida("javascript:alert(1)"), false);
  assert.equal(Osso.figuraPermitida("/img/cl/../../.env"), false);
  assert.equal(Osso.figuraPermitida("https://evil.example/a.jpg"), false);
  assert.equal(Osso.figuraPermitida("/img/cl/x.jpg\" onload=\"alert(1)"), false);
});
