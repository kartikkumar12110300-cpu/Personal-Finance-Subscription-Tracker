import { useTheme } from "../../context/ThemeContext";

export default function Toggle({ on, onToggle }) {
  const { theme } = useTheme();

  return (
    <button
      onClick={onToggle}
      title={on ? "Active" : "Paused"}
      style={{
        width:        "3rem",
        height:       "1.75rem",
        borderRadius: "999px",
        border:       "none",
        background:   on ? "#7C3AED" : theme.border,
        position:     "relative",
        transition:   "background 0.2s",
        flexShrink:   0,
      }}
    >
      <span
        style={{
          position:     "absolute",
          top:          3,
          left:         on ? "calc(100% - 1.375rem)" : 3,
          width:        "1.25rem",
          height:       "1.25rem",
          borderRadius: "50%",
          background:   "#fff",
          transition:   "left 0.2s",
          display:      "block",
          boxShadow:    "0 1px 3px rgba(0,0,0,0.3)",
        }}
      />
    </button>
  );
}
