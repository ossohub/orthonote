#!/usr/bin/env node
/**
 * Migra rooms/{userId} do Firestore para clinical_rooms / clinical_room_keys.
 *
 * Não grava chave nenhuma neste arquivo. Lê só variáveis de ambiente:
 *   FIREBASE_SERVICE_ACCOUNT_JSON   JSON da service account (uma linha)
 *   SUPABASE_URL                    URL do projeto (ou NEXT_PUBLIC_SUPABASE_URL)
 *   SUPABASE_SERVICE_ROLE_KEY       service_role, só no servidor
 *
 * Padrão: --dry-run (não grava e não apaga).
 * Para aplicar: node scripts/migrar-salas-firestore.mjs --apply
 *
 * Se qualquer usuário falhar, esta execução não apaga documento nenhum.
 * Rodar de novo é seguro: sala já conferida no Supabase é só revalidada.
 */
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";
import path from "node:path";

const require = createRequire(import.meta.url);
const Osso = require("../public/clinical-crypto.js");

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function conteudoSalaIgual(a, b) {
  const limpo = (obj) => {
    if (!obj || typeof obj !== "object") return "";
    const copia = { ...obj };
    delete copia._v;
    return JSON.stringify(copia);
  };
  return limpo(a) === limpo(b);
}

export function planoMigracao({ temFirestore, temSupabase, iguais }) {
  if (!temFirestore) return { acao: "ausente", apagar: false };
  if (temSupabase && !iguais) return { acao: "conflito", apagar: false };
  if (!temSupabase) return { acao: "gravar", apagar: true };
  return { acao: "ja-migrado", apagar: true };
}

export function apagarNestaExecucao(resultados, aplicar) {
  if (!aplicar) return false;
  return resultados.every((r) => !r.erro);
}

function args() {
  const argv = process.argv.slice(2);
  const ajuda = argv.includes("--help") || argv.includes("-h");
  const aplicar = argv.includes("--apply") && !argv.includes("--dry-run");
  return { ajuda, aplicar };
}

function log(userId, mensagem) {
  console.log(`${userId}\t${mensagem}`);
}

