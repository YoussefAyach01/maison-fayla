# Maison Fayla

> **Concept demo.** A self-initiated design and engineering proposal, not affiliated with any real business. Names, prices and copy are placeholders.

Animated one-page site for Maison Fayla (Belgian event fragrances: weddings, events, gifting).
Signature: a polka-dot silk bow ties itself around the bottle as you scroll.

## Run

```
npm install
npm run dev      # http://localhost:3000
npm test         # enquiry validation tests
npm run lint
```

## Hero video (Higgsfield)

Put the generated loop in `public/media/` and set `HERO_VIDEO` in `src/lib/content.ts`
(e.g. `"/media/hero-loop.mp4"`). Until then the hero uses the built-in SVG bow animation.
Prompt pack: see `docs/higgsfield-prompts.md`.

## Enquiry form

`POST /api/enquiry` validates input, has a honeypot and a simple rate limit. Set the three
variables in `.env.example` to send real e-mail (Resend). Without them it replies "demo" and the
UI says the request was not sent.

## Deploy

Vercel (no custom domain yet): `vercel` for a preview, `vercel --prod` for production.
Add the env vars in the Vercel dashboard.

## Copy

All text is in `src/lib/content.ts`. The process steps and delivery claims are proposals and must be
confirmed with the client before launch.
