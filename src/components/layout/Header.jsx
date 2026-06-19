import { useTheme } from "../../context/ThemeContext";

export default function Header({ onAdd }) {
  const { dark, theme, toggleDark } = useTheme();

  return (
    <header
      style={{
        borderBottom:    `1px solid ${theme.border}`,
        padding:         "0.875rem 1.5rem",
        display:         "flex",
        alignItems:      "center",
        justifyContent:  "space-between",
        position:        "sticky",
        top:             0,
        background:      theme.bg,
        zIndex:          20,
        backdropFilter:  "blur(12px)",
      }}
    >
      {/* Brand */}
      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
        <div
          style={{
            width:        38,
            height:       38,
            borderRadius: "0.75rem",
            background:   "linear-gradient(135deg, #9FA1FF, #AEE2FF)",


            display:      "flex",
            alignItems:   "center",
            justifyContent:"center",
            fontSize:     "1.2rem",
            flexShrink:   0,
          }}
        >
          💳
        </div>
        <div>
          <div style={{ fontWeight: 800, fontSize: "1rem", letterSpacing: "-0.02em", color: theme.text }}>
            SubTrack
          </div>
          <div style={{ fontSize: "0.68rem", color: theme.subText, letterSpacing: "0.04em" }}>
            PERSONAL FINANCE
          </div>
        </div>
      </div>

      {/* Actions */}
      <div style={{ display: "flex", gap: "0.625rem", alignItems: "center" }}>
        <button
          onClick={toggleDark}
          title="Toggle theme"
          style={{
            width:        36,
            height:       36,
            borderRadius: "0.625rem",
            border:       `1px solid ${theme.border}`,
            background:   "transparent",
            color:        theme.text,
            fontSize:     "1rem",
            display:      "flex",
            alignItems:   "center",
            justifyContent:"center",
          }}
        >
          {dark ? "☀️" : "🌙"}
        </button>

        <button
          onClick={onAdd}
          style={{
            padding:      "0.5rem 1.125rem",
            borderRadius: "0.75rem",
border:       "none",
            background:   "linear-gradient(135deg, #9FA1FF, #B5BAFF)",

            color:        "#fff",
            fontWeight:   700,
            fontSize:     "0.875rem",
            display:      "flex",
            alignItems:   "center",
            gap:          "0.375rem",
            boxShadow:    "0 4px 14px rgba(159,161,255,0.35)",

          }}
        >
          ＋ Add
        </button>
      </div>
    </header>
  );
}
