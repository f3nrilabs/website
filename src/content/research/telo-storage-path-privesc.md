---
title: "Telo < 0.18.2: unprivileged storage path override to admin takeover"
summary: "PATCH /api/system/storage/path checked authentication without an admin role check, allowing any user to redirect dataDir and trigger default admin seeding on restart."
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

In `junlong-cloud/telo` prior to `0.18.2`, `PATCH /api/system/storage/path` verified only that the
caller had a valid session (`AuthedRequest`) and never checked administrator role membership. Any
authenticated user could point `dataDir` at an empty writable directory so the next server restart
bootstrapped a fresh database containing the default administrator account (`admin123`).

## Root cause

In `apps/server/src/settings.ts` (`v0.18.1`, lines `688–716`), the route accepts any `dataDir`,
creates it recursively if absent, tests write access, and persists the resolved path into
`data/storage-path.json` without `requireAdmin`:

```ts
router.patch("/system/storage/path", (req: AuthedRequest, res) => {
  const body = (req.body || {}) as Partial<UpdateStoragePathRequest>;
  const rawDir = (body.dataDir || "").trim();
  if (!rawDir) {
    res.status(400).json({ error: "请输入有效的数据保存路径" });
    return;
  }
  const resolved = path.resolve(rawDir);
  try {
    fs.mkdirSync(resolved, { recursive: true });
    const probeFile = path.join(resolved, `.teachcub_write_check_${Date.now()}`);
    fs.writeFileSync(probeFile, "ok");
    fs.unlinkSync(probeFile);
  } catch (err) {
    res.status(400).json({
      error: `路径不可写或无法创建：${err instanceof Error ? err.message : "权限不足"}`,
    });
    return;
  }

  const defaultCfgDir = path.join(appDb.repoRoot, "data");
  fs.mkdirSync(defaultCfgDir, { recursive: true });
  fs.writeFileSync(
    path.join(defaultCfgDir, "storage-path.json"),
    JSON.stringify({ dataDir: resolved, updatedAt: new Date().toISOString() }, null, 2),
    "utf8",
  );
  res.json({ storage: getStorageInfo(appDb) });
});
```

On startup, Telo reads `data/storage-path.json`. When that path points to an empty directory,
`v0.18.1` treats it as a first-time installation, initializes a new database, and seeds the default
administrator credentials (`admin123`).

## Reproduction

Send the request below using a low-privileged user token:

```http
PATCH /api/system/storage/path HTTP/1.1
Host: telo.example.test
Authorization: Bearer <non-admin-token>
Content-Type: application/json

{"dataDir": "/tmp/telo-empty"}
```

Vulnerable (`< 0.18.2`): returns `200 OK` with the storage info payload and overwrites
`data/storage-path.json`. After the service restarts, the instance loads `/tmp/telo-empty`, creates
a new database, and accepts login with the default administrator password `admin123`.

Patched (`>= 0.18.2`): returns `403` for non-admin callers and blocks the endpoint entirely outside
desktop runtime mode.

## Exploitability notes

- Takeover requires a server restart (deployment update, host reboot, or operator restart) before
  the newly written `storage-path.json` takes effect.
- Because `fs.mkdirSync(resolved, { recursive: true })` runs against an unvalidated
  `path.resolve(rawDir)`, the caller can also create arbitrary directories writable by the server
  process and leak filesystem error messages on failure.
- Redirecting `dataDir` does not delete the original database on disk, but it cuts off access to
  existing state until `storage-path.json` is reverted and the process restarts.

## Fix

Upgrade to **`junlong-cloud/telo` `v0.18.2`**. Commit
[`477d547`](https://github.com/junlong-cloud/telo/commit/477d5474ca510eaa5e766e2532f49ed327e09416)
adds `requireAdmin` across storage routes, restricts `PATCH /api/system/storage/path` to desktop
runtime mode, validates target directories via `validateStorageTargetDir`, and redacts raw
filesystem errors:

```diff
-router.get('/system/storage', (_req: AuthedRequest, res) => {
+router.get('/system/storage', requireAdmin, (_req: AuthedRequest, res) => {
   res.json({ storage: getStorageInfo(appDb) });
 });

-router.patch('/system/storage/path', (req: AuthedRequest, res) => {
+router.patch('/system/storage/path', requireAdmin, (req: AuthedRequest, res) => {
+  if (process.env.TELO_RUNTIME_TARGET !== 'desktop') {
+    res.status(403).json({
+      error: '仅桌面端本机模式支持修改数据保存路径，服务端部署请通过环境变量 TEACHCUB_DATA_DIR 配置'
+    });
+    return;
+  }
   const body = (req.body || {}) as Partial<UpdateStoragePathRequest>;
-  const rawDir = (body.dataDir || '').trim();
-  if (!rawDir) {
-    res.status(400).json({ error: '请输入有效的数据保存路径' });
+  const checked = validateStorageTargetDir(body.dataDir || '', {
+    repoRoot: appDb.repoRoot,
+    dataDir: appDb.dataDir
+  });
+  if (!checked.ok) {
+    res.status(400).json({ error: checked.error });
     return;
   }
-  const resolved = path.resolve(rawDir);
+  const resolved = checked.resolved;
```

The same commit introduces a `.telo-initialized` marker in `apps/server/src/db.ts` so an existing
installation redirected to an empty directory refuses to start instead of silently reseeding the
default admin account.

## Timeline

- `2026-12-23` — Fix committed (`477d547`) and `v0.18.2` released.
- `2026-12-23` — `CVE-2026-158815` published by VulnCheck CNA.

## References

- [VulnCheck advisory](https://www.vulncheck.com/advisories/telo-before-0.18.2-missing-authorization-via-patch-api-system-storage-path)
- [Release `v0.18.2`](https://github.com/junlong-cloud/telo/releases/tag/v0.18.2)
- [Fix commit `477d547`](https://github.com/junlong-cloud/telo/commit/477d5474ca510eaa5e766e2532f49ed327e09416)
- [Vulnerable handler (`v0.18.1`)](https://github.com/junlong-cloud/telo/blob/v0.18.1/apps/server/src/settings.ts#L688-L715)
