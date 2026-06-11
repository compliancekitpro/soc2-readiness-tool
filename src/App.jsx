import SOC2Tools from './SOC2Tools.jsx'

// ── Replace with your actual Etsy listing URLs before deploying ──────────────
const ETSY_FULL_KIT_URL    = "https://www.etsy.com/shop/compliancekitpro.etsy.com"
const ETSY_AUDIT_BUNDLE_URL = "https://www.etsy.com/shop/compliancekitpro.etsy.com"

function CTABanner() {
  return (
    <div style={{
      background: "linear-gradient(90deg, #0F2444 0%, #0C1828 100%)",
      borderTop: "2px solid #0EA5E9",
      padding: "28px 40px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      flexWrap: "wrap",
      gap: 20,
    }}>
      <div>
        <div style={{
          fontSize: 10, color: "#0EA5E9", letterSpacing: 3,
          fontFamily: "monospace", textTransform: "uppercase", marginBottom: 6
        }}>
          // SOC 2 Readiness Kit
        </div>
        <div style={{
          fontSize: 22, fontWeight: 800, color: "#E2E8F0",
          fontFamily: "monospace", marginBottom: 4
        }}>
          Ready to close your compliance gaps?
        </div>
        <div style={{ fontSize: 14, color: "#64748B", fontFamily: "monospace" }}>
          Get all 8 fillable PDF templates + this tool — instant download on Etsy
        </div>
      </div>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        <a href={ETSY_FULL_KIT_URL} target="_blank" rel="noopener noreferrer" style={{
          background: "linear-gradient(135deg, #0EA5E9, #0284C7)",
          color: "white", textDecoration: "none", borderRadius: 8,
          padding: "12px 24px", fontSize: 13, fontWeight: 700,
          fontFamily: "monospace",
          boxShadow: "0 4px 16px rgba(14,165,233,0.35)",
          display: "inline-block",
        }}>
          Full Kit — $50 →
        </a>
        <a href={ETSY_AUDIT_BUNDLE_URL} target="_blank" rel="noopener noreferrer" style={{
          background: "transparent",
          color: "#8B5CF6", textDecoration: "none", borderRadius: 8,
          padding: "12px 24px", fontSize: 13, fontWeight: 700,
          fontFamily: "monospace",
          border: "1px solid rgba(139,92,246,0.4)",
          display: "inline-block",
        }}>
          Audit-Ready Bundle — $87
        </a>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <div style={{ flex: 1 }}>
        <SOC2Tools />
      </div>
      <CTABanner />
    </div>
  )
}
