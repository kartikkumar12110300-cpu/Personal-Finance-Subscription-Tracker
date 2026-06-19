import { useState } from "react";
import { useTheme } from "../../context/ThemeContext";
import { CATEGORIES, EMPTY_FORM } from "../../data/constants";
import Toggle from "./Toggle";

export default function SubscriptionForm({ initial, onSave, onCancel }) {
  const { theme } = useTheme();
  const [form, setForm] = useState(initial || EMPTY_FORM);

  const set = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const handleSave = () => {
    if (!form.name.trim() || !form.amount) return;
    onSave(form);
  };

  const labelStyle = {
    fontSize:      "0.75rem",
    fontWeight:    600,
    color:         theme.subText,
    textTransform: "uppercase",
    letterSpacing: "0.05em",
    display:       "block",
    marginBottom:  "0.375rem",
  };

  const inputStyle = {
    width:        "100%",
    background:   theme.inputBg,
    border:       `1px solid ${theme.border}`,
    borderRadius: "0.625rem",
    padding:      "0.625rem 0.875rem",
    color:        theme.text,
    fontSize:     "0.9rem",
    outline:      "none",
    boxSizing:    "border-box",
  };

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
          width:        "100%",
          maxWidth:     "480px",
          boxShadow:    "0 25px 50px rgba(0,0,0,0.4)",
          maxHeight:    "90vh",
          overflowY:    "auto",
        }}
      >
        <h2
          style={{
            margin:       "0 0 1.5rem",
            color:        theme.text,
            fontSize:     "1.2rem",
            fontWeight:   800,
            letterSpacing:"-0.02em",
          }}
        >
          {initial?.id ? "Edit Subscription" : "Add Subscription"}
        </h2>

        <div style={{ display: "grid", gap: "1rem" }}>
          {/* Name */}
          <label>
            <span style={labelStyle}>Subscription Name</span>
            <input
              type="text"
              value={form.name}
              onChange={(e) => set("name", e.target.value)}
              placeholder="e.g. Netflix, Spotify…"
              style={inputStyle}
            />
          </label>

          {/* Amount */}
          <label>
            <span style={labelStyle}>Monthly Amount (₹)</span>
            <input
              type="number"
              value={form.amount}
              onChange={(e) => set("amount", e.target.value)}
              placeholder="0"
              min={0}
              style={inputStyle}
            />
          </label>

          {/* Category */}
          <label>
            <span style={labelStyle}>Category</span>
            <select
              value={form.category}
              onChange={(e) => set("category", e.target.value)}
              style={inputStyle}
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </label>

          {/* Renewal Day */}
          <label>
            <span style={labelStyle}>Renewal Day of Month (1 – 28)</span>
            <input
              type="number"
              value={form.renewalDay}
              onChange={(e) =>
                set("renewalDay", Math.min(28, Math.max(1, +e.target.value)))
              }
              min={1}
              max={28}
              style={inputStyle}
            />
          </label>

          {/* Color + Active row */}
          <div style={{ display: "flex", gap: "1.25rem", alignItems: "flex-end" }}>
            <label style={{ flex: 1 }}>
              <span style={labelStyle}>Accent Color</span>
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                <input
                  type="color"
                  value={form.color}
                  onChange={(e) => set("color", e.target.value)}
                  style={{
                    width:        "2.5rem",
                    height:       "2.5rem",
                    border:       "none",
                    background:   "transparent",
                    cursor:       "pointer",
                    borderRadius: "0.5rem",
                  }}
                />
                <span
                  style={{
                    fontSize:    "0.85rem",
                    color:       theme.subText,
                    fontFamily:  "monospace",
                  }}
                >
                  {form.color}
                </span>
              </div>
            </label>

            <div>
              <span style={{ ...labelStyle, display: "block", marginBottom: "0.5rem" }}>Active</span>
              <Toggle on={form.active} onToggle={() => set("active", !form.active)} />
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div style={{ display: "flex", gap: "0.75rem", marginTop: "1.75rem" }}>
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
              fontSize:     "0.9rem",
            }}
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            style={{
              flex:         2,
              padding:      "0.75rem",
              borderRadius: "0.75rem",
              border:       "none",
              background:   "linear-gradient(135deg, #7C3AED, #6D28D9)",
              color:        "#fff",
              fontWeight:   700,
              fontSize:     "0.9rem",
              boxShadow:    "0 4px 14px rgba(124,58,237,0.35)",
            }}
          >
            {initial?.id ? "Save Changes" : "Add Subscription"}
          </button>
        </div>
      </div>
    </div>
  );
}
