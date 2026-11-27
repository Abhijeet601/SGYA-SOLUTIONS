# SGYA Solution website

Bright, responsive corporate website for SGYA SOLUTION PRIVATE LIMITED, built with Next.js App Router, TypeScript and Tailwind CSS.

## Run locally

```bash
npm install
npm run dev
```

Open the URL printed by Next.js. The default port is `http://localhost:3000`.

## Checks

```bash
npm run lint
npm run typecheck
npm run build
```

## Environment

Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SITE_URL` for production metadata. The commented database, authentication and email values describe a future backend integration; the current frontend does not consume them.

## Media

`public/hero/railway-cinematic.jpg` is used as an illustrative cinematic hero asset. It is not an SGYA project photograph; replace it with approved company imagery before public launch if available.

## Current form behavior

The Request a Quote and Contact forms validate with Zod in the browser. Because this repository does not yet have a database, mail provider or rate limiter configured, a successful validation shows a clear configuration message and does not pretend to send or store anything.

## Admin route

`/admin` is a setup screen only. It does not contain a hard-coded password. Add a real identity provider and database before enabling dashboard access.

## Deployment

Build the app with `npm run build`, then deploy the resulting Next.js project to a Node-compatible host or Vercel. Set `NEXT_PUBLIC_SITE_URL` and the production backend variables in the host environment. Add the database schema, admin identity, email provider, upload storage and rate limiting before enabling production submissions.

## Included routes

The site includes the home page, company profile, services index, all ten service detail pages, projects and reference pages, gallery, contact, request a quote, privacy policy, terms, admin setup, sitemap and robots routes.
