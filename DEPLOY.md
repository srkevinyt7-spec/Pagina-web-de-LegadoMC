# LegadoMC Web - despliegue

Sitio full-stack (React + Vite en el cliente, Express + tRPC en el servidor, MySQL con Drizzle).

## Requisitos
- Node 24 (o 22+)
- pnpm (`corepack enable`)
- MySQL / MariaDB

## 1. Local rápido (sin Docker)
```bash
pnpm install
cp .env.example .env      # y rellena los valores
pnpm db:push             # crea las tablas en la base de datos
pnpm dev                 # abre http://localhost:3000
```

## 2. Con Docker (app + MySQL juntos)
```bash
cp .env.example .env
docker compose up --build -d
# web: http://localhost:3000
```
La primera vez hay que crear las tablas:
```bash
docker compose exec web npx drizzle-kit migrate
```

## 3. Producción
- `pnpm build` genera `dist/` (cliente estático + servidor).
- `pnpm start` corre el servidor de producción en el puerto `PORT`.
- El `Dockerfile` incluido sirve para cualquier host con Docker
  (Railway, Render, Fly.io, un VPS...).
- Variables mínimas para arrancar: `DATABASE_URL` y `JWT_SECRET`.
  El resto (`DISCORD_*`, IA, OAuth) es opcional: si no se configuran,
  esas funciones simplemente no se activan.

## Notas
- Las migraciones están en `drizzle/`.
- Los tests corren con `pnpm test`.
- El almacenamiento de imágenes usa `/storage/...` (antes era una ruta de la plataforma anterior).
