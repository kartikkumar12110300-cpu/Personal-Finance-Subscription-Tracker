import { useTheme } from "../../context/ThemeContext";

export default function EmptyState({ onAdd }) {
  const { theme } = useTheme();

  return (
    <div
      style={{
        textAlign: "center",
        padding:   "4rem 2rem",
        color:     theme.subText,
      }}
    >
      <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>🔍</div>
      <div
        style={{
          fontSize:     "1.1rem",
          fontWeight:   600,
          marginBottom: "0.5rem",
          color:        theme.text,
        }}
      >
        No subscriptions found
      </div>
      <div style={{ fontSize: "0.875rem", marginBottom: "1.5rem" }}>
        Try adjusting your search or filters, or add a new subscription.
      </div>
      {onAdd && (
        <button
          onClick={onAdd}
          style={{
            padding:      "0.625rem 1.5rem",
            borderRadius: "0.75rem",
            border:       "none",
            background:   "linear-gradient(135deg, #7C3AED, #6D28D9)",
            color:        "#fff",
            fontWeight:   700,
            fontSize:     "0.875rem",
          }}
        >
          ＋ Add Subscription
        </button>
      )}
    </div>
  );
}
