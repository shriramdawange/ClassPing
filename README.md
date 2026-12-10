# ClassPing

A multi-tenant institution management platform for coaching classes, tuition centres, and academies.

## Product modules

- Institution dashboard and analytics
- Student and guardian management
- Teachers and staff
- Batches, subjects, and timetable
- Daily attendance
- Fee plans, invoices, and payment tracking
- Exams, marks, and academic reports
- Communication centre (WhatsApp integration-ready)
- Role-based access and institution settings

## Stack

- Next.js App Router + TypeScript
- Tailwind CSS
- Supabase (PostgreSQL, Auth, Row Level Security)
- Vercel deployment

## Development

```bash
npm install
npm run dev
```

Create `.env.local` from `.env.example` before connecting Supabase. Never commit secrets.

## Current status

Foundation scaffold in progress. UI currently uses clearly labelled demo data; backend integrations and production security policies are not yet enabled.
