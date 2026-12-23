---
name: Horus
slug: horus
colorway: horus
status: in-development
statusLabel: in development · demo paused
tagline: Brand impersonation monitoring from Certificate Transparency logs and newly registered domains, verified live before alerting.
problem:
  title: Phishing starts with a certificate.
  paragraphs:
    - A lookalike domain needs a TLS certificate before it can host a convincing login page. Public certificates and daily domain-registration feeds reveal candidates before campaigns scale.
    - Horus collects those candidates, verifies live DNS and HTTP signals, scores them against a deterministic rule set, and sends alerts with the evidence attached.
steps:
  - code: 01 · COLLECT
    title: Candidates gathered
    text: Queries Certificate Transparency logs and streams daily newly-registered-domain feeds for brand lookalikes.
  - code: 02 · VERIFY
    title: Live checks run
    text: Resolves DNS and fetches HTTP metadata with SSRF guards and an honest user agent.
  - code: 03 · SCORE
    title: Deterministic breakdown
    text: Evaluates permutation kind, keywords, TLD risk, certificate recency and content signals into a 0–100 score.
  - code: 04 · ALERT
    title: Evidence delivered
    text: Pushes deduplicated alerts with the score breakdown to Telegram or a signed webhook.
features:
  - label: sources
    title: CT logs & NRD feeds
    text: Combines certificate-transparency polling with daily newly-registered-domain feeds.
  - label: detection
    title: Typosquats, homoglyphs, combosquats
    text: Classifies lookalikes across confusables, hyphenation, typos and keyword combinations.
  - label: alert
    title: Telegram & webhooks
    text: Sends evidence-backed alerts where your team already works.
accessSubject: Horus early access
earlyAccess:
  includes:
    - "Certificate Transparency polling and daily newly-registered-domain feed matching."
    - "Deterministic 0–100 lookalike scoring with an inspectable rule breakdown."
    - "Live DNS and SSRF-guarded HTTP verification."
    - "Deduplicated alerts via Telegram or signed webhook."
  audience: "Security, IT and brand-protection teams protecting a company's domain footprint."
  opens: "The hosted demo is currently paused while detection quality and alerting are hardened. Email us if you want notice when testing reopens."
  whatToSend: "In the email, note which brands or domains you want to protect and your preferred alert channel."
---

Horus is open-source (AGPL-3.0) and currently paused in active development while we improve
lookalike matching, collector resilience and verification.
