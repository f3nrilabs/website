---
title: "DRYTRIX TimeTracker < 5.25.0: five authorization bypasses across CRM, projects, tasks, issues and comments"
summary: "Five authorization flaws in DRYTRIX TimeTracker allowed authenticated non-admin users to read and modify out-of-scope CRM deals, leads, projects, tasks, issues and comments."
date: 2026-12-22
kind: advisory
tags:
  - cve
  - authorization
  - idor
  - timetracker
draft: false
advisory:
  cves:
    - CVE-2026-157318
    - CVE-2026-157319
    - CVE-2026-157320
    - CVE-2026-157321
    - CVE-2026-157322
  product: TimeTracker
  vendor: DRYTRIX
  affected: "4.0.0 – < 5.25.0"
  fixed: "5.25.0"
  cwe:
    - CWE-639
    - CWE-862
  cvss: "4.3 – 5.4 (CVSS 3.1) · 5.3 (CVSS 4.0)"
  severity: medium
  cna: VulnCheck
---

## Summary

A review of access controls in **DRYTRIX TimeTracker** prior to `v5.25.0` uncovered five distinct
authorization bypass vulnerabilities affecting CRM deals and leads, task creation, issue actions,
legacy session API listing endpoints, and comment retrieval. Every issue allowed an authenticated
non-admin user to read or modify resources outside their assigned project or ownership scope.

