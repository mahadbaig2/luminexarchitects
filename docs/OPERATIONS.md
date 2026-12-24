# Luminex Architects — Website Operations Guide

## 1. Updating Studio Contact Details
Edit `lib/site-config.ts` to update:
- `contact.phoneDisplay` and `contact.phoneHref`
- `contact.email` and `contact.emailHref`
- `contact.instagramUrl` and `contact.instagramHandle`
- `location` (add exact office street address or confirmed Google Maps pin)

## 2. Adding or Updating a Project
Edit `lib/projects.ts` and add a new object to the `PROJECTS` array following the `Project` interface in `lib/types.ts`.
- Set `publicationState: "draft"` while awaiting client approval or final assets; drafts are automatically excluded from `/projects`, `/projects/[slug]`, and `sitemap.xml`.
- Set `publicationState: "published"` when ready to publish.
- Place high-resolution images in `public/images/` and record `width`, `height`, `alt`, `caption`, and `isPrototype: false` for approved studio originals.
- Keep original plot-size units as supplied (`3 marla`, `10 marla`, `1 kanal`, etc.).

## 3. Updating the Homepage Hero
The homepage hero automatically displays the first project with `featured: true` and `publicationState: "published"` in `lib/projects.ts`, using the same supplied front elevation in separate desktop and mobile layouts. The mobile composition keeps the roofline and entrance in frame.

## 4. Configuring the Inquiry Form Provider
Copy `.env.example` to `.env.local` and configure one of the two server-side options:
- **Resend**: Set `RESEND_API_KEY`, `INQUIRY_TO_EMAIL`, and `INQUIRY_FROM_EMAIL`.
- **Webhook**: Set `INQUIRY_WEBHOOK_URL` (and optional `INQUIRY_WEBHOOK_SECRET`).

If neither is configured, `/api/inquiry` returns `503 PROVIDER_NOT_CONFIGURED` and the UI displays direct `Email Luminex` and `Call` fallbacks.

## Portfolio launch checks

The supplied renders live in `public/images/portfolio` and their captions in `lib/portfolio-media.ts`. Confirm publication permissions, media credits, construction status and the grouping of the interiors before production deployment. Add architect profiles and testimonials once the studio supplies verified, permissioned content. Confirm the inquiry provider in the deployment environment.
