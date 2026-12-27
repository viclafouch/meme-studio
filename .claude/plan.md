# Plan — Meme Studio

---

## Promotional Banner — Petit Meme

- [x] Add `gradientShift` keyframe to Panda CSS config
- [x] Create i18n messages (`banner.ts`) for EN and FR
- [x] Register banner messages in both locale indexes
- [x] Create `PromoBanner` client component (dismissible, localStorage persistence, animated gradient)
- [x] Add `PromoBanner` to locale layout (above all content)
- [x] Lint passes

---

## Dependency Upgrade — December 2026

- [x] pnpm 12.31.0, `engineStrict`, build permissions as rules, pinned actions (`actions.lock`)
- [x] Next.js 16.5.3, React 19.3.1, next-intl 4.17.5, Panda CSS 1.12.3 and the other minors
- [x] Read the locale from `next/root-params`: every page of `[locale]` is static
- [x] Type the messages: a wrong key or a missing French key fails the type check
- [x] Remove `react-error-boundary` (`catchError` of Next.js) and `@tanstack/react-query-next-experimental`
- [x] Read the dismissal of the promo banner with `browser()` of React DOM
- [x] Build in CI
- [ ] Fail the build when a page of `[locale]` stops being static (`export const dynamic = 'error'` in `src/app/[locale]/layout.tsx`), once Oxlint accepts the export
- [x] Patch every vulnerable package that has a fix in its major
- [ ] Move to Zod 4: the last two open alerts need 4.6.6

React Compiler was tried and left out: 9 kB more JavaScript in the studio, about 20% more script time while typing, no faster drag.
