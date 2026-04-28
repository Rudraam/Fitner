import { weeklyState } from "../weeklyState";

export default function ShoppingList() {
  const { shoppingList } = weeklyState;
  const total = shoppingList.categories.flatMap(c => c.items).reduce((a, i) => a + i.est, 0);
  const overBudget = total > 75;

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: "32px 16px" }}>
      <div style={{ marginBottom: 24, display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 12 }}>
        <div>
          <h2 className="font-data" style={{ margin: 0, fontSize: 28, fontWeight: 700, color: "#e2e8f0" }}>SHOPPING LIST</h2>
          <p style={{ margin: "4px 0 0", color: "#64748b", fontSize: 13 }}>
            Season: {shoppingList.season} · Budget: $75 {shoppingList.currency}
          </p>
        </div>
        <div style={{ textAlign: "right" }}>
          <p style={{ margin: 0, fontSize: 11, color: "#64748b", textTransform: "uppercase", letterSpacing: 1 }}>Estimated Total</p>
          <p className="font-data" style={{ margin: 0, fontSize: 36, fontWeight: 700, color: overBudget ? "#f87171" : "#4ade80", lineHeight: 1 }}>
            ${total} <span style={{ fontSize: 16, color: "#64748b" }}>{shoppingList.currency}</span>
          </p>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
        {shoppingList.categories.map((cat, ci) => (
          <div key={ci} style={{ background: "#0f172a", border: "1px solid #1e293b", borderRadius: 12, padding: 20 }}>
            <h3 className="font-data" style={{ margin: "0 0 12px", fontSize: 14, fontWeight: 700, color: "#6366f1", textTransform: "uppercase", letterSpacing: 1 }}>
              {cat.name}
            </h3>
            {cat.items.map((item, ii) => (
              <div key={ii} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "7px 0", borderBottom: "1px solid #1e293b" }}>
                <div>
                  <span style={{ fontSize: 13, color: "#e2e8f0" }}>{item.item}</span>
                  <span style={{ marginLeft: 8, fontSize: 11, color: "#64748b" }}>{item.qty}</span>
                </div>
                <span className="font-data" style={{ fontSize: 13, color: "#22d3ee", fontWeight: 600 }}>${item.est}</span>
              </div>
            ))}
          </div>
        ))}
      </div>

      <div style={{ marginTop: 16, padding: "12px 20px", background: "#0f172a", border: "1px solid #1e293b", borderRadius: 12, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: 13, color: "#64748b" }}>Remaining budget</span>
        <span className="font-data" style={{ fontSize: 20, fontWeight: 700, color: overBudget ? "#f87171" : "#4ade80" }}>
          ${(75 - total).toFixed(0)} {shoppingList.currency}
        </span>
      </div>
    </div>
  );
}
