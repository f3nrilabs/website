# T-016: Anti-slop editorial overhaul (Phases 1–3)

## Goal

Eliminate AI-template visual tropes across f3nri.com — especially `/research` and advisory pages — rewrite both CVE advisories with real vulnerable code, patch diffs, PoCs, and timelines, and align navigation, Home, `/about`, and `/products` with the lab's real published work and current Horus status.

## Scope

- Phase 1 (Research UI):
  - New `src/components/ResearchList.astro` (hairline dossier rows directly on Void, zero cards/pills).
  - Redesign `src/components/CveLedger.astro` (borderless hairline table, bare tabular CVSS indicator, single write-up + single `cve.org` link per row).
  - Redesign `src/components/AdvisoryMeta.astro` (borderless hairline spec rail, no heading tags, no pills/chips).
  - Overhaul `src/pages/research/[...slug].astro` (Inter 600 sentence-case `h1`, 2-column dossier layout with prose above the fold + sticky spec & zero-JS ToC rail from `headings`).
  - Overhaul `src/pages/research/index.astro` (compact header, quiet mono section labels, no stats/jump pills, `ResearchList` + canonical `CveLedger`).
  - Polish `src/components/Prose.astro` (`0.85em` inline code, booktabs tables, `scroll-margin-top`) and `src/components/Card.astro` (remove static hover lift and unused badge).
- Phase 2 (Editorial content):
  - Rewrite `telo-storage-path-privesc.md` and `timetracker-authorization-bypasses.md` with verbatim vulnerable code, patch diff excerpts, minimal HTTP PoCs, exploitability notes, and verified timelines.
- Phase 3 (Site IA & honesty alignment):
  - `SiteHeader.astro`: `Research · Products · About`, `Contact` → `/contact`.
  - `SiteFooter.astro`: add `agent-safety-lab` under `products`.
  - `index.astro`: lead with Research CTAs, replace duplicated `"Three disciplines"` cards with quiet proof strip, promote `From the lab.` (`ResearchList` + single-line CVE ledger link) above Horus, update Horus status to `demo paused` and honest CT/NRD copy.
  - `horus.md` & `products/index.astro`: align Horus status/copy, add open-source `agent-safety-lab`.
  - `about.astro`: replace duplicated discipline cards with concise 4-row lab dossier.
  - Record token/component changes in `docs/DESIGN.md`.

## Acceptance criteria

- Zero personal names in `src/`, `docs/`, `.agents/tasks/T-016*` (T-013).
- Zero raw hex values or font names outside `src/styles/tokens.css`.
- Zero new client-side JS.
- Strict heading order (`h1` → `h2` → `h3`), zero overflow (320–1920 px), zero serious/critical axe violations (375 px & 1280 px).
- GitHub Actions `checks` and `e2e` both green.
