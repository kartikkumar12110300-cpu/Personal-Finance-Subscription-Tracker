import { useTheme } from "../../context/ThemeContext";

export default function Chip({ label, active, onClick }) {
  const { theme } = useTheme();

  return (
    <button
      onClick={onClick}
      style={{
        padding:      "0.375rem 0.875rem",
        borderRadius: "999px",
        border:       `1px solid ${active ? "#7C3AED" : theme.border}`,
        background:   active ? "rgba(124,58,237,0.15)" : "transparent",
        color:        active ? "#A78BFA" : theme.subText,
        fontSize:     "0.8rem",
        fontWeight:   active ? 700 : 500,
        whiteSpace:   "nowrap",
        transition:   "all 0.15s",
      }}
    >
      {label}
    </button>
  );
}
