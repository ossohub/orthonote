# Migração das salas clínicas (Firestore → Supabase)

Ordem obrigatória: **merge e deploy do app primeiro**, depois o `--apply`, depois as regras do Firestore. Publicar as regras antes disso faz o navegador levar `permission-denied` até para sala que não existe.

Isto é criptografia **em repouso**. A chave aleatória fica em `clinical_room_keys`, no mesmo banco que o ciphertext, protegida por RLS para a sessão do dono. Quem tem a `service_role` lê a chave e o ciphertext. Não é ponta a ponta. Vault, ou um schema fora da API pública, fica para outro PR.

Não coloque a service account nem a `service_role` no repositório.

## Flag da migração no navegador

`public/clinical-config.js` tem `OSSOHUB_LEGACY_BROWSER_MIGRATION`.

- `true` (padrão deste PR): o app ainda tenta ler a sala v2 no Firestore e copiar para o Supabase.
- `false`: o app não lê mais o Firestore para a sala. É o valor certo **depois** do `--apply`, no deploy que acompanha as regras.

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

Faça o merge e o deploy na Vercel com a flag ainda `true`. Rode antes, no SQL Editor:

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

```bash
# public/clinical-config.js → OSSOHUB_LEGACY_BROWSER_MIGRATION = false
# deploy desse arquivo junto com as regras

cd firebase
firebase deploy --only firestore:rules
```

Dê o custom claim `admin: true` ao admin do Firebase antes, e peça para ele entrar de novo. Sem o claim, a escrita de imagens globais e a leitura das sugestões passam a ser negadas.

O que sobrar no Firestore (v1, conflito, sala que mudou no meio da exclusão) se trata a partir do export, com o Admin SDK, não deixando a coleção aberta.

## Salas manuais

O script não migra sala manual. Ela não usa a senha derivada do `userId`; sem a senha do médico o servidor não decifra com segurança. Depois das regras, essas salas ficam inacessíveis no app. Quem ainda precisar delas usa o export do passo 0, fora do app. Enquanto a flag estiver `true` e as regras ainda não negarem `rooms`, abrir a sala manual no navegador copia o v2 para o `localStorage` e só então apaga a cópia na nuvem, depois de conferir.

## Rollback

Regras: publique de novo o arquivo guardado no passo 0 (`firebase deploy --only firestore:rules` apontando para `firestore.rules.backup`, ou cole no console).

App: na Vercel, promova o deployment anterior (Deployments → o que estava no ar → Promote). Se a flag já foi para `false`, volte `clinical-config.js` para `true` só se as regras antigas também voltarem; com as regras novas e a flag `true`, o app segue em frente no `permission-denied` e não apaga sala.
