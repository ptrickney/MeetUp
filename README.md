# Let's Meet Up

A funny, dumb, simple (yet useful) site for friends who keep typing **"Let's Meet Up"** in the group chat but never pick a time.

## What it does

1. Someone hits **Let's Meet Up** and creates a share link
2. Friends open the link and also say **Let's Meet Up** (join with a name)
3. Everyone paints the hours they can actually show up
4. The app finds overlapping slots and declares: **Let's Meet Up**

No accounts. No calendar sync. Just vibes and a grid.

## Stack

- Next.js (App Router) on Vercel
- Supabase Postgres + RLS (public share-link access)

## Setup

```bash
npm install
cp .env.example .env.local
# fill NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY
```

Apply the SQL in `supabase/migrations/` to your Supabase project (SQL editor or CLI).

```bash
npm run dev
```

## Deploy on Vercel

1. Import the repo in Vercel
2. Set the same env vars
3. Deploy
4. Let's Meet Up
