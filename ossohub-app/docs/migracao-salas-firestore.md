# Migração das salas clínicas (Firestore → Supabase)

A sala da conta não depende mais de cada médico abrir o aplicativo. A passagem é no servidor, no mesmo dia em que as regras do Firestore passam a negar `rooms`.

Isto é criptografia **em repouso**. A chave aleatória fica em `clinical_room_keys`, no mesmo banco que o ciphertext, protegida por RLS para a sessão do dono. Quem tem a `service_role` consegue ler a chave e o ciphertext. Não é criptografia de ponta a ponta. Um passo seguinte é guardar a chave no Supabase Vault, ou num schema que a API pública não enxerga.

Não coloque a service account nem a `service_role` no repositório. O script só lê variáveis de ambiente.

## 1. Backup do Firestore

No projeto `ossohub-29c29`, com uma conta que possa exportar:

```bash
gcloud firestore export gs://SEU_BUCKET/ossohub-salas-$(date +%Y%m%d) --project=ossohub-29c29
```

Confirme que o export terminou antes de seguir. Sem esse backup, não rode o `--apply`.

## 2. Banco

No SQL Editor do Supabase, rode, nesta ordem, se ainda não rodou:

1. `supabase/migrations/20261130120000_seguranca_sala_perfil_storage.sql`
2. `supabase/migrations/20261130183000_sala_crm_uma_vez_e_lgpd.sql`

A segunda também vale para quem já aplicou a primeira na versão antiga: libera o primeiro preenchimento do CRM, o apagar da própria sala e a troca da chave.

## 3. Ensaio

Na pasta `ossohub-app`, com as variáveis só no ambiente desta sessão:

```bash
export FIREBASE_SERVICE_ACCOUNT_JSON='{"type":"service_account",...}'
export SUPABASE_URL='https://SEU_PROJETO.supabase.co'
export SUPABASE_SERVICE_ROLE_KEY='...'
npm install firebase-admin
node scripts/migrar-salas-firestore.mjs
```

Sem `--apply` o script fica em dry-run: lista cada `rooms/{userId}`, não grava e não apaga. Documento que não é um UUID de conta é ignorado e não entra na exclusão.

## 4. Aplicar

```bash
node scripts/migrar-salas-firestore.mjs --apply
```

Para cada sala v2 de uma conta, o script decifra com a senha antiga, grava a chave aleatória e o ciphertext v3, relê e decifra de novo. Só se **nenhum** usuário falhou ele apaga as salas antigas. Erro de decifragem, conflito com uma sala já diferente no Supabase ou falha de rede deixa o Firestore intacto. Rodar de novo é seguro: sala já conferida não é regravada.

## 5. Regras, no mesmo dia

Assim que o `--apply` terminar sem erro, publique `firebase/firestore.rules` (a coleção `rooms` fica negada):

```bash
cd firebase
firebase deploy --only firestore:rules
```

Antes disso, dê o custom claim `admin: true` ao usuário administrador do Firebase e peça para ele entrar de novo. Sem o claim, a escrita de imagens globais e a leitura das sugestões passam a ser negadas.

Não espere cada médico abrir a ferramenta. O navegador ainda sabe migrar uma sala v2 se o script não a alcançou, mas só apaga a antiga depois de gravar e conferir. Uma falha de leitura não cria sala vazia.
