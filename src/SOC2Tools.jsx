import { useState, useMemo } from "react";

// ─── DESIGN TOKENS ────────────────────────────────────────────────────────────
const C = {
  bg: "#070D1A",
  surface: "#0C1828",
  surfaceHigh: "#112236",
  border: "rgba(14,165,233,0.15)",
  borderBright: "rgba(14,165,233,0.4)",
  accent: "#0EA5E9",
  accent2: "#06B6D4",
  accentDim: "rgba(14,165,233,0.12)",
  text: "#E2E8F0",
  textMid: "#94A3B8",
  textDim: "#475569",
  green: "#10B981",
  greenDim: "rgba(16,185,129,0.12)",
  amber: "#F59E0B",
  amberDim: "rgba(245,158,11,0.12)",
  red: "#EF4444",
  redDim: "rgba(239,68,68,0.12)",
  purple: "#8B5CF6",
  purpleDim: "rgba(139,92,246,0.12)",
};

// ─── CHECKLIST DATA ───────────────────────────────────────────────────────────
const CHECKLIST = [
  {
    id: "cc1", tsc: "CC1", title: "Control Environment",
    color: "#0EA5E9",
    items: [
      { id: "cc1_1", text: "Senior management has demonstrated commitment to security and compliance", risk: "high" },
      { id: "cc1_2", text: "A formal security policy exists and has been approved by management", risk: "high" },
      { id: "cc1_3", text: "Organizational structure clearly assigns security responsibilities", risk: "medium" },
      { id: "cc1_4", text: "All personnel have been screened prior to access (background checks)", risk: "medium" },
      { id: "cc1_5", text: "Security awareness training is conducted at least annually", risk: "high" },
      { id: "cc1_6", text: "Personnel acknowledge they have read and accepted security policies", risk: "medium" },
    ],
  },
  {
    id: "cc2", tsc: "CC2", title: "Communication & Information",
    color: "#06B6D4",
    items: [
      { id: "cc2_1", text: "Security policies are communicated to all relevant personnel", risk: "medium" },
      { id: "cc2_2", text: "System and data inventory is documented and maintained", risk: "high" },
      { id: "cc2_3", text: "Security incidents can be reported via a clear channel", risk: "medium" },
      { id: "cc2_4", text: "External parties (customers, regulators) are informed of relevant security matters", risk: "low" },
    ],
  },
  {
    id: "cc3", tsc: "CC3", title: "Risk Assessment",
    color: "#8B5CF6",
    items: [
      { id: "cc3_1", text: "A formal risk assessment has been conducted within the last 12 months", risk: "high" },
      { id: "cc3_2", text: "Risks are scored using a documented likelihood × impact methodology", risk: "high" },
      { id: "cc3_3", text: "Risk treatment decisions (accept, mitigate, transfer, avoid) are documented", risk: "high" },
      { id: "cc3_4", text: "Risk register is reviewed and updated at least annually", risk: "medium" },
      { id: "cc3_5", text: "New risks from significant changes (new features, vendors) are assessed", risk: "medium" },
    ],
  },
  {
    id: "cc6", tsc: "CC6", title: "Logical & Physical Access",
    color: "#F59E0B",
    items: [
      { id: "cc6_1", text: "Formal access request and approval process exists and is followed", risk: "high" },
      { id: "cc6_2", text: "Least privilege principle is enforced across all systems", risk: "high" },
      { id: "cc6_3", text: "Multi-factor authentication (MFA) is required for all production systems", risk: "high" },
      { id: "cc6_4", text: "Access reviews are conducted at least quarterly", risk: "high" },
      { id: "cc6_5", text: "User access is revoked within 24 hours of termination", risk: "high" },
      { id: "cc6_6", text: "Privileged access is restricted and separately monitored", risk: "high" },
      { id: "cc6_7", text: "Unique credentials are used — no shared accounts in production", risk: "high" },
      { id: "cc6_8", text: "Remote access requires VPN or equivalent secure channel", risk: "medium" },
      { id: "cc6_9", text: "Physical access to server/cloud infrastructure is controlled", risk: "medium" },
      { id: "cc6_10", text: "Encryption is used for data in transit (TLS 1.2+)", risk: "high" },
      { id: "cc6_11", text: "Encryption is used for data at rest (AES-256 or equivalent)", risk: "high" },
    ],
  },
  {
    id: "cc7", tsc: "CC7", title: "System Operations & Monitoring",
    color: "#10B981",
    items: [
      { id: "cc7_1", text: "Security monitoring and alerting is in place for production systems", risk: "high" },
      { id: "cc7_2", text: "Audit logs are enabled, retained, and reviewed", risk: "high" },
      { id: "cc7_3", text: "A formal incident response plan exists and has been tested", risk: "high" },
      { id: "cc7_4", text: "Vulnerability scanning is conducted at least quarterly", risk: "high" },
      { id: "cc7_5", text: "Penetration testing is conducted at least annually", risk: "medium" },
      { id: "cc7_6", text: "Security patches are applied according to a documented SLA", risk: "high" },
      { id: "cc7_7", text: "Anomalous activity alerts are investigated and documented", risk: "medium" },
    ],
  },
  {
    id: "cc8", tsc: "CC8", title: "Change Management",
    color: "#EF4444",
    items: [
      { id: "cc8_1", text: "All code changes go through peer review before merging to production", risk: "high" },
      { id: "cc8_2", text: "Direct pushes to production/main branch are restricted", risk: "high" },
      { id: "cc8_3", text: "Automated tests run in CI/CD pipeline before deployment", risk: "medium" },
      { id: "cc8_4", text: "Production deployments are logged and approved", risk: "high" },
      { id: "cc8_5", text: "Emergency changes have a documented post-hoc approval process", risk: "medium" },
      { id: "cc8_6", text: "Change management process covers infrastructure changes, not just code", risk: "medium" },
    ],
  },
  {
    id: "cc9", tsc: "CC9", title: "Risk Mitigation — Vendors",
    color: "#F97316",
    items: [
      { id: "cc9_1", text: "All vendors processing customer data have been formally assessed", risk: "high" },
      { id: "cc9_2", text: "Vendor security certifications (SOC 2, ISO 27001) have been verified", risk: "high" },
      { id: "cc9_3", text: "Data Processing Agreements are in place with all relevant vendors", risk: "high" },
      { id: "cc9_4", text: "Vendor risk assessments are reviewed at least annually", risk: "medium" },
      { id: "cc9_5", text: "Sub-processor list is maintained and disclosed to customers", risk: "medium" },
    ],
  },
  {
    id: "a1", tsc: "A1", title: "Availability",
    color: "#06B6D4",
    items: [
      { id: "a1_1", text: "SLA / uptime commitments are documented and monitored", risk: "high" },
      { id: "a1_2", text: "Automated backups are in place with documented retention", risk: "high" },
      { id: "a1_3", text: "Backup restoration has been tested within the last 12 months", risk: "high" },
      { id: "a1_4", text: "A Business Continuity / Disaster Recovery plan exists", risk: "high" },
      { id: "a1_5", text: "DR plan has been tested (tabletop exercise or full DR drill)", risk: "medium" },
      { id: "a1_6", text: "Infrastructure monitoring and uptime alerts are configured", risk: "high" },
      { id: "a1_7", text: "RTO and RPO targets are defined and achievable", risk: "medium" },
    ],
  },
];

