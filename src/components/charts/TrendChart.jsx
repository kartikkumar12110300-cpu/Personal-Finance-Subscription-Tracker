import { useTheme } from "../../context/ThemeContext";

function Sparkline({ data, color, width = 80, height = 28 }) {
  const vals  = data.map((d) => d.amount);
  const min   = Math.min(...vals);
  const max   = Math.max(...vals);
  const range = max - min || 1;

  const pts = vals
    .map((v, i) => {
      const x = (i / (vals.length - 1)) * width;
      const y = height - ((v - min) / range) * (height - 4) - 2;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <svg width={width} height={height} style={{ overflow: "visible" }}>
      <polyline
        points={pts}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <polyline
        points={`0,${height} ${pts} ${width},${height}`}
        fill={color}
        opacity="0.12"
        strokeWidth="0"
      />
    </svg>
  );
}

function BarChart({ data, dark }) {
  const max   = Math.max(...data.map((d) => d.amount));
  const nowIdx = new Date().getMonth();

  return (
    <div
      style={{
        display:    "flex",
        alignItems: "flex-end",
        gap:        "0.375rem",
        height:     "110px",
        padding:    "0 0.25rem",
      }}
    >
      {data.map((d, i) => {
        const pct   = (d.amount / max) * 100;
        const isNow = i === nowIdx;
        return (
          <div
            key={d.month}
            style={{
              flex:          1,
              display:       "flex",
              flexDirection: "column",
              alignItems:    "center",
              gap:           "0.25rem",
              height:        "100%",
            }}
          >
            <div style={{ flex: 1, width: "100%", display: "flex", alignItems: "flex-end" }}>
              <div
                title={`${d.month}: ₹${d.amount}`}
                style={{
                  width:        "100%",
                  height:       `${pct}%`,
                  borderRadius: "4px 4px 0 0",
                  background:   isNow
                    ? "linear-gradient(180deg, #9FA1FF, #AEE2FF)"
                    : dark ? "#1E293B" : "#E2E8F0",
                  boxShadow:    isNow ? "0 0 12px rgba(159,161,255,0.35)" : "none",
                  transition:   "height 0.4s ease",
                  border:       isNow ? "none" : `1px solid ${dark ? "#334155" : "#CBD5E1"}`,
                }}
              />
            </div>
            <span
              style={{
                fontSize:   "0.58rem",
                color:      isNow ? "#A78BFA" : dark ? "#64748B" : "#94A3B8",
                fontWeight: isNow ? 700 : 400,
              }}
            >
              {d.month}
            </span>
          </div>
        );
      })}
    </div>
  );
}

export default function TrendChart({ data }) {
  const { dark, theme } = useTheme();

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
          display:        "flex",
          justifyContent: "space-between",
          alignItems:     "center",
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
          Spending Trend
        </span>
        <Sparkline data={data} color="#9FA1FF" />
      </div>
      <BarChart data={data} dark={dark} />
    </div>
  );
}
