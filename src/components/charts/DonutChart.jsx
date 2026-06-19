import { useTheme } from "../../context/ThemeContext";
import { fmt } from "../../utils/formatters";

function DonutSVG({ data, size = 140 }) {
  const R           = 52;
  const cx          = 70;
  const cy          = 70;
  const strokeWidth = 14;
  const circumference = 2 * Math.PI * R;
  const total = data.reduce((s, d) => s + d.value, 0);

  let offset = 0;
  const segments = data.map((d) => {
    const dash = (d.value / total) * circumference;
    const seg  = { ...d, dash, offset, gap: circumference - dash };
    offset    += dash;
    return seg;
  });

  return (
    <svg width={size} height={size} viewBox="0 0 140 140" style={{ flexShrink: 0 }}>
      <circle cx={cx} cy={cy} r={R} fill="none" stroke="#1E293B" strokeWidth={strokeWidth} />
      {segments.map((s, i) => (
        <circle
          key={i}
          cx={cx} cy={cy} r={R}
          fill="none"
          stroke={s.color}
          strokeWidth={strokeWidth}
          strokeDasharray={`${s.dash} ${s.gap}`}
          strokeDashoffset={-s.offset + circumference * 0.25}
          style={{ transform: "rotate(-90deg)", transformOrigin: "50% 50%", transition: "all 0.4s" }}
        />
      ))}
    </svg>
  );
}

export default function DonutChart({ data }) {
  const { theme } = useTheme();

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
        By Category
      </div>

      <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
        <DonutSVG data={data} />

        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "0.5rem", overflow: "hidden" }}>
          {data.slice(0, 5).map((d) => (
            <div key={d.name} style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <span
                style={{
                  width:        8,
                  height:       8,
                  borderRadius: "50%",
                  background:   d.color,
                  flexShrink:   0,
                }}
              />
              <span
                style={{
                  fontSize:     "0.75rem",
                  color:        theme.subText,
                  flex:         1,
                  overflow:     "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace:   "nowrap",
                }}
              >
                {d.name}
              </span>
              <span
                style={{
                  fontSize:           "0.75rem",
                  fontWeight:         600,
                  fontVariantNumeric: "tabular-nums",
                  color:              theme.text,
                }}
              >
                {fmt(d.value)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
