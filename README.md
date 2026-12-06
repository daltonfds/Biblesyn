# IntelliMen
Aplicação PWA para duplas espirituais de dois homens, com programa de 53 semanas.

## Setup
`cp .env.example .env.local`, preencher credenciais Supabase, executar `npm install` e `npm run dev`.

## Validação
`npm run typecheck && npm run lint && npm run build`.

Configura VAPID e CRON_SECRET na Vercel para notificações push. O cron chama /api/cron/reminders a cada 15 minutos.
