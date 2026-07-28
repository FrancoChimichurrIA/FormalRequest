# ChimichurrIA Boiler

Boilerplate del equipo **ChimichurrIA** (`team@chimichurria.com`) para levantar proyectos de clientes con Next.js + AI SDK.

Sitio: [chimichurria.com](https://www.chimichurria.com)

## Stack

- **Next.js 16** (App Router) + TypeScript + Tailwind CSS 4
- **AI SDK** con chat streaming en `/api/chat` vía **Vercel AI Gateway**
- Marca ChimichurrIA (tokens, tipografía, atmósfera)

## Arranque

```bash
cp .env.example .env.local
npm install
npm run dev
```

Abrí [http://localhost:3000](http://localhost:3000).

Para el chat demo: [http://localhost:3000/chat](http://localhost:3000/chat).

En local necesitás `AI_GATEWAY_API_KEY` (Vercel AI Gateway). En un deploy de Vercel, preferí OIDC / env del proyecto.

## Estructura

```
src/
  app/
    page.tsx          # Home del boiler
    chat/page.tsx     # Demo de chat
    api/chat/route.ts # streamText → UI message stream
  components/
  lib/ai/model.ts     # modelo default
```

## Deploy

1. Creá un repo nuevo (recomendado: `ChimichurrIA/boiler` o similar) o renombrá este.
2. Conectalo a Vercel.
3. Configurá AI Gateway / env vars del equipo.
4. Deploy.

## Contacto

- Franco — franco@chimichurria.com
- Nacho — nacho@chimichurria.com
- Team — team@chimichurria.com
