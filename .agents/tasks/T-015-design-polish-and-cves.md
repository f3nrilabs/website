# T-015: Design polish, CVE ledger, and Telo + TimeTracker advisories

## Goal

Elevate the visual polish and hierarchy of f3nri.com while keeping the approved dark void/neon gradient design language, and publish the team's six officially published CVEs (telo and DRYTRIX TimeTracker) under `/research` and on the home page.

## Scope

- Add `--surface-raised`, `--severity-medium`, and `--severity-high` tokens in `src/styles/tokens.css` and document them in `docs/DESIGN.md`.
- Add structured CVE records in `src/data/cves.ts` backed by official `cve.org` / VulnCheck data.
- Extend the `research` content collection schema with an optional `advisory` metadata block.
- Add build-time reading time helper `estimateReadingMinutes()` in `src/lib/research.ts`.
- Publish two English security advisories (`draft: false`, strictly anonymous under T-013):
  - `src/content/research/telo-storage-path-privesc.md` (`CVE-2026-158815`)
  - `src/content/research/timetracker-authorization-bypasses.md` (`CVE-2026-157318`–`CVE-2026-157322`)
- Add `src/components/CveLedger.astro` (responsive table → stacked cards on mobile, zero JS, zero horizontal overflow) and `src/components/AdvisoryMeta.astro`.
- Polish `Card.astro` (raised hover + optional mono badge) and `Prose.astro` (bordered code blocks + raised table headers).
- Upgrade `src/pages/index.astro`, `src/pages/research/index.astro`, and `src/pages/research/[...slug].astro`.
- Fix missing space before the PGP link in `src/pages/contact.astro`.
- Expand `tests/e2e/smoke.spec.ts` to cover the published research post routes.

## Acceptance criteria

- Zero personal names anywhere in `src/`, `docs/`, or `.agents/tasks/T-015*` (T-013).
- Zero raw hex colors or font names outside `src/styles/tokens.css`.
- Zero client-side JavaScript added.
- Strict heading order (`h1` → `h2` → `h3`), zero horizontal overflow across 320–1920 px, and zero serious/critical axe violations at 375 px and 1280 px.
- Approved copy in `docs/PRODUCT.md` unchanged.
- `npm run ci` passes cleanly.

## Out of scope

- Changing approved hero/section copy in `docs/PRODUCT.md`.
- Light mode, forms, client-side filtering scripts, or i18n.
- Adding unverified or draft CVEs.
