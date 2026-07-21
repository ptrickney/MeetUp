# Let's Meet Up — Plan

## Goal
A funny, dumb, simple website that helps three friends find overlapping free times — while repeating "Let's Meet Up" everywhere (the group chat inside joke).

## Product
- **No accounts.** Enter a display name, create or join a meetup via share link.
- **Create a meetup:** pick a date range (e.g. next 7 days), optional title (default: "Let's Meet Up").
- **Mark availability:** tap hours on a day × hour grid (like When2Meet, but dumber).
- **Best times:** show slots where everyone is free, ranked by overlap count.
- **Tone:** chat bubbles, endless "Let's Meet Up" copy, celebratory nonsense when overlap is found.

## Stack
- Next.js App Router + TypeScript + Tailwind
- Supabase Postgres (anon key + RLS for public meetup links)
- Deploy on Vercel

## Schema
- `meetups`: id (uuid), slug (short code), title, creator_name, start_date, end_date, created_at
- `participants`: id, meetup_id, name, created_at (unique per meetup+name)
- `availability`: id, participant_id, slot_start (timestamptz), available (bool)

## Pages
1. `/` — Hero: brand "Let's Meet Up", one headline, one CTA to create
2. `/m/[slug]` — Meetup room: join with name, paint availability, see overlaps
3. `/m/[slug]/results` — Best times (or inline on meetup page)

## Design direction
- Dark chat-wallpaper vibe (doodle pattern), green "sent" bubbles, soft cream incoming bubbles
- Expressive display font (not Inter/system)
- Motion: bubble pop-in, grid cell bounce, confetti-ish when perfect overlap
- Brand is hero-level; first viewport = brand + one line + CTA only

## Out of scope
- Auth, calendars sync, notifications, payments, accounts
