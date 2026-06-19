import { useTheme } from "../../context/ThemeContext";

export default function StatCard({ label, value, subLabel, icon, gradient }) {
  const { theme } = useTheme();

  return (
    <div
      style={{
        background:   `${gradient}, ${theme.card}`,
        border:       `1px solid ${theme.border}`,
        borderRadius: "1rem",
        padding:      "1.25rem",
      }}
    >
      <div
        style={{
          display:        "flex",
          justifyContent: "space-between",
          alignItems:     "flex-start",
          marginBottom:   "0.75rem",
        }}
      >
        <span
          style={{
            fontSize:      "0.72rem",
            fontWeight:    600,
            color:         theme.subText,
            textTransform: "uppercase",
            letterSpacing: "0.05em",
          }}
        >
          {label}
        </span>
        <span style={{ fontSize: "1.25rem" }}>{icon}</span>
      </div>

      <div
        style={{
          fontSize:           "1.75rem",
          fontWeight:         800,
          letterSpacing:      "-0.03em",
          fontVariantNumeric: "tabular-nums",
          lineHeight:         1,
          color:              theme.text,
        }}
      >
        {value}
      </div>

      <div style={{ fontSize: "0.78rem", color: theme.subText, marginTop: "0.5rem" }}>
        {subLabel}
      </div>
    </div>
  );
}
