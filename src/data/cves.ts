/**
 * Published CVE records attributed to F3NRI.
 * All 13 entries are PUBLISHED on cve.org (CNA: VulnCheck).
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
  writeupSlug?: string;
}

export const publishedCves: readonly CveRecord[] = [
  {
    id: "CVE-2026-160894",
    product: "TimeTracker",
    vendor: "DRYTRIX",
    affected: "4.20.0 – < 5.25.1",
    fixed: "5.25.1",
    cwe: "CWE-862",
    cvss31: "5.4",
    cvss40: "5.3",
    severity: "medium",
    published: "2026-12-28",
    summary:
      "API v1 comment endpoints skip project access checks, letting comment-scoped tokens read and add comments on unauthorized projects.",
    cveUrl: "https://www.cve.org/CVERecord?id=CVE-2026-160894",
    vulncheckUrl:
      "https://www.vulncheck.com/advisories/drytrix-timetracker-4.20.0-before-5.25.1-missing-authorization-via-api-v1-comments",
  },
  {
    id: "CVE-2026-160895",
    product: "TimeTracker",
    vendor: "DRYTRIX",
    affected: "4.20.0 – < 5.25.1",
    fixed: "5.25.1",
    cwe: "CWE-862",
    cvss31: "4.3",
    cvss40: "5.3",
    severity: "medium",
    published: "2026-12-28",
    summary:
      "GET /api/kiosk/projects ignores the caller's project scope and lists all active project and client names.",
    cveUrl: "https://www.cve.org/CVERecord?id=CVE-2026-160895",
    vulncheckUrl:
      "https://www.vulncheck.com/advisories/drytrix-timetracker-4.20.0-before-5.25.1-missing-authorization-via-kiosk-project-list",
  },
  {
    id: "CVE-2026-160896",
    product: "TimeTracker",
    vendor: "DRYTRIX",
    affected: "4.0.0 – < 5.25.1",
    fixed: "5.25.1",
    cwe: "CWE-862",
    cvss31: "4.3",
    cvss40: "5.3",
    severity: "medium",
    published: "2026-12-28",
    summary:
      "Lead conversion checks only lead ownership, letting users without the create_clients permission create client records.",
    cveUrl: "https://www.cve.org/CVERecord?id=CVE-2026-160896",
    vulncheckUrl:
      "https://www.vulncheck.com/advisories/drytrix-timetracker-4.0.0-before-5.25.1-missing-authorization-via-lead-conversion",
  },
  {
    id: "CVE-2026-160231",
    product: "ryot",
    vendor: "IgnisDa",
    affected: "7.4.0 – < 10.7.1",
    fixed: "10.7.1",
    cwe: "CWE-863",
    cvss31: "8.2",
    cvss40: "8.8",
    severity: "high",
    published: "2026-12-26",
    summary:
      "Public profile and access link sessions are treated as the account owner's session, exposing integration credentials and allowing API token creation.",
    cveUrl: "https://www.cve.org/CVERecord?id=CVE-2026-160231",
    vulncheckUrl:
      "https://www.vulncheck.com/advisories/ryot-7.4.0-before-10.7.1-authorization-bypass-via-public-profile-and-access-link-sessions",
  },
  {
    id: "CVE-2026-160230",
    product: "orbit",
    vendor: "schmitech",
    affected: "2.3.1 – < 2.3.7",
    fixed: "2.3.7",
    cwe: "CWE-89",
    cvss31: "7.2",
    cvss40: "8.6",
    severity: "high",
    published: "2026-12-26",
    summary:
      "SQL injection through an unvalidated adapter config.table value lets operators steal admin session tokens and escalate privileges.",
    cveUrl: "https://www.cve.org/CVERecord?id=CVE-2026-160230",
    vulncheckUrl:
      "https://www.vulncheck.com/advisories/schmitech-orbit-2.3.1-before-2.3.7-sql-injection-via-qassqlretriever-config-table",
  },
  {
    id: "CVE-2026-160021",
    product: "Taskosaur",
    vendor: "Taskosaur",
    affected: "< 0.1.4",
    fixed: "0.1.4",
    cwe: "CWE-639",
    cvss31: "8.3",
    cvss40: "8.7",
    severity: "high",
    published: "2026-12-25",
    summary:
      "Jira sync matches jiraIssueId values globally, letting authenticated users take over other tenants' tasks and read their descriptions and comments.",
    cveUrl: "https://www.cve.org/CVERecord?id=CVE-2026-160021",
    vulncheckUrl:
      "https://www.vulncheck.com/advisories/taskosaur-before-0.1.4-cross-tenant-task-takeover-via-jira-sync",
  },
  {
    id: "CVE-2026-160022",
    product: "Taskosaur",
    vendor: "Taskosaur",
    affected: "< 0.1.4",
    fixed: "0.1.4",
    cwe: "CWE-863",
    cvss31: "7.6",
    cvss40: "7.2",
    severity: "high",
    published: "2026-12-25",
    summary:
      "RolesGuard trusts a caller-supplied organizationId, exposing other tenants' Jira and Trello integrations to use, changes, or deletion.",
    cveUrl: "https://www.cve.org/CVERecord?id=CVE-2026-160022",
    vulncheckUrl:
      "https://www.vulncheck.com/advisories/taskosaur-before-0.1.4-cross-tenant-authorization-bypass-via-organizationid-in-rolesguard",
  },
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