// ─── EVIDENCE TRACKER DATA ────────────────────────────────────────────────────
const EVIDENCE = [
  {
    tsc: "CC1", title: "Control Environment",
    controls: [
      {
        id: "e_cc1_1", ref: "CC1.1", title: "Security Policy",
        desc: "Documented information security policy approved by management",
        evidence: ["Signed copy of Information Security Policy", "Date of last approval / review"],
        tools: ["Notion", "Confluence", "Google Drive", "SharePoint"],
        frequency: "Annual review",
        template: "01_Information_Security_Policy.pdf",
      },
      {
        id: "e_cc1_2", ref: "CC1.4", title: "Security Training",
        desc: "All personnel complete security awareness training annually",
        evidence: ["Training completion records with dates", "Training curriculum / content", "Sign-off log with employee signatures"],
        tools: ["KnowBe4", "Drata", "Google Classroom", "Manual tracking"],
        frequency: "Annual",
        template: null,
      },
      {
        id: "e_cc1_3", ref: "CC1.5", title: "Policy Acknowledgment",
        desc: "Employees acknowledge they have read and accepted policies",
        evidence: ["Signed Acceptable Use Policy for all staff", "Dated acknowledgment records"],
        tools: ["DocuSign", "HelloSign", "HR system"],
        frequency: "Onboarding + annual",
        template: "02_Acceptable_Use_Policy.pdf",
      },
    ],
  },
  {
    tsc: "CC3", title: "Risk Assessment",
    controls: [
      {
        id: "e_cc3_1", ref: "CC3.1", title: "Risk Assessment",
        desc: "Annual formal risk assessment with documented findings",
        evidence: ["Completed Risk Assessment Template", "Risk register with scores and owners", "Evidence of management review"],
        tools: ["Spreadsheet", "Drata", "Vanta", "Secureframe"],
        frequency: "Annual minimum",
        template: "07_Risk_Assessment_Template.pdf",
      },
    ],
  },
  {
    tsc: "CC6", title: "Logical Access",
    controls: [
      {
        id: "e_cc6_1", ref: "CC6.1", title: "Access Provisioning",
        desc: "Formal process to grant access with documented approvals",
        evidence: ["Access request tickets (e.g. Jira, Linear)", "Manager approval records", "Sample of 5–10 recent access requests"],
        tools: ["Jira", "Linear", "ServiceNow", "Email approval trail"],
        frequency: "Per occurrence",
        template: "06_Access_Control_Review_Log.pdf",
      },
      {
        id: "e_cc6_2", ref: "CC6.2", title: "Quarterly Access Reviews",
        desc: "Documented quarterly review of who has access to production systems",
        evidence: ["Completed Access Review Log (all 4 quarters)", "Reviewer sign-off", "Evidence of any access removed"],
        tools: ["AWS IAM Access Analyzer", "Okta", "Manual review log"],
        frequency: "Quarterly — 4 reviews per audit year",
        template: "06_Access_Control_Review_Log.pdf",
      },
      {
        id: "e_cc6_3", ref: "CC6.3", title: "Offboarding / Deprovisioning",
        desc: "User access revoked within 24 hours of termination",
        evidence: ["Offboarding checklist with timestamps", "Sample of 3–5 terminated user deprovisionings", "HR termination date vs access removal date"],
        tools: ["Okta lifecycle", "HR system", "Manual checklist"],
        frequency: "Per termination event",
        template: null,
      },
      {
        id: "e_cc6_4", ref: "CC6.6", title: "MFA Enforcement",
        desc: "MFA enforced on all production and sensitive systems",
        evidence: ["Screenshot of MFA policy in IDP (Okta/Google)", "List of systems with MFA enforcement", "Screenshot of MFA enforcement in AWS console"],
        tools: ["Okta", "Google Workspace", "AWS IAM", "1Password"],
        frequency: "Ongoing — screenshot at audit time",
        template: null,
      },
    ],
  },
  {
    tsc: "CC7", title: "System Operations",
    controls: [
      {
        id: "e_cc7_1", ref: "CC7.1", title: "Security Monitoring",
        desc: "Active monitoring and alerting on production systems",
        evidence: ["Screenshot of monitoring dashboard (Datadog, CloudWatch, etc.)", "Sample of security alerts and responses", "Log retention policy and configuration"],
        tools: ["Datadog", "AWS CloudWatch", "Splunk", "Elastic SIEM"],
        frequency: "Ongoing — sample 3 months of alerts",
        template: null,
      },
      {
        id: "e_cc7_2", ref: "CC7.3", title: "Incident Response",
        desc: "Formal IRP tested at least annually",
        evidence: ["Signed Incident Response Plan", "Evidence of tabletop exercise or drill", "Sample incident tickets (if any occurred)"],
        tools: ["PagerDuty", "Opsgenie", "Jira", "Linear"],
        frequency: "Test annually; use per incident",
        template: "03_Incident_Response_Plan.pdf",
      },
      {
        id: "e_cc7_3", ref: "CC7.4", title: "Vulnerability Management",
        desc: "Regular vulnerability scanning and patching with documented SLA",
        evidence: ["Vulnerability scan reports (last 4 quarters)", "Patch management SLA policy", "Evidence of critical patches applied within SLA"],
        tools: ["Snyk", "Qualys", "AWS Inspector", "Tenable"],
        frequency: "Quarterly scans minimum",
        template: null,
      },
    ],
  },
  {
    tsc: "CC8", title: "Change Management",
    controls: [
      {
        id: "e_cc8_1", ref: "CC8.1", title: "Code Review & Deployment",
        desc: "All production changes go through PR review with documented approval",
        evidence: ["GitHub branch protection settings screenshot", "Sample of 10 merged PRs showing approvals", "CI/CD pipeline passing status checks"],
        tools: ["GitHub", "GitLab", "Bitbucket"],
        frequency: "Per deployment — sample 10–25 changes",
        template: "04_Change_Management_Policy.pdf",
      },
    ],
  },
  {
    tsc: "CC9", title: "Vendor Management",
    controls: [
      {
        id: "e_cc9_1", ref: "CC9.2", title: "Vendor Risk Assessments",
        desc: "All key vendors formally assessed for security risk",
        evidence: ["Completed Vendor Risk Assessment for each key vendor", "Vendor SOC 2 reports (or equivalent)", "DPAs with relevant vendors"],
        tools: ["Manual assessment", "OneTrust", "ProcessUnity"],
        frequency: "Annual per vendor",
        template: "05_Vendor_Risk_Assessment.pdf",
      },
    ],
  },
  {
    tsc: "A1", title: "Availability",
    controls: [
      {
        id: "e_a1_1", ref: "A1.2", title: "Backup & Recovery",
        desc: "Automated backups configured and tested",
        evidence: ["Backup configuration screenshots (AWS RDS, S3 policy, etc.)", "Restore test records with dates and results", "RPO/RTO targets documented"],
        tools: ["AWS Backup", "RDS Snapshots", "Veeam"],
        frequency: "Test quarterly; document annually",
        template: "08_Business_Continuity_DR_Plan.pdf",
      },
      {
        id: "e_a1_2", ref: "A1.3", title: "DR Plan & Testing",
        desc: "Business Continuity / DR plan tested with documented results",
        evidence: ["Signed BC/DR Plan", "DR test log showing test date, scenario, and outcome", "RTO achieved vs target"],
        tools: ["Manual tabletop", "AWS DR runbook", "Runbook automation"],
        frequency: "Annual DR test",
        template: "08_Business_Continuity_DR_Plan.pdf",
      },
    ],
  },
];

