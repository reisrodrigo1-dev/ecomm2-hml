This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, install the project with PNPM !

```bash
pnpm i 
```

Then, run in development mode 

```bash
pnpm run dev

or

pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Firebase (Espelho Recurso)

Para enviar os recursos do Espelho para o Firebase, configure as variaveis de ambiente abaixo.

Crie um arquivo `.env.local` na raiz do projeto com:

```bash
FIREBASE_PROJECT_ID=seu-project-id
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxxx@seu-projeto.iam.gserviceaccount.com
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nSUA_CHAVE\n-----END PRIVATE KEY-----\n"
FIREBASE_STORAGE_BUCKET=seu-projeto.appspot.com
```

Observacoes:

- Use a chave privada da Service Account do Firebase.
- Mantenha os `\n` dentro da `FIREBASE_PRIVATE_KEY`.
- O endpoint grava no Firestore na colecao `espelho_resource_submissions`.
- Se houver PDF, o arquivo e enviado para o Storage em `espelho-resources/{submissionId}/...`.

Validacao rapida:

1. Rode `pnpm dev`.
2. Preencha o fluxo do Espelho MC e clique em Enviar Recurso.
3. Confira o documento na colecao `espelho_resource_submissions` no Firestore.
4. Se anexar PDF, confirme o arquivo no bucket configurado.



## Milestones

- [x] Homepage
- [x] Header
- [x] Banners Component
- [x] Products Component
- [x] Product Pages
- [x] Mobile Layout
- [x] Library
- [x] Ambassors
- [ ] /professor
- [x] footer
- [x] checkout page
- [x] implement cart logic
- [x] Update tailwind
- [ ] Finish docker CI/CD