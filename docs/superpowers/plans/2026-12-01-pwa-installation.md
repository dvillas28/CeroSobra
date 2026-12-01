# CeroSobra PWA Installation Implementation Plan

**Goal:** Make the existing CeroSobra deployment installable on iPhone and Android.

**Architecture:** Next.js exposes a static manifest and an Apple touch icon through App Router metadata. Raster icons derive from the existing SVG favicon. Launch uses the same root route and session as the website.

**Tech Stack:** Next.js App Router, Web App Manifest, PNG.

**Spec:** [PWA-01 design](../specs/2026-12-01-pwa-installation-design.md)

## Installable web app

- [x] Record installed icon rules in `DESIGN.md`, then rasterize `web/app/icon.svg` into regular 192 px and 512 px PNGs, a maskable 512 px PNG in `web/public/icons/`, and a 180 px `web/app/apple-icon.png`.
- [x] Add `web/app/manifest.webmanifest` with the CeroSobra name, `/` as app ID, launch URL and scope, standalone display, the light brand colors and the three manifest PNGs. Keep the root route and favicon behavior.
- [x] Run lint and typecheck. In Chromium, verify that Next.js declares the manifest and Apple touch icon and that the PNGs match the declared sizes. Record the results in `docs/PRUEBAS.md`.
- [x] Verify the production build in the Vercel preview and confirm installation and standalone launch from its HTTPS URL on a physical Android phone.
- [ ] Verify installation and standalone launch on a physical iPhone when one is available. Daniel deferred this check for PWA-01. Track it in PWA-03.