// ─── SHARED UI ────────────────────────────────────────────────────────────────
function Tag({ children, color = C.accent, bg }) {
  return (
    <span style={{
      fontSize: 10, fontFamily: "monospace", fontWeight: 700,
      color, background: bg || color + "20",
      padding: "2px 8px", borderRadius: 4,
      border: `1px solid ${color}40`,
    }}>{children}</span>
  );
}

function RiskPill({ risk }) {
  const map = { high: [C.red, C.redDim], medium: [C.amber, C.amberDim], low: [C.green, C.greenDim] };
  const [c, bg] = map[risk] || [C.textMid, C.surface];
  return <Tag color={c} bg={bg}>{risk.toUpperCase()}</Tag>;
}

function StatusBtn({ value, onChange }) {
  const opts = [
    { v: "yes", label: "✓ Yes", color: C.green, bg: C.greenDim },
    { v: "partial", label: "~ Partial", color: C.amber, bg: C.amberDim },
    { v: "no", label: "✗ No", color: C.red, bg: C.redDim },
    { v: "na", label: "N/A", color: C.textMid, bg: C.surface },
  ];
  return (
    <div style={{ display: "flex", gap: 4 }}>
      {opts.map(o => (
        <button key={o.v} onClick={() => onChange(o.v)} style={{
          padding: "4px 10px", borderRadius: 6, fontSize: 11, fontWeight: 700,
          fontFamily: "monospace", cursor: "pointer",
          background: value === o.v ? o.bg : "transparent",
          color: value === o.v ? o.color : C.textDim,
          border: `1px solid ${value === o.v ? o.color + "60" : C.border}`,
          transition: "all 0.15s",
          transform: value === o.v ? "scale(1.05)" : "scale(1)",
        }}>{o.label}</button>
      ))}
    </div>
  );
}

