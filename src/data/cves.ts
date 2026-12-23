/**
 * Published CVE records attributed to f3nri, backed by official cve.org (VulnCheck CNA) entries.
 */
export interface CveRecord {
  id: string;
  product: string;
  vendor: string;
  affected: string;
  fixed: string;
  cwe: string;
  cvss31: string;
  cvss40: string;
  severity: "low" | "medium" | "high" | "critical";
  published: string;
  summary: string;
  cveUrl: string;
  vulncheckUrl: string;
  writeupSlug: string;
}

export const publishedCves: readonly CveRecord[] = [
  {
    id: "CVE-2026-158815",
    product: "telo",
    vendor: "junlong-cloud",
    affected: "< 0.18.2",
    fixed: "0.18.2",
    cwe: "CWE-862",
    cvss31: "6.8",
    cvss40: "6.1",
    severity: "medium",
    published: "2026-12-23",
    summary:
      "Missing authorization on PATCH /api/system/storage/path lets any authenticated user redirect dataDir and seed the default admin account on restart.",
    cveUrl: "https://www.cve.org/CVERecord?id=CVE-2026-158815",
    vulncheckUrl:
      "https://www.vulncheck.com/advisories/telo-before-0.18.2-missing-authorization-via-patch-api-system-storage-path",
    writeupSlug: "telo-storage-path-privesc",
  },
  {
    id: "CVE-2026-157318",
    product: "TimeTracker",
    vendor: "DRYTRIX",
    affected: "4.0.0 – < 5.25.0",
    fixed: "5.25.0",
    cwe: "CWE-639",
    cvss31: "5.4",
    cvss40: "5.3",
    severity: "medium",
    published: "2026-12-22",
    summary:
      "Missing ownership checks on CRM deal and lead routes allow authenticated users to view, edit, close, or reassign other users' records.",
    cveUrl: "https://www.cve.org/CVERecord?id=CVE-2026-157318",
    vulncheckUrl:
      "https://www.vulncheck.com/advisories/drytrix-timetracker-4.0.0-before-5.25.0-authorization-bypass-via-crm-deal-and-lead-routes",
    writeupSlug: "timetracker-authorization-bypasses",
  },
  {
    id: "CVE-2026-157321",
    product: "TimeTracker",
    vendor: "DRYTRIX",
    affected: "4.20.0 – < 5.25.0",
    fixed: "5.25.0",
    cwe: "CWE-862",
    cvss31: "5.4",
    cvss40: "5.3",
    severity: "medium",
    published: "2026-12-22",
    summary:
      "Task creation endpoints accept arbitrary project_id values without verifying project membership.",
    cveUrl: "https://www.cve.org/CVERecord?id=CVE-2026-157321",
    vulncheckUrl:
      "https://www.vulncheck.com/advisories/drytrix-timetracker-4.20.0-before-5.25.0-missing-authorization-via-project-id-in-task-creation",
    writeupSlug: "timetracker-authorization-bypasses",
  },
  {
    id: "CVE-2026-157322",
    product: "TimeTracker",
    vendor: "DRYTRIX",
    affected: "4.6.0 – < 5.25.0",
    fixed: "5.25.0",
    cwe: "CWE-862",
    cvss31: "5.4",
    cvss40: "5.3",
    severity: "medium",
    published: "2026-12-22",
    summary:
      "Issue action routes (link-task, status, assign, priority) skip access and edit_all_issues checks for non-admin users.",
    cveUrl: "https://www.cve.org/CVERecord?id=CVE-2026-157322",
    vulncheckUrl:
      "https://www.vulncheck.com/advisories/drytrix-timetracker-4.6.0-before-5.25.0-missing-authorization-via-issue-action-routes",
    writeupSlug: "timetracker-authorization-bypasses",
  },
  {
    id: "CVE-2026-157319",
    product: "TimeTracker",
    vendor: "DRYTRIX",
    affected: "4.20.0 – < 5.25.0",
    fixed: "5.25.0",
    cwe: "CWE-862",
    cvss31: "4.3",
    cvss40: "5.3",
    severity: "medium",
    published: "2026-12-22",
    summary:
      "Legacy session endpoints (/api/projects, /api/tasks) omit user_can_access_project() checks, exposing out-of-scope project and task names.",
    cveUrl: "https://www.cve.org/CVERecord?id=CVE-2026-157319",
    vulncheckUrl:
      "https://www.vulncheck.com/advisories/drytrix-timetracker-4.20.0-before-5.25.0-missing-authorization-via-legacy-api-projects",
    writeupSlug: "timetracker-authorization-bypasses",
  },
  {
    id: "CVE-2026-157320",
    product: "TimeTracker",
    vendor: "DRYTRIX",
    affected: "4.20.0 – < 5.25.0",
    fixed: "5.25.0",
    cwe: "CWE-862",
    cvss31: "4.3",
    cvss40: "5.3",
    severity: "medium",
    published: "2026-12-22",
    summary:
      "Comment endpoints (/api/comments/<id> and /recent) return comments from restricted projects, tasks, and quotes without project access checks.",
    cveUrl: "https://www.cve.org/CVERecord?id=CVE-2026-157320",
    vulncheckUrl:
      "https://www.vulncheck.com/advisories/drytrix-timetracker-4.20.0-before-5.25.0-missing-authorization-via-api-comments-endpoints",
    writeupSlug: "timetracker-authorization-bypasses",
  },
];
