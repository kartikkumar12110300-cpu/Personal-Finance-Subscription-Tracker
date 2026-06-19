import { useTheme } from "../../context/ThemeContext";
import { CATEGORIES } from "../../data/constants";
import Chip from "./Chip";

const STATUS_OPTIONS = ["All", "Active", "Paused"];

export default function SearchFilterBar({
  search,
  onSearch,
  filterCategory,
  onCategory,
  filterStatus,
  onStatus,
}) {
  const { theme } = useTheme();

  return (
    <div
      style={{
        display:     "flex",
        gap:         "0.75rem",
        marginBottom:"1.25rem",
        flexWrap:    "wrap",
        alignItems:  "center",
      }}
    >
      {/* Search input */}
      <div style={{ position: "relative", flex: "1 1 220px" }}>
        <span
          style={{
            position:  "absolute",
            left:      "0.875rem",
            top:       "50%",
            transform: "translateY(-50%)",
            color:     theme.subText,
            fontSize:  "0.9rem",
            pointerEvents: "none",
          }}
        >
          🔍
        </span>
        <input
          type="text"
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="Search subscriptions…"
          style={{
            width:        "100%",
            background:   theme.inputBg,
            border:       `1px solid ${theme.border}`,
            borderRadius: "0.75rem",
            padding:      "0.625rem 0.875rem 0.625rem 2.375rem",
            color:        theme.text,
            fontSize:     "0.9rem",
            outline:      "none",
            boxSizing:    "border-box",
          }}
        />
      </div>

      {/* Status filter */}
      <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
        {STATUS_OPTIONS.map((v) => (
          <Chip key={v} label={v} active={filterStatus === v} onClick={() => onStatus(v)} />
        ))}
      </div>

      {/* Category filter */}
      <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
        <Chip label="All Cats" active={filterCategory === "All"} onClick={() => onCategory("All")} />
        {CATEGORIES.map((c) => (
          <Chip key={c} label={c} active={filterCategory === c} onClick={() => onCategory(c)} />
        ))}
      </div>
    </div>
  );
}
