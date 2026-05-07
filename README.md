# teste-viveo

Aplicação web criada como teste técnico, com tela de login, tela de cadastro
e listagem de usuários consumindo a API pública [randomuser.me](https://randomuser.me/).

## Stack

- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS
- React Hook Form + Zod (validação)
- Fetch nativo (sem dependências extras)

## Como rodar

```bash
npm install
npm run dev
```

Em seguida acesse [http://localhost:3000](http://localhost:3000).

## Estrutura

```
src/
├── app/                # rotas (App Router) e layouts
│   ├── login/
│   ├── register/
│   └── usuarios/
├── components/
│   ├── forms/          # formulários (login, cadastro)
│   └── ui/             # componentes de UI reutilizáveis
├── lib/                # utilitário de classes e schemas Zod
└── services/           # chamadas de API
```

## Rotas

- `/` — apresentação do projeto
- `/login` — formulário de login
- `/register` — formulário de cadastro
- `/usuarios` — listagem dos usuários vindos da API

## Scripts

- `npm run dev` — ambiente de desenvolvimento
- `npm run build` — build de produção
- `npm run start` — sobe o build de produção
- `npm run lint` — análise estática com ESLint