All five vulnerabilities were assigned CVE identifiers by VulnCheck and fixed together in
`v5.25.0` via pull request
[#1068](https://github.com/DRYTRIX/TimeTracker/pull/1068).

| CVE                                                                 | Affected            | CWE       | CVSS 3.1 / 4.0 | Vulnerable surface                           |
| ------------------------------------------------------------------- | ------------------- | --------- | -------------- | -------------------------------------------- |
| [CVE-2026-157318](https://www.cve.org/CVERecord?id=CVE-2026-157318) | `4.0.0 – < 5.25.0`  | `CWE-639` | `5.4` / `5.3`  | `app/routes/deals.py`, `app/routes/leads.py` |
| [CVE-2026-157321](https://www.cve.org/CVERecord?id=CVE-2026-157321) | `4.20.0 – < 5.25.0` | `CWE-862` | `5.4` / `5.3`  | `app/routes/tasks.py`, `app/routes/api.py`   |
| [CVE-2026-157322](https://www.cve.org/CVERecord?id=CVE-2026-157322) | `4.6.0 – < 5.25.0`  | `CWE-862` | `5.4` / `5.3`  | `app/routes/issues.py`                       |
| [CVE-2026-157319](https://www.cve.org/CVERecord?id=CVE-2026-157319) | `4.20.0 – < 5.25.0` | `CWE-862` | `4.3` / `5.3`  | `app/routes/api.py` (legacy session API)     |
| [CVE-2026-157320](https://www.cve.org/CVERecord?id=CVE-2026-157320) | `4.20.0 – < 5.25.0` | `CWE-862` | `4.3` / `5.3`  | `app/routes/comments.py`                     |

## Technical breakdown

### CRM deals and leads IDOR (`CVE-2026-157318`)

In `app/routes/deals.py` (`v5.24.0`, lines `258–290`) and `app/routes/leads.py` (lines `125–150`),
handlers accepted user-supplied `deal_id` and `lead_id` parameters without checking record
ownership. Authenticated non-admin users could invoke `view_deal`, `edit_deal`, `close_won`,
`close_lost`, `view_lead`, and `edit_lead` on records belonging to other users — exposing CRM data
and allowing status changes or reassignment via `owner_id`.

- CVSS 3.1: `5.4` (`CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:L/I:L/A:N`)
- CVSS 4.0: `5.3` (`CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:L/VI:L/VA:N/SC:N/SI:N/SA:N`)

### Task creation in unauthorized projects (`CVE-2026-157321`)

In `app/routes/tasks.py` (`v5.24.0`, lines `237–245`) and `app/routes/api.py` (lines
`1855–1860`), the `POST /tasks/create` and `POST /api/tasks/create` endpoints omitted
`user_can_access_project()` validation on the submitted `project_id`. Restricted users could
enumerate active projects from the task form and inject new tasks into projects they had no right
to access.

- CVSS 3.1: `5.4` (`CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:L/I:L/A:N`)
- CVSS 4.0: `5.3` (`CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:L/VI:L/VA:N/SC:N/SI:N/SA:N`)

### Issue action routes (`CVE-2026-157322`)

In `app/routes/issues.py` (`v5.24.0`, lines `389–507`), the issue action endpoints — `link-task`,
`status`, `assign`, and `priority` — skipped access and `edit_all_issues` permission checks.
Authenticated non-admin users could supply arbitrary issue IDs to modify, reassign, change
priority on, or create linked tasks from issues outside their scope.

- CVSS 3.1: `5.4` (`CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:L/I:L/A:N`)
- CVSS 4.0: `5.3` (`CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:L/VI:L/VA:N/SC:N/SI:N/SA:N`)

### Legacy project and task listing API (`CVE-2026-157319`)

In `app/routes/api.py` (`v5.24.0`, lines `625–640` and `1814–1830`), the legacy session API
endpoints `GET /api/projects`, `GET /api/tasks`, and `GET /api/projects/<project_id>/tasks`
skipped `user_can_access_project()` filtering. Users scoped to a subset of projects could list
names and tasks belonging to out-of-scope projects.

- CVSS 3.1: `4.3` (`CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:L/I:N/A:N`)
- CVSS 4.0: `5.3` (`CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:L/VI:N/VA:N/SC:N/SI:N/SA:N`)

### Restricted comment disclosure (`CVE-2026-157320`)

In `app/routes/comments.py` (`v5.24.0`, lines `259–285`), `GET /api/comments/<comment_id>` and
`GET /api/comments/recent` returned comments attached to projects, tasks, or quotes without
verifying whether the requesting user had access to the underlying resource.

- CVSS 3.1: `4.3` (`CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:L/I:N/A:N`)
- CVSS 4.0: `5.3` (`CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:L/VI:N/VA:N/SC:N/SI:N/SA:N`)

## Takeaway

All five findings share the same structural failure mode: **authorization checks applied per route
drift over time.** Web views and newer endpoints enforced project membership and ownership helpers,
while legacy session endpoints, secondary action routes (`close_won`, `link-task`, `priority`), and
cross-cutting endpoints (`/api/comments/recent`) were missed. Scoping queries centrally through a
single policy layer — and testing non-admin denial on every mutating and listing route — prevents
this class of regression from re-entering as features grow.

## Remediation

Upgrade to **`DRYTRIX/TimeTracker` `v5.25.0`** or later. All five authorization checks were added in
PR [#1068](https://github.com/DRYTRIX/TimeTracker/pull/1068) (commit
[`71bd044`](https://github.com/DRYTRIX/TimeTracker/commit/71bd04497fbb52d9b26975213f4ed9b58974f55c)).

## References

- CVE records:
  - [CVE-2026-157318 on cve.org](https://www.cve.org/CVERecord?id=CVE-2026-157318)
  - [CVE-2026-157319 on cve.org](https://www.cve.org/CVERecord?id=CVE-2026-157319)
  - [CVE-2026-157320 on cve.org](https://www.cve.org/CVERecord?id=CVE-2026-157320)
  - [CVE-2026-157321 on cve.org](https://www.cve.org/CVERecord?id=CVE-2026-157321)
  - [CVE-2026-157322 on cve.org](https://www.cve.org/CVERecord?id=CVE-2026-157322)
- VulnCheck advisories:
  - [CVE-2026-157318](https://www.vulncheck.com/advisories/drytrix-timetracker-4.0.0-before-5.25.0-authorization-bypass-via-crm-deal-and-lead-routes)
  - [CVE-2026-157319](https://www.vulncheck.com/advisories/drytrix-timetracker-4.20.0-before-5.25.0-missing-authorization-via-legacy-api-projects)
  - [CVE-2026-157320](https://www.vulncheck.com/advisories/drytrix-timetracker-4.20.0-before-5.25.0-missing-authorization-via-api-comments-endpoints)
  - [CVE-2026-157321](https://www.vulncheck.com/advisories/drytrix-timetracker-4.20.0-before-5.25.0-missing-authorization-via-project-id-in-task-creation)
  - [CVE-2026-157322](https://www.vulncheck.com/advisories/drytrix-timetracker-4.6.0-before-5.25.0-missing-authorization-via-issue-action-routes)
- Fix PR & commit: [DRYTRIX/TimeTracker#1068](https://github.com/DRYTRIX/TimeTracker/pull/1068) · [`71bd04497fbb52d9b26975213f4ed9b58974f55c`](https://github.com/DRYTRIX/TimeTracker/commit/71bd04497fbb52d9b26975213f4ed9b58974f55c)
- Patched release: [DRYTRIX/TimeTracker v5.25.0](https://github.com/DRYTRIX/TimeTracker/releases/tag/v5.25.0)