async function main() {
  const { ajuda, aplicar } = args();
  if (ajuda) {
    console.log("Uso: node scripts/migrar-salas-firestore.mjs [--apply]");
    console.log("Sem --apply, só mostra o que faria (dry-run).");
    return;
  }

  const supabaseUrl = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const serviceAccountRaw = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
  if (!supabaseUrl || !serviceKey || !serviceAccountRaw) {
    console.error("Defina FIREBASE_SERVICE_ACCOUNT_JSON, SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY.");
    process.exitCode = 1;
    return;
  }

  let serviceAccount;
  try {
    serviceAccount = JSON.parse(serviceAccountRaw);
  } catch {
    console.error("FIREBASE_SERVICE_ACCOUNT_JSON não é um JSON válido.");
    process.exitCode = 1;
    return;
  }

  const { createClient } = await import("@supabase/supabase-js");
  let admin;
  try {
    const carregado = await import("firebase-admin");
    admin = carregado.default ?? carregado;
  } catch {
    console.error("Instale o Admin SDK nesta pasta: npm install firebase-admin");
    process.exitCode = 1;
    return;
  }

  if (!admin.apps.length) {
    admin.initializeApp({ credential: admin.credential.cert(serviceAccount) });
  }
  const firestore = admin.firestore();
  const supabase = createClient(supabaseUrl, serviceKey, { auth: { persistSession: false } });

  console.log(aplicar ? "Modo: aplicar" : "Modo: dry-run (nada será gravado nem apagado)");
  const salas = await firestore.collection("rooms").get();
  const resultados = [];
  const lidosEm = new Map();

  for (const doc of salas.docs) {
    const userId = doc.id;
    if (!UUID_RE.test(userId)) {
      log(userId, "ignorado (não é user id de conta); não será apagado");
      resultados.push({ userId, erro: false, apagar: false });
      continue;
    }

    lidosEm.set(userId, doc.updateTime);
    const enc = doc.get("enc");
    if (typeof enc !== "string" || !enc.startsWith("v2:")) {
      log(userId, "erro: documento sem ciphertext v2; não será apagado");
      resultados.push({ userId, erro: true, apagar: false });
      continue;
    }

    const plain = await Osso.decryptV2(enc, `ossohub-clinical-${userId}`);
    if (!plain) {
      log(userId, "erro: não foi possível decifrar o v2; não será apagado");
      resultados.push({ userId, erro: true, apagar: false });
      continue;
    }

    const { data: room, error: roomError } = await supabase
      .from("clinical_rooms")
      .select("ciphertext")
      .eq("user_id", userId)
      .maybeSingle();
    const { data: keyRow, error: keyError } = await supabase
      .from("clinical_room_keys")
      .select("key_b64")
      .eq("user_id", userId)
      .maybeSingle();
    if (roomError || keyError) {
      log(userId, "erro: falha ao ler o Supabase; não será apagado");
      resultados.push({ userId, erro: true, apagar: false });
      continue;
    }

    let supabasePlain = null;
    if (room?.ciphertext && keyRow?.key_b64) {
      supabasePlain = await Osso.decryptWithKey(room.ciphertext, keyRow.key_b64);
    }
    const plano = planoMigracao({
      temFirestore: true,
      temSupabase: Boolean(supabasePlain),
      iguais: Boolean(supabasePlain) && conteudoSalaIgual(plain, supabasePlain),
    });

    if (plano.acao === "conflito") {
      log(userId, "erro: Supabase já tem outra sala; não será sobrescrito nem apagado");
      resultados.push({ userId, erro: true, apagar: false });
      continue;
    }

    if (plano.acao === "ja-migrado") {
      log(userId, aplicar ? "já migrado; apaga a antiga só se ninguém falhar" : "dry-run: já migrado, apagaria a antiga");
      resultados.push({ userId, erro: false, apagar: true });
      continue;
    }

    if (!aplicar) {
      log(userId, "dry-run: gravaria v3 e, se todos passarem, apagaria a antiga");
      resultados.push({ userId, erro: false, apagar: true });
      continue;
    }

    const keyB64 = keyRow?.key_b64 || Buffer.from(crypto.getRandomValues(new Uint8Array(32))).toString("base64");
    if (!keyRow?.key_b64) {
      const { error } = await supabase.from("clinical_room_keys").insert({ user_id: userId, key_b64: keyB64 });
      if (error) {
        log(userId, "erro: não gravou a chave; não será apagado");
        resultados.push({ userId, erro: true, apagar: false });
        continue;
      }
    }

    const ciphertext = await Osso.encryptWithKey(plain, keyB64);
    const { error: saveError } = await supabase.from("clinical_rooms").upsert(
      { user_id: userId, ciphertext, updated_at: new Date().toISOString() },
      { onConflict: "user_id" }
    );
    if (saveError) {
      log(userId, "erro: não gravou o ciphertext; não será apagado");
      resultados.push({ userId, erro: true, apagar: false });
      continue;
    }

    const { data: conferido } = await supabase
      .from("clinical_rooms")
      .select("ciphertext")
      .eq("user_id", userId)
      .maybeSingle();
    const deVolta = conferido?.ciphertext
      ? await Osso.decryptWithKey(conferido.ciphertext, keyB64)
      : null;
    if (!deVolta || !conteudoSalaIgual(plain, deVolta)) {
      log(userId, "erro: a sala gravada não conferiu; não será apagado");
      resultados.push({ userId, erro: true, apagar: false });
      continue;
    }

    log(userId, "gravado e conferido; apaga a antiga só se ninguém falhar");
    resultados.push({ userId, erro: false, apagar: true });
  }

  const apagar = apagarNestaExecucao(resultados, aplicar);
  if (!apagar) {
    if (resultados.some((r) => r.erro)) {
      console.log("Houve erro. Nenhum documento do Firestore foi apagado.");
      process.exitCode = 1;
    } else {
      console.log("Dry-run concluído. Nada foi gravado nem apagado.");
    }
    return;
  }

  for (const item of resultados) {
    if (!item.apagar) continue;
    const lido = lidosEm.get(item.userId);
    try {
      await firestore.collection("rooms").doc(item.userId).delete(
        lido ? { lastUpdateTime: lido } : undefined
      );
      log(item.userId, "sala antiga apagada");
    } catch (erro) {
      const codigo = erro && (erro.code === 9 || /failed-precondition|ABORTED/i.test(String(erro.message || "")));
      log(item.userId, codigo
        ? "não apaguei: o documento mudou depois da leitura"
        : "não apaguei: a exclusão condicional falhou");
    }
  }
  console.log("Migração concluída.");
}

const direto = process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url;
if (direto) {
  main().catch((erro) => {
    console.error(erro instanceof Error ? erro.message : "Falha na migração.");
    process.exitCode = 1;
  });
}
