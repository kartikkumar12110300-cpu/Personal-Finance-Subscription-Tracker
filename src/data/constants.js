export const CATEGORIES = [
  "Streaming",
  "Music",
  "Gaming",
  "Fitness",
  "Productivity",
  "News",
  "Shopping",
  "Other",
];

export const CATEGORY_COLORS = {
  Streaming:    "#9FA1FF",
  Music:        "#B5BAFF",
  Gaming:       "#AEE2FF",
  Fitness:      "#D9F9DF",
  Productivity: "#B5BAFF",
  News:         "#9FA1FF",
  Shopping:     "#AEE2FF",
  Other:        "#D9F9DF",
};


export const CATEGORY_ICONS = {
  Streaming:    "🎬",
  Music:        "🎵",
  Gaming:       "🎮",
  Fitness:      "💪",
  Productivity: "⚡",
  News:         "📰",
  Shopping:     "🛍️",
  Other:        "📦",
};

export const MONTHS = [
  "Jan","Feb","Mar","Apr","May",
  "Jun","Jul","Aug","Sep","Oct","Nov","Dec",
];

export const DEFAULT_BUDGET = 8000;

export const SEED_SUBSCRIPTIONS = [
  { id: 1,  name: "Netflix",        category: "Streaming",    amount: 649,  renewalDay: 5,  active: true,  color: "#E50914" },
  { id: 2,  name: "Spotify",        category: "Music",        amount: 119,  renewalDay: 12, active: true,  color: "#1DB954" },
  { id: 3,  name: "Gym Membership", category: "Fitness",      amount: 1500, renewalDay: 1,  active: true,  color: "#10B981" },
  { id: 4,  name: "Adobe CC",       category: "Productivity", amount: 1675, renewalDay: 20, active: true,  color: "#FF0000" },
  { id: 5,  name: "Amazon Prime",   category: "Shopping",     amount: 299,  renewalDay: 8,  active: false, color: "#FF9900" },
  { id: 6,  name: "YouTube Premium",category: "Streaming",    amount: 189,  renewalDay: 15, active: true,  color: "#FF0000" },
];

export const EMPTY_FORM = {
  name:       "",
  category:   "Streaming",
  amount:     "",
  renewalDay: 1,
  active:     true,
  color:      "#9FA1FF",
};

