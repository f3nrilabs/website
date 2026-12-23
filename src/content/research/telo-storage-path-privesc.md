---
title: "Telo < 0.18.2: unprivileged storage path override to administrator takeover"
summary: "Missing authorization on PATCH /api/system/storage/path lets any authenticated user redirect dataDir and seed default admin credentials on restart (CVE-2026-158815)."
date: 2026-12-23
kind: advisory
tags:
  - cve
  - authorization
  - privilege-escalation
  - telo
draft: false
advisory:
  cves:
    - CVE-2026-158815
  product: telo
  vendor: junlong-cloud
  affected: "< 0.18.2"
  fixed: "0.18.2"
  cwe:
    - CWE-862
  cvss: "6.8 (CVSS 3.1) · 6.1 (CVSS 4.0)"
  severity: medium
  cna: VulnCheck
---

## Summary

Telo versions prior to `0.18.2` contain a missing authorization vulnerability (`CWE-862`) in the
`PATCH /api/system/storage/path` endpoint. Any authenticated user — regardless of role — could
override the server's configured `dataDir`. By redirecting storage to an empty directory, an
attacker could cause the next server restart to initialize a fresh database seeded with the default
administrator account (`admin123`), resulting in full administrative takeover and loss of access
to existing data.

The issue was assigned **CVE-2026-158815** (CVSS 3.1 `6.8` Medium; CVSS 4.0 `6.1` Medium) by
VulnCheck and resolved by the maintainer in Telo `v0.18.2`.

## Root cause

In `apps/server/src/settings.ts` (lines `688–715` in `v0.18.1`), the handler for
`PATCH /api/system/storage/path` verified that the caller held a valid authenticated session but
did not enforce an administrator role check before updating the server storage directory path.

Because changing `dataDir` alters which backing store the application loads on startup, the setting
belongs strictly to server administrators.

## Impact and escalation path

1. A low-privileged authenticated user sends `PATCH /api/system/storage/path` pointing `dataDir` to
   an empty directory.
2. No authorization error is returned; the server accepts the new directory configuration.
3. On the next server restart, Telo sees no existing database in the configured `dataDir` and
   bootstraps a fresh instance — including seeding the default administrator account with password
   `admin123`.
4. The attacker authenticates with the default administrator credentials and gains full control over
   the newly initialized instance.

In CVSS 3.1 scoring (`CVSS:3.1/AV:N/AC:H/PR:L/UI:N/S:U/C:N/I:H/A:H`), the high attack complexity
reflects the restart prerequisite, while integrity and availability impacts are rated High because
the active data directory is redirected away from production state.

## Remediation

Upgrade to **`junlong-cloud/telo` `v0.18.2`** or later. The fix enforces administrator
authorization on the storage path update handler in commit
[`477d547`](https://github.com/junlong-cloud/telo/commit/477d5474ca510eaa5e766e2532f49ed327e09416).

If upgrading immediately is not possible, restrict access to `PATCH /api/system/storage/path` at
the reverse proxy and verify that the server's configured `dataDir` has not been altered before
restarting the service.

## References

- CVE record: [CVE-2026-158815 on cve.org](https://www.cve.org/CVERecord?id=CVE-2026-158815)
- CNA advisory: [VulnCheck advisory](https://www.vulncheck.com/advisories/telo-before-0.18.2-missing-authorization-via-patch-api-system-storage-path)
- Patched release: [junlong-cloud/telo v0.18.2](https://github.com/junlong-cloud/telo/releases/tag/v0.18.2)
- Fix commit: [`477d5474ca510eaa5e766e2532f49ed327e09416`](https://github.com/junlong-cloud/telo/commit/477d5474ca510eaa5e766e2532f49ed327e09416)
- Vulnerable code (`v0.18.1`): [`apps/server/src/settings.ts#L688-L715`](https://github.com/junlong-cloud/telo/blob/v0.18.1/apps/server/src/settings.ts#L688-L715)
