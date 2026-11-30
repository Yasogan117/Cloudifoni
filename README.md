# Cloudifoni — Complete Website

This project is a Next.js implementation of the Cloudifoni reference website. It includes the full single-page experience, responsive navigation, animated hero/Sentinel dashboard, services, student projects, recovery console, project portfolio, process, team, testimonials, contact form, newsletter and admin interface.

## Requirements

- Node.js 20.9+ (Node.js 22 recommended)
- npm

## Run locally

```bash
npm install
npx prisma generate
npx prisma db push
npm run dev
```

Open http://localhost:3000.

## Production build

```bash
npm install
npx prisma generate
npx prisma db push
npm run build
npm run start
```

## Configuration

The default `.env` uses a local SQLite database at `db/custom.db`:

```env
DATABASE_URL="file:./db/custom.db"
```

For deployment, set `DATABASE_URL` to a persistent database connection supported by your Prisma datasource, and configure any optional Firebase settings in the deployment environment. Do not commit production secrets.

## Main routes

- `/` — Cloudifoni public website
- `/api/enquiry` — contact form submission
- `/api/subscribe` — newsletter subscription
- `/api/recovery/plan` — Sentinel recovery-plan endpoint
- `/api/recovery/events` — recovery event feed
- `/api/admin/data` — admin data endpoint

## Important note

The reference site includes illustrative company metrics, testimonials, team profiles and case studies. Replace demo claims and contact details with verified business information before publishing commercially.
