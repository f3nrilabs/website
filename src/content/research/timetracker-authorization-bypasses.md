---
title: "DRYTRIX TimeTracker < 5.25.0: five authorization bypasses across CRM, projects, tasks, issues and comments"
summary: "Five route families skipped ownership or project-membership checks for non-admin users, fixed together in PR #1068 (v5.25.0)."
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

In **DRYTRIX TimeTracker** prior to `v5.25.0`, five sets of routes enforced login without
checking record ownership or project membership. An authenticated non-admin user restricted to
specific projects or CRM records could read and mutate out-of-scope data by supplying object IDs
or querying legacy session endpoints. All five issues were patched in PR
[#1068](https://github.com/DRYTRIX/TimeTracker/pull/1068) (`v5.25.0`).

## Affected routes

| CVE               | Route(s)                                                                  | Missing check                     | Impact                                                     |
| ----------------- | ------------------------------------------------------------------------- | --------------------------------- | ---------------------------------------------------------- |
| `CVE-2026-157318` | `deals.py`, `leads.py` (`view`, `edit`, `close_won`, `close_lost`, stage) | Owner check / `owner_id` clamping | View, modify, close, or reassign others' CRM deals & leads |
| `CVE-2026-157321` | `POST /tasks/create`, `POST /api/tasks/create`                            | `user_can_access_project()`       | Create tasks inside unauthorized projects                  |
| `CVE-2026-157322` | `issues.py` (`link-task`, `status`, `assign`, `priority`)                 | Issue access & `edit_all_issues`  | Modify, reassign, or create tasks from restricted issues   |
| `CVE-2026-157319` | `GET /api/projects`, `/api/tasks`, `/api/projects/<id>/tasks`             | `user_can_access_project()`       | List names and tasks of out-of-scope projects              |
| `CVE-2026-157320` | `GET /api/comments/<id>`, `/api/comments/recent`                          | Parent project access check       | Read comments on restricted projects, tasks, or quotes     |

## Vulnerable patterns

The patches from commit
[`71bd044`](https://github.com/DRYTRIX/TimeTracker/commit/71bd04497fbb52d9b26975213f4ed9b58974f55c)
show the two missing guard patterns directly.

### 1. Missing ownership scoping on CRM routes (`deals.py`, `leads.py`)

CRM listing and mutation handlers queried `Deal` and `Lead` directly by ID without checking
`owner_id`, and `create_lead`/`edit_lead` trusted client-supplied `owner_id` values:

```diff
 def update_deal_stage(deal_id):
     """Update deal stage (used by pipeline drag-and-drop)."""
     deal = Deal.query.get_or_404(deal_id)
+    denied = _require_deal_access(deal)
+    if denied:
+        return jsonify({"ok": False, "error": "Access denied"}), 403
```

```diff
-                owner_id=int(request.form.get("owner_id")) if request.form.get("owner_id") else current_user.id,
+                owner_id=_resolve_owner_id(request.form.get("owner_id")),
```

### 2. Missing project scoping on legacy API and comment routes (`api.py`, `comments.py`)

Legacy session endpoints and comment lookups returned records without verifying whether the
caller belonged to the governing project:

```diff
 def get_project_tasks(project_id):
     if not project:
         return jsonify({"error": "Project not found or inactive"}), 404
+    if not user_can_access_project(current_user, project_id):
+        return jsonify({"error": "You do not have access to this project"}), 403
```

```diff
 def get_comment(comment_id):
     comment = Comment.query.get_or_404(comment_id)
+    pid = _comment_project_id(comment)
+    if pid and not user_can_access_project(current_user, pid):
+        return jsonify({"error": "Access denied"}), 403
     return jsonify({"success": True, "comment": comment.to_dict()})

 def get_recent_comments():
-    comments = Comment.get_recent_comments(limit)
+    allowed_ids = get_allowed_project_ids(current_user)
+    comments = Comment.get_recent_comments(limit, allowed_project_ids=allowed_ids)
```

The same omission affected `tasks.py` (task creation accepted arbitrary `project_id` and populated
the project dropdown with all active projects) and `issues.py` (`link-task`, `status`, `assign`,
and `priority` actions bypassed the check already present on `view_issue`).

## Reproduction

With a session cookie for a non-admin user restricted to project `1`, querying an out-of-scope
project (`2`) returned `200 OK` with its tasks prior to `v5.25.0`:

```http
GET /api/projects/2/tasks HTTP/1.1
Host: timetracker.example.test
Cookie: session=<restricted-user-session>
```

Similarly, reading another project's comments via `/api/comments/recent` or creating a task with
`project_id=2` succeeded without a project-membership error:

```http
POST /api/tasks/create HTTP/1.1
Host: timetracker.example.test
Cookie: session=<restricted-user-session>
Content-Type: application/json

{"project_id": 2, "name": "unauthorized-task-check"}
```

On `v5.25.0`, both requests return `403`.

## Fix

Upgrade to **`DRYTRIX/TimeTracker` `v5.25.0`**. PR
[#1068](https://github.com/DRYTRIX/TimeTracker/pull/1068) adds route-level guards across all five
surfaces:

- `_require_deal_access()`, `_require_lead_access()`, and `_resolve_owner_id()` / `_resolve_lead_owner_id()`
- `get_active_projects_for_user()` and `user_can_access_project()` on task creation and legacy `/api/*` routes
- A shared issue access helper applied to issue action endpoints
- `_comment_project_id()` and `allowed_project_ids` filtering on `/api/comments/<id>` and `/api/comments/recent`

Because authorization remains enforced per route rather than at a single query/policy layer,
future endpoints should reuse these helpers and include explicit non-admin denial tests.

## Timeline

- `2026-12-18` — PR [#1068](https://github.com/DRYTRIX/TimeTracker/pull/1068) opened (`05:37 UTC`), merged (`06:26 UTC`), and `v5.25.0` released (`07:39 UTC`).
- `2026-12-22` — `CVE-2026-157318` through `CVE-2026-157322` published by VulnCheck CNA.

## References

- VulnCheck advisories:
  - [CVE-2026-157318](https://www.vulncheck.com/advisories/drytrix-timetracker-4.0.0-before-5.25.0-authorization-bypass-via-crm-deal-and-lead-routes)
  - [CVE-2026-157319](https://www.vulncheck.com/advisories/drytrix-timetracker-4.20.0-before-5.25.0-missing-authorization-via-legacy-api-projects)
  - [CVE-2026-157320](https://www.vulncheck.com/advisories/drytrix-timetracker-4.20.0-before-5.25.0-missing-authorization-via-api-comments-endpoints)
  - [CVE-2026-157321](https://www.vulncheck.com/advisories/drytrix-timetracker-4.20.0-before-5.25.0-missing-authorization-via-project-id-in-task-creation)
  - [CVE-2026-157322](https://www.vulncheck.com/advisories/drytrix-timetracker-4.6.0-before-5.25.0-missing-authorization-via-issue-action-routes)
- [PR #1068](https://github.com/DRYTRIX/TimeTracker/pull/1068) · [Commit `71bd044`](https://github.com/DRYTRIX/TimeTracker/commit/71bd04497fbb52d9b26975213f4ed9b58974f55c) · [Release `v5.25.0`](https://github.com/DRYTRIX/TimeTracker/releases/tag/v5.25.0)
