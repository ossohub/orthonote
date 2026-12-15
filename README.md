# Orthonote (OssoHub)

Plataforma ortopédica em produção em [ossohub.com](https://ossohub.com). O aplicativo publicado é o Next.js em `ossohub-app/`. As ferramentas clínicas (anamnese, classificações, algoritmos, PDF e visualizador 3D) são HTML estático servido por esse mesmo app, em `ossohub-app/public/`.

## O que roda em produção

| Caminho | Função |
|---|---|
| `ossohub-app/` | App Next.js 16 (App Router), React 18, TypeScript, Tailwind e Supabase. Deploy na Vercel pelo `ossohub-app/vercel.json`. |
| `ossohub-app/src/` | Interface, rotas, API e regras do app (feed, questões, flashcards, desempenho, ferramentas). |
| `ossohub-app/public/index.html` | Ferramenta clínica principal (HTML estático, aberto em iframe). |
| `ossohub-app/public/algoritmos.html` | Algoritmos de tratamento. Estilo, dados e interface ficam em `ossohub-app/public/algoritmos/`. |
| `ossohub-app/public/pdf-master.html` | Ferramenta de PDF. |
| `ossohub-app/public/visualizador-3d.html` | Visualizador 3D. As malhas estão em `ossohub-app/public/visualizador-3d-data.js`. |
| `ossohub-app/public/prescricao-pediatrica.html` | Prescrição pediátrica. |
| `ossohub-app/supabase/` | SQL do banco (schema e migrações). |

## Como rodar localmente

Requisitos: Node.js 22 ou 24 e npm 10+.

```bash
cd ossohub-app
cp .env.example .env.local
npm ci
npm run dev
```

O app abre em `http://localhost:3000`. Preencha `.env.local` com a URL e a chave anon do projeto Supabase. A service role fica só no servidor e não deve ir para o cliente. O modelo das variáveis está em `ossohub-app/.env.example`. O passo a passo de banco e deploy está em `ossohub-app/GUIA_DEPLOY.md`.

Comandos do app:

```bash
npm run dev        # desenvolvimento
npm run lint       # ESLint em src/ (falha se houver erro)
npm run typecheck  # tsc --noEmit
npm run build      # build de produção (também roda o typecheck)
npm run audit      # npm audit --audit-level=high
```

As ferramentas estáticas também podem ser vistas sem o Next, na pasta `ossohub-app/public/` (por exemplo `algoritmos.html`). Os caminhos dos scripts e do CSS são absolutos (`/algoritmos/...`), então use um servidor HTTP com a raiz em `public/`, não abra o arquivo direto no disco.

## CI

O workflow `.github/workflows/ossohub-quality.yml` roda em push e pull request para `main`. No app ele executa `npm ci`, lint, typecheck e build. O job de build usa URL e chave anon fictícias do Supabase, só para o prerender conseguir criar o cliente. As variáveis reais continuam na Vercel. O `npm audit` é um job separado: um advisory novo não entra no `prebuild` e portanto não derruba o deploy. O install de produção usa `npm ci` e o `package-lock.json` commitado em `ossohub-app/`.

## Site legado na raiz (não publicado)

Estes arquivos na raiz do repositório são a versão antiga do site estático. Não são a fonte do que está no ar. Não foram removidos neste PR:

- `index.html`, `algoritmos.html`, `pdf-master.html`
- `ossohub-app-preview.html`
- `vercel.json` (raiz)
- `img/`
- `package.json` da raiz (dependências que o site estático não usa)

Proposta para um PR seguinte: arquivar ou apagar essa cópia da raiz, o `img/` duplicado e o `vercel.json` da raiz, deixando `ossohub-app/` como única fonte. Antes disso, confirmar no projeto da Vercel que o diretório de produção é `ossohub-app/`.

## Fora deste PR

- Modularizar o `ossohub-app/public/index.html` (CSS, JavaScript e dados clínicos ainda estão no mesmo arquivo).
- Testes das calculadoras, escores e doses.
- Segurança das salas clínicas, regras do Firestore e criptografia (outro PR).
- Otimização das imagens em `public/img/` (outro PR). Não alterar `public/img/cl/` nem `temp_0.jpg` junto com a extração dos algoritmos.