function ScoreDial({ score, size = 120 }) {
  const r = size * 0.38;
  const circ = 2 * Math.PI * r;
  const fill = (score / 100) * circ;
  const color = score >= 80 ? C.green : score >= 60 ? C.amber : score >= 40 ? "#F97316" : C.red;
  const label = score >= 80 ? "Low Risk" : score >= 60 ? "Moderate" : score >= 40 ? "Elevated" : "Critical";
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <defs>
          <linearGradient id={`dg_${size}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={color} />
            <stop offset="100%" stopColor={color + "88"} />
          </linearGradient>
        </defs>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={C.surfaceHigh} strokeWidth={size*0.1} />
        <circle cx={size/2} cy={size/2} r={r} fill="none"
          stroke={`url(#dg_${size})`} strokeWidth={size*0.1}
          strokeDasharray={`${fill} ${circ}`} strokeLinecap="round"
          transform={`rotate(-90 ${size/2} ${size/2})`}
          style={{ transition: "stroke-dasharray 1s ease" }}
        />
        <text x={size/2} y={size/2 - 4} textAnchor="middle" fontSize={size*0.22} fontWeight="800" fill={color} fontFamily="monospace">{score}</text>
        <text x={size/2} y={size/2 + size*0.13} textAnchor="middle" fontSize={size*0.09} fill={C.textMid} fontFamily="monospace">/100</text>
      </svg>
      <span style={{ fontSize: 11, color, fontWeight: 700, fontFamily: "monospace",
        background: color + "15", padding: "2px 10px", borderRadius: 10, border: `1px solid ${color}30` }}>
        {label}
      </span>
    </div>
  );
}

// ─── TAB 1: READINESS CHECKLIST ───────────────────────────────────────────────
function ChecklistTab() {
  const [answers, setAnswers] = useState({});
  const [activeSection, setActiveSection] = useState("cc1");

  const allItems = CHECKLIST.flatMap(s => s.items);
  const answered = Object.keys(answers).length;
  const score = allItems.length === 0 ? 0 : Math.round(
    (allItems.reduce((sum, q) => {
      const v = answers[q.id];
      return sum + (v === "yes" || v === "na" ? 1 : v === "partial" ? 0.5 : 0);
    }, 0) / allItems.length) * 100
  );

  const section = CHECKLIST.find(s => s.id === activeSection);

  const gaps = allItems.filter(q => answers[q.id] === "no" || answers[q.id] === "partial")
    .sort((a, b) => ({ high: 0, medium: 1, low: 2 }[a.risk] - ({ high: 0, medium: 1, low: 2 }[b.risk])));

  return (
    <div style={{ display: "flex", gap: 20, flex: 1 }}>
      {/* Sidebar */}
      <div style={{ width: 220, flexShrink: 0, display: "flex", flexDirection: "column", gap: 12 }}>
        <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 12, padding: 16, textAlign: "center" }}>
          <div style={{ fontSize: 10, color: C.textDim, letterSpacing: 2, textTransform: "uppercase", marginBottom: 10, fontFamily: "monospace" }}>LIVE SCORE</div>
          <ScoreDial score={answered > 0 ? score : 0} />
          <div style={{ marginTop: 10, fontSize: 11, color: C.textMid, fontFamily: "monospace" }}>
            {answered}/{allItems.length} answered
          </div>
        </div>

        <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 12, padding: 12 }}>
          {CHECKLIST.map(s => {
            const done = s.items.filter(q => answers[q.id]).length;
            const pct = Math.round((done / s.items.length) * 100);
            const isActive = s.id === activeSection;
            return (
              <button key={s.id} onClick={() => setActiveSection(s.id)} style={{
                width: "100%", textAlign: "left", background: isActive ? s.color + "18" : "transparent",
                border: `1px solid ${isActive ? s.color + "50" : "transparent"}`,
                borderRadius: 8, padding: "8px 10px", marginBottom: 3, cursor: "pointer",
                transition: "all 0.15s",
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
                  <span style={{ fontSize: 11, fontWeight: isActive ? 700 : 400, color: isActive ? s.color : C.textMid, fontFamily: "monospace" }}>
                    {s.tsc}
                  </span>
                  <span style={{ fontSize: 10, color: pct === 100 ? C.green : C.textDim, fontFamily: "monospace" }}>
                    {done}/{s.items.length}
                  </span>
                </div>
                <div style={{ fontSize: 11, color: isActive ? C.text : C.textDim, marginBottom: 4, fontFamily: "sans-serif" }}>{s.title}</div>
                <div style={{ background: C.surfaceHigh, borderRadius: 3, height: 4 }}>
                  <div style={{ width: `${pct}%`, height: "100%", background: pct === 100 ? C.green : s.color, borderRadius: 3, transition: "width 0.4s" }} />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 16 }}>
        {/* Section header */}
        <div style={{
          background: C.surface, border: `1px solid ${section.color}30`,
          borderLeft: `4px solid ${section.color}`,
          borderRadius: 12, padding: "16px 20px",
          display: "flex", alignItems: "center", justifyContent: "space-between",
        }}>
          <div>
            <div style={{ fontSize: 11, color: section.color, letterSpacing: 2, textTransform: "uppercase", marginBottom: 2, fontFamily: "monospace" }}>
              Trust Service Criteria {section.tsc}
            </div>
            <div style={{ fontSize: 20, fontWeight: 700, color: C.text }}>{section.title}</div>
            <div style={{ fontSize: 12, color: C.textMid, marginTop: 2, fontFamily: "monospace" }}>
              {section.items.filter(q => answers[q.id]).length}/{section.items.length} answered
            </div>
          </div>
          <Tag color={section.color}>{section.tsc}</Tag>
        </div>

        {/* Questions */}
        {section.items.map((q, i) => {
          const ans = answers[q.id];
          return (
            <div key={q.id} style={{
              background: ans ? (ans === "yes" || ans === "na" ? C.greenDim : ans === "partial" ? C.amberDim : C.redDim) : C.surface,
              border: `1px solid ${ans ? (ans === "yes" || ans === "na" ? C.green + "30" : ans === "partial" ? C.amber + "30" : C.red + "30") : C.border}`,
              borderRadius: 10, padding: "14px 16px",
              transition: "all 0.2s",
            }}>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 12, marginBottom: 10 }}>
                <div style={{
                  minWidth: 26, height: 26, borderRadius: 6, background: ans ? section.color + "25" : C.surfaceHigh,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 11, fontWeight: 800, color: ans ? section.color : C.textDim,
                  fontFamily: "monospace", flexShrink: 0,
                }}>{i + 1}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13.5, color: C.text, lineHeight: 1.5, marginBottom: 6, fontFamily: "sans-serif" }}>{q.text}</div>
                  <RiskPill risk={q.risk} />
                </div>
              </div>
              <div style={{ paddingLeft: 38 }}>
                <StatusBtn value={answers[q.id]} onChange={v => setAnswers(p => ({ ...p, [q.id]: v }))} />
              </div>
            </div>
          );
        })}

        {/* Nav buttons */}
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4 }}>
          {(() => {
            const idx = CHECKLIST.findIndex(s => s.id === activeSection);
            return <>
              <button onClick={() => idx > 0 && setActiveSection(CHECKLIST[idx - 1].id)} disabled={idx === 0}
                style={{ background: "transparent", color: idx === 0 ? C.textDim : C.accent, border: `1px solid ${idx === 0 ? C.border : C.borderBright}`, borderRadius: 8, padding: "8px 20px", fontSize: 12, cursor: idx === 0 ? "not-allowed" : "pointer", fontFamily: "monospace" }}>
                ← Previous
              </button>
              {idx < CHECKLIST.length - 1 ? (
                <button onClick={() => setActiveSection(CHECKLIST[idx + 1].id)}
                  style={{ background: `linear-gradient(135deg, ${C.accent}, #0284C7)`, color: "white", border: "none", borderRadius: 8, padding: "8px 20px", fontSize: 12, cursor: "pointer", fontFamily: "monospace", boxShadow: `0 4px 12px ${C.accent}40` }}>
                  Next →
                </button>
              ) : (
                <button onClick={() => {}}
                  style={{ background: `linear-gradient(135deg, ${C.green}, #059669)`, color: "white", border: "none", borderRadius: 8, padding: "8px 20px", fontSize: 12, cursor: "pointer", fontFamily: "monospace" }}>
                  ✓ Complete — View Gaps
                </button>
              )}
            </>;
          })()}
        </div>

        {/* Gaps summary */}
        {gaps.length > 0 && (
          <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 12, padding: "20px" }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: C.text, marginBottom: 4, fontFamily: "sans-serif" }}>
              📋 Gap Summary — {gaps.length} items need attention
            </div>
            <div style={{ fontSize: 12, color: C.textMid, marginBottom: 14, fontFamily: "monospace" }}>Sorted by risk level</div>
            {gaps.slice(0, 8).map((q, i) => {
              const sec = CHECKLIST.find(s => s.items.some(qi => qi.id === q.id));
              const ans = answers[q.id];
              return (
                <div key={q.id} style={{
                  display: "flex", alignItems: "flex-start", gap: 10, padding: "10px 12px",
                  borderRadius: 8, marginBottom: 6,
                  background: ans === "no" ? C.redDim : C.amberDim,
                  border: `1px solid ${ans === "no" ? C.red + "25" : C.amber + "25"}`,
                }}>
                  <div style={{ minWidth: 22, height: 22, borderRadius: "50%", background: ans === "no" ? C.red : C.amber, color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 800, fontFamily: "monospace", flexShrink: 0 }}>{i + 1}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 12.5, color: C.text, marginBottom: 4, fontFamily: "sans-serif" }}>{q.text}</div>
                    <div style={{ display: "flex", gap: 6 }}>
                      <Tag color={sec.color}>{sec.tsc}</Tag>
                      <RiskPill risk={q.risk} />
                      <Tag color={ans === "no" ? C.red : C.amber}>{ans === "no" ? "Not Done" : "Partial"}</Tag>
                    </div>
                  </div>
                </div>
              );
            })}
            {gaps.length > 8 && (
              <div style={{ fontSize: 12, color: C.textDim, textAlign: "center", marginTop: 8, fontFamily: "monospace" }}>
                +{gaps.length - 8} more gaps — answer all questions to see full list
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── TAB 2: EVIDENCE TRACKER ──────────────────────────────────────────────────
function EvidenceTab() {
  const [status, setStatus] = useState({});
  const [expanded, setExpanded] = useState({});
  const [notes, setNotes] = useState({});

  const allControls = EVIDENCE.flatMap(s => s.controls);
  const collected = Object.entries(status).filter(([, v]) => v === "collected").length;
  const inProgress = Object.entries(status).filter(([, v]) => v === "in_progress").length;
  const pct = Math.round((collected / allControls.length) * 100);

  const statusOpts = [
    { v: "collected", label: "✓ Collected", color: C.green, bg: C.greenDim },
    { v: "in_progress", label: "⟳ In Progress", color: C.amber, bg: C.amberDim },
    { v: "missing", label: "✗ Missing", color: C.red, bg: C.redDim },
  ];

  return (
    <div style={{ display: "flex", gap: 20, flex: 1 }}>
      {/* Sidebar */}
      <div style={{ width: 220, flexShrink: 0, display: "flex", flexDirection: "column", gap: 12 }}>
        {/* Progress */}
        <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 12, padding: 16 }}>
          <div style={{ fontSize: 10, color: C.textDim, letterSpacing: 2, textTransform: "uppercase", marginBottom: 12, fontFamily: "monospace" }}>AUDIT READINESS</div>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 12 }}>
            <ScoreDial score={pct} size={110} />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {[
              { label: "Collected", count: collected, color: C.green },
              { label: "In Progress", count: inProgress, color: C.amber },
              { label: "Missing", count: allControls.length - collected - inProgress, color: C.red },
            ].map(r => (
              <div key={r.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: 11, color: C.textMid, fontFamily: "monospace" }}>{r.label}</span>
                <span style={{ fontSize: 13, fontWeight: 700, color: r.color, fontFamily: "monospace" }}>{r.count}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Section nav */}
        <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 12, padding: 12 }}>
          <div style={{ fontSize: 10, color: C.textDim, letterSpacing: 2, textTransform: "uppercase", marginBottom: 8, fontFamily: "monospace" }}>SECTIONS</div>
          {EVIDENCE.map(s => {
            const done = s.controls.filter(c => status[c.id] === "collected").length;
            return (
              <a key={s.tsc} href={`#ev_${s.tsc}`} style={{ display: "block", textDecoration: "none" }}>
                <div style={{ padding: "6px 8px", borderRadius: 6, marginBottom: 2, cursor: "pointer" }}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ fontSize: 11, color: C.accent, fontFamily: "monospace", fontWeight: 700 }}>{s.tsc}</span>
                    <span style={{ fontSize: 10, color: done === s.controls.length ? C.green : C.textDim, fontFamily: "monospace" }}>
                      {done}/{s.controls.length}
                    </span>
                  </div>
                  <div style={{ fontSize: 11, color: C.textMid, fontFamily: "sans-serif" }}>{s.title}</div>
                </div>
              </a>
            );
          })}
        </div>

        {/* Auditor tip */}
        <div style={{ background: C.accentDim, border: `1px solid ${C.borderBright}`, borderRadius: 12, padding: 14 }}>
          <div style={{ fontSize: 11, color: C.accent, fontWeight: 700, marginBottom: 8, fontFamily: "monospace" }}>💡 AUDITOR TIP</div>
          <div style={{ fontSize: 11, color: C.textMid, lineHeight: 1.5, fontFamily: "sans-serif" }}>
            Auditors sample evidence — typically 25 access requests, 5 employee onboardings, and 3 months of change tickets. Start collecting early and keep a running folder per TSC.
          </div>
        </div>
      </div>

      {/* Main */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 20 }}>
        {EVIDENCE.map(section => (
          <div key={section.tsc} id={`ev_${section.tsc}`}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
              <Tag color={C.accent}>{section.tsc}</Tag>
              <span style={{ fontSize: 16, fontWeight: 700, color: C.text, fontFamily: "sans-serif" }}>{section.title}</span>
              <div style={{ flex: 1, height: 1, background: C.border }} />
            </div>

            {section.controls.map(ctrl => {
              const isOpen = expanded[ctrl.id];
              const s = status[ctrl.id];
              const borderColor = s === "collected" ? C.green : s === "in_progress" ? C.amber : s === "missing" ? C.red : C.border;

              return (
                <div key={ctrl.id} style={{
                  background: C.surface, border: `1px solid ${borderColor}`,
                  borderLeft: `3px solid ${borderColor}`,
                  borderRadius: 10, marginBottom: 10, overflow: "hidden",
                  transition: "border-color 0.2s",
                }}>
                  {/* Control header */}
                  <div style={{ padding: "14px 16px", display: "flex", alignItems: "flex-start", gap: 12 }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6, flexWrap: "wrap" }}>
                        <Tag color={C.accent2}>{ctrl.ref}</Tag>
                        <span style={{ fontSize: 14, fontWeight: 700, color: C.text, fontFamily: "sans-serif" }}>{ctrl.title}</span>
                        {ctrl.template && (
                          <Tag color={C.purple} bg={C.purpleDim}>📄 {ctrl.template}</Tag>
                        )}
                      </div>
                      <div style={{ fontSize: 12.5, color: C.textMid, marginBottom: 8, fontFamily: "sans-serif" }}>{ctrl.desc}</div>
                      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                        <Tag color={C.textMid}>⟳ {ctrl.frequency}</Tag>
                        {ctrl.tools.slice(0, 3).map(t => <Tag key={t} color={C.textDim}>{t}</Tag>)}
                      </div>
                    </div>

                    <div style={{ display: "flex", flexDirection: "column", gap: 6, alignItems: "flex-end", flexShrink: 0 }}>
                      {/* Status selector */}
                      <div style={{ display: "flex", gap: 4 }}>
                        {statusOpts.map(o => (
                          <button key={o.v} onClick={() => setStatus(p => ({ ...p, [ctrl.id]: o.v }))} style={{
                            padding: "4px 8px", borderRadius: 6, fontSize: 10, fontWeight: 700,
                            fontFamily: "monospace", cursor: "pointer",
                            background: s === o.v ? o.bg : "transparent",
                            color: s === o.v ? o.color : C.textDim,
                            border: `1px solid ${s === o.v ? o.color + "50" : C.border}`,
                            transition: "all 0.15s",
                          }}>{o.label}</button>
                        ))}
                      </div>
                      {/* Expand */}
                      <button onClick={() => setExpanded(p => ({ ...p, [ctrl.id]: !p[ctrl.id] }))} style={{
                        background: "transparent", color: C.textMid, border: `1px solid ${C.border}`,
                        borderRadius: 6, padding: "3px 10px", fontSize: 11, cursor: "pointer", fontFamily: "monospace"
                      }}>{isOpen ? "▲ Hide" : "▼ Evidence"}</button>
                    </div>
                  </div>

                  {/* Evidence details */}
                  {isOpen && (
                    <div style={{ borderTop: `1px solid ${C.border}`, padding: "14px 16px", background: C.bg }}>
                      <div style={{ marginBottom: 14 }}>
                        <div style={{ fontSize: 11, color: C.accent, fontWeight: 700, marginBottom: 8, fontFamily: "monospace", textTransform: "uppercase", letterSpacing: 1 }}>
                          📎 Required Evidence
                        </div>
                        {ctrl.evidence.map((e, i) => (
                          <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 8, padding: "6px 10px", borderRadius: 6, marginBottom: 4, background: C.surface, border: `1px solid ${C.border}` }}>
                            <span style={{ fontSize: 14, flexShrink: 0, marginTop: 1 }}>📋</span>
                            <span style={{ fontSize: 12.5, color: C.text, fontFamily: "sans-serif" }}>{e}</span>
                          </div>
                        ))}
                      </div>

                      <div style={{ marginBottom: 14 }}>
                        <div style={{ fontSize: 11, color: C.accent2, fontWeight: 700, marginBottom: 8, fontFamily: "monospace", textTransform: "uppercase", letterSpacing: 1 }}>
                          🛠 Tools That Generate This Evidence
                        </div>
                        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                          {ctrl.tools.map(t => (
                            <span key={t} style={{ fontSize: 11, color: C.accent2, background: C.accent2 + "15", border: `1px solid ${C.accent2}30`, padding: "3px 10px", borderRadius: 6, fontFamily: "monospace" }}>{t}</span>
                          ))}
                        </div>
                      </div>

                      {ctrl.template && (
                        <div style={{ marginBottom: 14, padding: "10px 12px", background: C.purpleDim, border: `1px solid ${C.purple}30`, borderRadius: 8 }}>
                          <span style={{ fontSize: 11, color: C.purple, fontFamily: "monospace", fontWeight: 700 }}>
                            📄 Use template: {ctrl.template} (included in your kit)
                          </span>
                        </div>
                      )}

                      <div>
                        <div style={{ fontSize: 11, color: C.textMid, fontWeight: 700, marginBottom: 6, fontFamily: "monospace", textTransform: "uppercase", letterSpacing: 1 }}>
                          📝 Notes / Evidence Location
                        </div>
                        <textarea
                          value={notes[ctrl.id] || ""}
                          onChange={e => setNotes(p => ({ ...p, [ctrl.id]: e.target.value }))}
                          placeholder="e.g. GitHub PR screenshots saved in /audit-2026/CC8/ · Access review log in Notion..."
                          style={{
                            width: "100%", minHeight: 60, background: C.surface,
                            border: `1px solid ${C.border}`, borderRadius: 8,
                            padding: "8px 12px", color: C.text, fontSize: 12,
                            fontFamily: "monospace", resize: "vertical", outline: "none",
                            boxSizing: "border-box",
                          }}
                        />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function SOC2Tools() {
  const [tab, setTab] = useState("checklist");

  return (
    <div style={{ minHeight: "100vh", background: C.bg, color: C.text, fontFamily: "sans-serif" }}>
      {/* Header */}
      <div style={{
        background: C.surface, borderBottom: `1px solid ${C.borderBright}`,
        padding: "16px 32px", display: "flex", alignItems: "center", justifyContent: "space-between",
        position: "sticky", top: 0, zIndex: 100,
        boxShadow: `0 4px 24px rgba(0,0,0,0.5)`,
      }}>
        <div>
          <div style={{ fontSize: 10, color: C.accent, letterSpacing: 3, fontFamily: "monospace", textTransform: "uppercase", marginBottom: 2 }}>SOC 2 Readiness Kit</div>
          <div style={{ fontSize: 18, fontWeight: 800, color: C.text, fontFamily: "monospace" }}>
            {tab === "checklist" ? "Readiness Checklist" : "Evidence Tracker"}
          </div>
        </div>

        {/* Tab switcher */}
        <div style={{ display: "flex", gap: 4, background: C.bg, borderRadius: 10, padding: 4, border: `1px solid ${C.border}` }}>
          {[
            { id: "checklist", label: "📋 Readiness Checklist", sub: "60 controls" },
            { id: "evidence", label: "📎 Evidence Tracker", sub: "What to collect" },
          ].map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              padding: "8px 16px", borderRadius: 8, border: "none",
              background: tab === t.id ? `linear-gradient(135deg, ${C.accent}, #0284C7)` : "transparent",
              color: tab === t.id ? "white" : C.textMid,
              cursor: "pointer", fontFamily: "monospace", fontWeight: tab === t.id ? 700 : 400, fontSize: 13,
              transition: "all 0.2s", boxShadow: tab === t.id ? `0 4px 12px ${C.accent}40` : "none",
            }}>
              {t.label}
              <div style={{ fontSize: 9, opacity: 0.7, marginTop: 1 }}>{t.sub}</div>
            </button>
          ))}
        </div>

        <div style={{ fontSize: 11, color: C.textDim, fontFamily: "monospace", textAlign: "right" }}>
          <div>SOC 2 Readiness Kit</div>
          <div style={{ color: C.accent }}>2026 Edition</div>
        </div>
      </div>

      <div style={{ maxWidth: 1140, margin: "0 auto", padding: "28px 20px", display: "flex" }}>
        {tab === "checklist" ? <ChecklistTab /> : <EvidenceTab />}
      </div>
    </div>
  );
}
