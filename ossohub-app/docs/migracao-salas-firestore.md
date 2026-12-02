# Migração das salas clínicas (Firestore → Supabase)

Ordem obrigatória: **merge e deploy do app primeiro**, depois o `--apply`, depois as regras do Firestore. Publicar as regras antes disso faz o navegador levar `permission-denied` até para sala que não existe.

Isto é criptografia **em repouso**. A chave aleatória fica em `clinical_room_keys`, no mesmo banco que o ciphertext, protegida por RLS para a sessão do dono. Quem tem a `service_role` lê a chave e o ciphertext. Não é ponta a ponta. Vault, ou um schema fora da API pública, fica para outro PR.

Não coloque a service account nem a `service_role` no repositório.

## Flag da migração no navegador

`public/clinical-config.js` tem `OSSOHUB_LEGACY_BROWSER_MIGRATION`.

- `true` (valor neste PR, até o dia das regras): o app ainda tenta ler a sala v2 no Firestore e copiar para o Supabase.
- `false`: o app não lê mais o Firestore para a sala.

No dia em que as regras forem publicadas, `OSSOHUB_LEGACY_BROWSER_MIGRATION` passa para `false`, com commit e deploy nesse mesmo dia, junto da publicação das regras. Não há janela depois disso para o navegador ler salas antigas.

`permission-denied` não trava a sala: o app segue em frente, não grava sala vazia, não marca migração e não apaga nada. Erro de rede continua sendo erro, com “Tentar de novo”.

## 0. Backup e regras atuais

```bash
gcloud firestore export gs://SEU_BUCKET/ossohub-salas-$(date +%Y%m%d) --project=ossohub-29c29
```

Guarde as regras que estão no ar, antes de publicar as novas:

```bash
firebase firestore:rules get > firestore.rules.backup
```

Se a CLI não tiver esse comando, copie as regras atuais no console (Firestore → Regras) para um arquivo seu. Sem o backup do banco, não rode o `--apply`.

## 1. Merge e deploy

O merge e o deploy na Vercel ficam com o Roberto. Nesse deploy a flag ainda está `true`. Rode antes, no SQL Editor:

1. `supabase/migrations/20261130120000_seguranca_sala_perfil_storage.sql`
2. `supabase/migrations/20261130183000_sala_crm_uma_vez_e_lgpd.sql`

Nesse momento as regras antigas do Firestore continuam. A sala abre. Quem ainda não foi migrado pelo script pode ser copiado pelo navegador, se a leitura funcionar.

## 2. Ensaio e apply

Na pasta `ossohub-app`. Não use `npm install firebase-admin` sem `--no-save`: isso alteraria `package.json` e o lockfile.

```bash
export FIREBASE_SERVICE_ACCOUNT_JSON='{"type":"service_account",...}'
export SUPABASE_URL='https://SEU_PROJETO.supabase.co'
export SUPABASE_SERVICE_ROLE_KEY='...'
npm install --no-save firebase-admin
node scripts/migrar-salas-firestore.mjs
node scripts/migrar-salas-firestore.mjs --apply
```

O padrão é dry-run. O `--apply` decifra cada `rooms/{userId}` v2, grava, relê e confere. A exclusão usa `lastUpdateTime` da leitura: se o documento mudou depois, ele não é apagado. Sala que não é UUID de conta (sala manual) não é decifrada e não é apagada: a senha foi escolhida pelo médico e o servidor não a tem.

## 3. Regras no mesmo dia, mesmo com erro no apply

Publique as regras no mesmo dia, **também se o `--apply` tiver falhado** em alguma sala. O backup do passo 0 existe. Uma sala v1 ou um conflito não pode deixar todas as salas antigas legíveis.

No mesmo commit do dia das regras, em `public/clinical-config.js`:

```javascript
var OSSOHUB_LEGACY_BROWSER_MIGRATION = false;
```

Faça o commit, o deploy desse arquivo e a publicação das regras no mesmo dia. Não deixe a flag `true` depois que `rooms` estiver negado.

```bash
cd firebase
firebase deploy --only firestore:rules
```

Dê o custom claim `admin: true` ao admin do Firebase antes, e peça para ele entrar de novo. Sem o claim, a escrita de imagens globais e a leitura das sugestões passam a ser negadas.

O que sobrar no Firestore (v1, conflito, sala que mudou no meio da exclusão, sala manual) se trata a partir do export, com o Admin SDK, não deixando a coleção aberta.

## Salas manuais

Não há janela de migração para sala manual. O `firestore.rules` final é publicado direto. O script não migra essas salas: o id não é o `userId` e a senha foi escolhida pelo médico, então o servidor não decifra. Depois das regras elas ficam inacessíveis no app. Se um médico pedir a sala, recupere do backup do passo 0. Não reabra as regras de produção para isso.

### Recuperar uma sala manual a partir do export

1. Importe o export num projeto Firestore separado, não por cima da produção:

```bash
gcloud firestore import gs://SEU_BUCKET/ossohub-salas-DATA --project=PROJETO_TEMPORARIO
```

2. No console desse projeto, abra `rooms/{nomeDaSala}`. O nome é o que o médico digitava (não o UUID da conta). O campo é `enc`.

3. Se `enc` começa com `v2:`, a senha é a que o médico usava na sala, não `ossohub-clinical-...`. O formato é `v2:` + salt em hex (32 caracteres) + iv em hex (32 caracteres) + `:` + ciphertext em base64. A cifra é AES-256-CBC com PBKDF2-SHA256 e 10 000 iterações. Numa máquina local, com a senha que ele informar:

```bash
node --input-type=module -e '
import { createRequire } from "node:module";
const Osso = createRequire(import.meta.url)("./public/clinical-crypto.js");
const enc = process.env.ENC;
const senha = process.env.SENHA;
console.log(JSON.stringify(await Osso.decryptV2(enc, senha), null, 2));
'
```

Rode isso na pasta `ossohub-app`, com `ENC` e `SENHA` só no ambiente. O JSON tem anamnese, prescrição, receituário, laudo, atestado e notas. Entregue esse conteúdo ao médico. Não grave de volta no Firestore de produção.

4. Se `enc` não começa com `v2:`, é o formato v1, que este app não decifra mais. Guarde o export e trate esse caso à parte. Não publique de novo as regras abertas por causa disso.

## Rollback

Regras: publique de novo o arquivo guardado no passo 0 (`firebase deploy --only firestore:rules` apontando para `firestore.rules.backup`, ou cole no console).

App: na Vercel, promova o deployment anterior (Deployments → o que estava no ar → Promote). Se a flag já foi para `false`, volte `clinical-config.js` para `true` só se as regras antigas também voltarem; com as regras novas e a flag `true`, o app segue em frente no `permission-denied` e não apaga sala.
