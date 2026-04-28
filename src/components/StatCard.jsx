export default function StatCard({ label, value, sub, accent = "#6366f1" }) {
  return (
    <div style={{ background: "#0f172a", border: "1px solid #1e293b", borderRadius: 12, padding: "16px 20px" }}>
      <p style={{ margin: 0, fontSize: 11, color: "#64748b", textTransform: "uppercase", letterSpacing: 1 }}>{label}</p>
      <p className="font-data" style={{ margin: "4px 0 2px", fontSize: 32, fontWeight: 700, color: accent, lineHeight: 1 }}>{value}</p>
      {sub && <p style={{ margin: 0, fontSize: 12, color: "#94a3b8" }}>{sub}</p>}
    </div>
  );
}
