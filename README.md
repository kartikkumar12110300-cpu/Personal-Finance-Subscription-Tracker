# SubTrack — Personal Finance Subscription Tracker

A modern React dashboard to track, manage, and visualize your monthly subscriptions.

## Features

- **CRUD** — Add, edit, delete, and pause/resume subscriptions
- **Dashboard analytics** — Budget ring, category donut, 12-month trend bars
- **Renewal alerts** — Banner highlights subscriptions renewing within 7 days
- **Search & filter** — Live search + filter by category and status
- **Dark / Light mode** — Toggle via header button
- **Persistent storage** — All data saved to `localStorage`

## Getting Started

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── App.jsx                        # Root – mounts providers + Dashboard
├── index.js                       # React DOM entry point
├── index.css                      # Global reset & scrollbar styles
│
├── context/
│   ├── ThemeContext.js             # Dark/light mode state + theme tokens
│   └── SubscriptionContext.js     # CRUD state + localStorage persistence
│
├── data/
│   ├── constants.js               # Categories, colors, icons, seed data
│   └── trendData.js               # Mock 12-month spending trend
│
├── hooks/
│   ├── useSubscriptionStats.js    # Derived stats (totals, upcoming, breakdown)
│   └── useFilteredSubscriptions.js# Filtered/searched subscription list
│
├── utils/
│   ├── formatters.js              # Currency formatting, date helpers
│   └── theme.js                   # Theme token factory (dark ↔ light)
│
├── pages/
│   └── Dashboard.jsx              # Main page – layout + state orchestration
│
└── components/
    ├── layout/
    │   └── Header.jsx             # Sticky top bar with brand + actions
    │
    ├── charts/
    │   ├── BudgetRing.jsx         # Animated SVG ring showing budget usage
    │   ├── DonutChart.jsx         # Category breakdown donut
    │   └── TrendChart.jsx         # 12-month bar chart + sparkline
    │
    └── ui/
        ├── StatCard.jsx           # Summary metric card
        ├── SubscriptionCard.jsx   # Individual subscription card
        ├── SubscriptionForm.jsx   # Add/Edit modal form
        ├── DeleteConfirm.jsx      # Delete confirmation modal
        ├── RenewalAlert.jsx       # Upcoming renewals banner
        ├── SearchFilterBar.jsx    # Search input + filter chips
        ├── EmptyState.jsx         # Empty results placeholder
        ├── Chip.jsx               # Filter pill button
        └── Toggle.jsx             # Active/paused toggle switch
```

## Tech Stack

- **React 18** (hooks only — no class components)
- **Context API** for global state (no Redux)
- **localStorage** for persistence
- **Custom SVG charts** — no chart library dependency
- **CSS-in-JS** (inline styles) — no CSS modules or Tailwind needed
