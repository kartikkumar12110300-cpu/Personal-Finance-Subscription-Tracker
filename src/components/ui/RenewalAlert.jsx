import { fmt, daysLabel } from "../../utils/formatters";

export default function RenewalAlert({ upcoming }) {
  if (!upcoming.length) return null;

  return (
    <div
      style={{
        background:   "linear-gradient(135deg, rgba(245,158,11,0.12), rgba(245,158,11,0.04))",
        border:       "1px solid rgba(245,158,11,0.25)",
        borderRadius: "1rem",
        padding:      "1rem 1.25rem",
        marginBottom: "1.5rem",
      }}
    >
      <div
        style={{
          display:    "flex",
          gap:        "0.75rem",
          alignItems: "center",
          flexWrap:   "wrap",
        }}
      >
        <span
          style={{
            fontSize:  "0.78rem",
            fontWeight:700,
            color:     "#F59E0B",
            flexShrink:0,
          }}
        >
          🔔 UPCOMING RENEWALS
        </span>

        {upcoming.map((s) => (
          <span
            key={s.id}
            style={{
              padding:      "0.25rem 0.75rem",
              borderRadius: "999px",
              background:   "rgba(245,158,11,0.15)",
              border:       "1px solid rgba(245,158,11,0.3)",
              fontSize:     "0.78rem",
              color:        "#FCD34D",
              fontWeight:   600,
            }}
          >
            {s.name} — {daysLabel(s.days)} · {fmt(s.amount)}
          </span>
        ))}
      </div>
    </div>
  );
}
