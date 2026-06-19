import { useTheme } from "../../context/ThemeContext";
import { fmt, nextRenewal, daysUntil, daysLabel } from "../../utils/formatters";
import { CATEGORY_ICONS, CATEGORY_COLORS } from "../../data/constants";

export default function SubscriptionCard({ sub, onEdit, onDelete, onToggle }) {
  const { theme } = useTheme();

  const renewal = nextRenewal(sub.renewalDay);
  const days    = daysUntil(renewal);
  const urgent  = sub.active && days <= 3;
  const soon    = sub.active && days > 3 && days <= 7;

  const urgencyIcon = urgent ? "🚨 " : soon ? "⚠️ " : "📅 ";
  const renewalColor = urgent ? theme.danger : soon ? theme.warning : theme.text;
  const borderColor = urgent
    ? "rgba(244,63,94,0.4)"
    : soon
    ? "rgba(245,158,11,0.3)"
    : theme.border;

  return (
    <div
      style={{
        background:   theme.card,
        border:       `1px solid ${borderColor}`,
        borderRadius: "1rem",
        overflow:     "hidden",
        opacity:      sub.active ? 1 : 0.6,
        boxShadow:    urgent ? "0 0 20px rgba(244,63,94,0.12)" : "none",
        transition:   "all 0.2s",
      }}
    >
      {/* Colour accent bar */}
      <div style={{ height: 3, background: sub.active ? sub.color : theme.mutedText }} />

      <div style={{ padding: "1.125rem" }}>
        {/* Top row */}
        <div
          style={{
            display:        "flex",
            justifyContent: "space-between",
            alignItems:     "flex-start",
            marginBottom:   "0.875rem",
          }}
        >
          {/* Icon + name */}
          <div style={{ display: "flex", gap: "0.75rem", alignItems: "center" }}>
            <div
              style={{
                width:        40,
                height:       40,
                borderRadius: "0.75rem",
                background:   `${sub.color}20`,
                border:       `1px solid ${sub.color}30`,
                display:      "flex",
                alignItems:   "center",
                justifyContent:"center",
                fontSize:     "1.2rem",
                flexShrink:   0,
              }}
            >
              {CATEGORY_ICONS[sub.category]}
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: "0.95rem", color: theme.text }}>{sub.name}</div>
              <div
                style={{
                  fontSize:   "0.72rem",
                  color:      theme.subText,
                  display:    "flex",
                  alignItems: "center",
                  gap:        "0.375rem",
                }}
              >
                <span
                  style={{
                    width:        6,
                    height:       6,
                    borderRadius: "50%",
                    background:   CATEGORY_COLORS[sub.category],
                    display:      "inline-block",
                  }}
                />
                {sub.category}
              </div>
            </div>
          </div>

          {/* Amount */}
          <div style={{ textAlign: "right" }}>
            <div
              style={{
                fontSize:           "1.1rem",
                fontWeight:         800,
                fontVariantNumeric: "tabular-nums",
                color:              sub.active ? theme.text : theme.subText,
              }}
            >
              {fmt(sub.amount)}
            </div>
            <div style={{ fontSize: "0.68rem", color: theme.subText }}>/month</div>
          </div>
        </div>

        {/* Renewal row */}
        <div
          style={{
            display:         "flex",
            justifyContent:  "space-between",
            alignItems:      "center",
            padding:         "0.625rem 0.75rem",
            background:      theme.card2,
            borderRadius:    "0.625rem",
            marginBottom:    "0.875rem",
          }}
        >
          <div>
            <div style={{ fontSize: "0.65rem", color: theme.subText, marginBottom: 2, textTransform: "uppercase", letterSpacing: "0.04em" }}>Next Renewal</div>
            <div style={{ fontSize: "0.82rem", fontWeight: 600, color: renewalColor }}>
              {urgencyIcon}{daysLabel(days)}
            </div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: "0.65rem", color: theme.subText, marginBottom: 2, textTransform: "uppercase", letterSpacing: "0.04em" }}>Annual</div>
            <div style={{ fontSize: "0.82rem", fontWeight: 600, fontVariantNumeric: "tabular-nums", color: theme.text }}>
              {fmt(sub.amount * 12)}
            </div>
          </div>
        </div>

        {/* Actions */}
        <div style={{ display: "flex", gap: "0.5rem" }}>
          <button
            onClick={() => onToggle(sub.id)}
            style={{
              flex:         1,
              padding:      "0.5rem",
              borderRadius: "0.625rem",
              border:       `1px solid ${theme.border}`,
              background:   "transparent",
              color:        sub.active ? theme.success : theme.danger,
              fontSize:     "0.78rem",
              fontWeight:   600,
            }}
          >
            {sub.active ? "⏸ Pause" : "▶ Resume"}
          </button>

          <button
            onClick={() => onEdit(sub)}
            style={{
              flex:         1,
              padding:      "0.5rem",
              borderRadius: "0.625rem",
              border:       `1px solid ${theme.border}`,
              background:   "transparent",
              color:        theme.text,
              fontSize:     "0.78rem",
              fontWeight:   600,
            }}
          >
            ✏️ Edit
          </button>

          <button
            onClick={() => onDelete(sub.id)}
            style={{
              padding:      "0.5rem 0.75rem",
              borderRadius: "0.625rem",
              border:       "1px solid rgba(244,63,94,0.3)",
              background:   "rgba(244,63,94,0.08)",
              color:        theme.danger,
              fontSize:     "0.78rem",
              fontWeight:   600,
            }}
          >
            🗑
          </button>
        </div>
      </div>
    </div>
  );
}
