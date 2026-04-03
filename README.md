# Blog Platform

A full-stack blog platform built with Next.js 16 and Supabase.

## Setup

### 1. Supabase project

1. Create a project at supabase.com.
2. In the SQL Editor, run the migration at `../supabase/migration.sql`.
3. Enable email/password auth under Authentication > Providers.

### 2. Environment variables

Copy `.env.local` and fill in your project credentials:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### 3. Install and run

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Commands

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm test` | Run unit tests (Vitest) |
| `npm run test:e2e` | Run integration tests (Playwright) |
