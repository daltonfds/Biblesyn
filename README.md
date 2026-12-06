# IntelliMen
Aplicação PWA para duplas espirituais de dois homens, com programa de 53 semanas.

## Setup
`cp .env.example .env.local`, preencher credenciais Supabase, executar `npm install` e `npm run dev`.

## Validação
`npm run typecheck && npm run lint && npm run build`.

Gera as chaves com `npx web-push generate-vapid-keys`. Coloca a chave pública em `NEXT_PUBLIC_VAPID_PUBLIC_KEY`, a privada em `VAPID_PRIVATE_KEY` e define `VAPID_SUBJECT` e `CRON_SECRET` na Vercel. O cron chama `/api/cron/reminders` a cada 15 minutos. Usa um plano Vercel que permita cron sub-diário.
