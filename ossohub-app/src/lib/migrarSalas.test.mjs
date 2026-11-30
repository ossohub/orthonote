import assert from "node:assert/strict";
import test from "node:test";
import { apagarNestaExecucao, conteudoSalaIgual, planoMigracao } from "../../scripts/migrar-salas-firestore.mjs";

test("conteúdo igual ignora a versão da cifra", () => {
  assert.equal(
    conteudoSalaIgual({ _v: "ossohub-2", anamnese: { nome: "Ana" } }, { _v: "ossohub-3", anamnese: { nome: "Ana" } }),
    true
  );
  assert.equal(conteudoSalaIgual({ anamnese: { nome: "Ana" } }, { anamnese: { nome: "Bia" } }), false);
});

test("plano não apaga em conflito e não grava de novo se já conferiu", () => {
  assert.deepEqual(planoMigracao({ temFirestore: true, temSupabase: false, iguais: false }), { acao: "gravar", apagar: true });
  assert.deepEqual(planoMigracao({ temFirestore: true, temSupabase: true, iguais: true }), { acao: "ja-migrado", apagar: true });
  assert.deepEqual(planoMigracao({ temFirestore: true, temSupabase: true, iguais: false }), { acao: "conflito", apagar: false });
});

test("qualquer erro na execução impede apagar, e dry-run nunca apaga", () => {
  const ok = [{ erro: false }, { erro: false }];
  assert.equal(apagarNestaExecucao(ok, false), false);
  assert.equal(apagarNestaExecucao(ok, true), true);
  assert.equal(apagarNestaExecucao([{ erro: false }, { erro: true }], true), false);
});
