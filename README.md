# Biniam Ayenew — Portfolio & Project Desk (`፳፻፲፱`)

Personal editorial portfolio inspired by `lynnandtonic.com`, adapted with Ge'ez numerals (`፩`, `፪`, `፫`, `፬`, `፳፻፲፱`), light/dark ink-on-paper themes, and a protected `/admin` project desk backed by Neon PostgreSQL + Prisma.

## Stack

- **Framework:** Next.js 15 (App Router, TypeScript)
- **Styling:** Tailwind CSS v4 + custom editorial CSS tokens
- **Database:** Neon PostgreSQL + Prisma ORM
- **Auth:** HMAC-SHA256 signed `httpOnly` session cookie verified server-side

## Deploy to Vercel with Neon DB

### 1. Prepare your Neon PostgreSQL database

Copy your Neon connection string (`postgresql://...sslmode=require`), put it in `.env`, and set strong admin secrets:

```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST/neondb?sslmode=require"
ADMIN_PASSWORD="your-strong-password"
ADMIN_SESSION_SECRET="your-long-random-secret-at-least-32-chars"
```

Push the schema and seed your 12 initial projects into Neon:

```bash
npx prisma generate
npx prisma db push
npm run db:seed
```

### 2. Deploy to Vercel

1. Push this repository to GitHub (`.gitignore` excludes `.env`, `node_modules`, `.next`, `prisma/dev.db*`, `GEMINI.md`, and `.agents/`).
2. Import the repository in Vercel (or run `npx vercel`).
3. Add these **Environment Variables** in Vercel Project Settings:
   - `DATABASE_URL` — your Neon PostgreSQL connection string (`?sslmode=require`)
   - `ADMIN_PASSWORD` — your chosen `/admin` password
   - `ADMIN_SESSION_SECRET` — a random 32+ character string (`openssl rand -hex 32`)
4. Deploy. `vercel-build` automatically runs `prisma generate && prisma db push --skip-generate && next build`.

### 3. Local Development

```bash
npm run dev
```

Open `http://localhost:3000` and `http://localhost:3000/admin` to add *Buna* or upcoming Spring Boot projects.
