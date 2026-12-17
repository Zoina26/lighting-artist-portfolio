# Lighting Artist Portfolio — starter project

This is a first visual draft for an artist's lighting portfolio, with two collections:
- Existing works available for hire
- Works in development, open for commission

## Before publishing

1. Replace `YOUR NAME` in `app/page.tsx` with your artist name.
2. Replace `YOUR_EMAIL@example.com` in `app/page.tsx` with your real contact email.
3. Replace the sample project titles and descriptions with your own.
4. Add your images to `public/projects/` and then update the artwork blocks in `app/page.tsx` to use them. The current coloured artwork panels are visual placeholders.
5. The enquiry form currently prepares an email draft using the visitor's email app. It is not yet a hosted form submission service. Before launch, we can connect a proper form service so enquiries arrive reliably even if the visitor has no email app configured.

## Run locally

Install Node.js 20.9 or later, then run:

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Deploy

Push this project to a GitHub repository, then import that repository into Vercel. Vercel automatically detects Next.js; the default build settings are normally correct.