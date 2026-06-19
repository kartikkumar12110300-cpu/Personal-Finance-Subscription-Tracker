import { useTheme } from "../../context/ThemeContext";
import { fmt } from "../../utils/formatters";

export default function BudgetRing({ spent, budget }) {
  const { theme } = useTheme();

  const pct    = Math.min(spent / budget, 1);
  const R      = 56;
  const cx     = 70;
  const cy     = 70;
  const sw     = 10;
  const circ   = 2 * Math.PI * R;
  const dash   = pct * circ;
  const color  = pct > 0.85 ? theme.danger : pct > 0.65 ? theme.warning : theme.success;
  const statusColor = pct > 1 ? theme.danger : theme.success;

  return (
    <div
      style={{
        background:   theme.card,
        border:       `1px solid ${theme.border}`,
        borderRadius: "1rem",
        padding:      "1.25rem",
      }}
    >
      <div
        style={{
          fontSize:      "0.72rem",
          fontWeight:    600,
          color:         theme.subText,
          textTransform: "uppercase",
          letterSpacing: "0.05em",
          marginBottom:  "1rem",
        }}
      >
        Budget Usage
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "1.25rem" }}>
        {/* Ring SVG */}
        <div style={{ position: "relative", width: 140, height: 140, flexShrink: 0 }}>
          <svg width={140} height={140} viewBox="0 0 140 140" style={{ transform: "rotate(-90deg)" }}>
            <circle cx={cx} cy={cy} r={R} fill="none" stroke={theme.card2} strokeWidth={sw} />
            <circle
              cx={cx} cy={cy} r={R}
              fill="none"
              stroke={color}
              strokeWidth={sw}
              strokeDasharray={`${dash} ${circ - dash}`}
              strokeLinecap="round"
              style={{ transition: "stroke-dasharray 0.6s ease, stroke 0.4s" }}
            />
          </svg>
          <div
            style={{
              position:       "absolute",
              inset:          0,
              display:        "flex",
              flexDirection:  "column",
              alignItems:     "center",
              justifyContent: "center",
            }}
          >
            <span
              style={{
                fontSize:           "1.4rem",
                fontWeight:         800,
                color:              theme.text,
                lineHeight:         1,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {Math.round(pct * 100)}%
            </span>
            <span style={{ fontSize: "0.65rem", color: theme.subText, marginTop: 2 }}>of budget</span>
          </div>
        </div>

        {/* Labels */}
        <div>
          <div style={{ fontSize: "1.1rem", fontWeight: 700, fontVariantNumeric: "tabular-nums", color: theme.text }}>
            {fmt(spent)}
          </div>
          <div style={{ fontSize: "0.75rem", color: theme.subText }}>of {fmt(budget)} budget</div>
          <div style={{ marginTop: "0.75rem", fontSize: "0.8rem", color: statusColor, fontWeight: 600 }}>
            {spent > budget
              ? `⚠ Over by ${fmt(spent - budget)}`
              : `✓ ${fmt(budget - spent)} remaining`}
          </div>
        </div>
      </div>
    </div>
  );
}
