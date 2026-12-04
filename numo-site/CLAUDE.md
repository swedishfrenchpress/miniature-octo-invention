# Numo Site

Marketing site for Numo — a Bitcoin point-of-sale app. Next.js 16 (App Router), React 19, Tailwind v4, TypeScript. Deployed on Vercel.

## Authoritative context — read these, don't restate them

Product and design truth live at the **repository root**, one level above this directory:

- **`../PRODUCT.md`** — users, purpose, positioning, capabilities, brand voice, evidence. Binding for anything factual or written.
- **`../DESIGN.md`** — the visual system: palette, type scale, spacing, components, and the named rules that govern them.

This file deliberately contains no product or design guidance. An earlier version duplicated both, drifted out of sync, and ended up contradicting them — most seriously on custody. Add durable product facts to `PRODUCT.md` and visual decisions to `DESIGN.md`; keep this file limited to how the repository works.

### Before writing or editing copy

Check `PRODUCT.md` → *Capabilities and Constraints* first. Several claims are constrained by fact rather than taste — custody, platform support, distribution, and fees each have a precise form the copy must take. `PRODUCT.md` → *Evidence on Hand* lists what may be cited and what must never be invented (there are no testimonials, install counts, or usage metrics).

## Layout

The app lives in `numo-site/`, **not** at the repository root.

```
src/app/(site)/   routes: / · /btcpay · /setup · /setup/stripe · /releases · /privacy
src/app/globals.css   design tokens (@theme), type scale, reduced-motion block
src/components/   Button · DownloadMenu · Logo · Navigation · SiteFooter ·
                  SetupSequence · SetupExtras · PartnerPair and PartnerTile · PartnerIcon3D · Reveal ·
                  ReleaseEntry · ReleaseImage · home/* ·
                  btcpay/* (BTCPayDemo · BTCPayInvoices · NumoApp)
src/data/         releases.ts — the versioned changelog rendered by /releases
                  checkContent.ts — build-time warnings for slips in hand-written content
                  faq.tsx — the home page's questions and answers
src/breakdata/    development-only stress-test content and its on-page switch (never ships)
public/           fonts/ · setup/ · releases/ · ui/ · wallets/ · logos/ · btcpay/ assets
```

## Commands

Run from `numo-site/`. **npm** is the maintained package manager.

```bash
npm run dev     # next dev --webpack, with WATCHPACK_POLLING=true
npm run build
npm run lint
```

## Branches and deploys

`main` is what the live site, numopay.org, serves: Vercel builds production from it. `redesign` is the working branch until Erik says the redesign ships. Commit and push there; its Vercel preview rebuilds on every push and is where the work is reviewed. **"Deploy" means that preview.** Never merge into `main`, open a PR into it, or promote a deployment to production unless Erik asks for numopay.org to change.

<!-- 2026-11-27: "commit and push and deploy" was taken to mean production, and the redesign went live by mistake until it was rolled back. Erik: "we should not deployed all these changes into the live site yet, i just want them in the redesign branch". -->

## Conventions

- **Fonts** live in `public/fonts/` (versioned names, cached for good by `next.config.ts`), are declared by hand under Fonts in `globals.css`, and are preloaded in `src/app/layout.tsx`. Each face has a measured fallback so nothing moves when the font arrives; a changed file gets a new version in its name and its fallback measured again (see `DESIGN.md`). `src/fonts/` keeps the GC Protage TTF masters, unshipped. The depicted BTCPay and app screens load their own faces through `next/font/google` in their components.
- **Release notes** are data, not markup: add an entry to `src/data/releases.ts` and put its screenshots under `public/releases/v<version>/`. Not every release has screenshots, and that is fine.
- **Motion** is load-bearing content here, and `globals.css` carries a global `prefers-reduced-motion` block. Keep it working when adding animation.
