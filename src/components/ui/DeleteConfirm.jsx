import { useTheme } from "../../context/ThemeContext";

export default function DeleteConfirm({ subscription, onConfirm, onCancel }) {
  const { theme } = useTheme();

  return (
    <div
      style={{
        position:       "fixed",
        inset:          0,
        background:     "rgba(0,0,0,0.65)",
        backdropFilter: "blur(4px)",
        zIndex:         50,
        display:        "flex",
        alignItems:     "center",
        justifyContent: "center",
        padding:        "1rem",
      }}
    >
      <div
        style={{
          background:   theme.card,
          border:       `1px solid ${theme.border}`,
          borderRadius: "1.25rem",
          padding:      "2rem",
          maxWidth:     360,
          width:        "90%",
          textAlign:    "center",
          boxShadow:    "0 25px 50px rgba(0,0,0,0.4)",
        }}
      >
        <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>🗑️</div>
        <div
          style={{
            fontWeight:   700,
            fontSize:     "1.1rem",
            marginBottom: "0.5rem",
            color:        theme.text,
          }}
        >
          Delete subscription?
        </div>
        <div
          style={{
            color:        theme.subText,
            fontSize:     "0.875rem",
            marginBottom: "1.5rem",
          }}
        >
          <strong style={{ color: theme.text }}>{subscription?.name}</strong> will be
          permanently removed.
        </div>
        <div style={{ display: "flex", gap: "0.75rem" }}>
          <button
            onClick={onCancel}
            style={{
              flex:         1,
              padding:      "0.75rem",
              borderRadius: "0.75rem",
              border:       `1px solid ${theme.border}`,
              background:   "transparent",
              color:        theme.text,
              fontWeight:   600,
            }}
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            style={{
              flex:         1,
              padding:      "0.75rem",
              borderRadius: "0.75rem",
              border:       "none",
              background:   "linear-gradient(135deg, #F43F5E, #DC2626)",
              color:        "#fff",
              fontWeight:   700,
            }}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
