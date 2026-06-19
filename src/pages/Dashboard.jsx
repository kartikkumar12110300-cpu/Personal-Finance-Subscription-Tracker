import { useState, useCallback } from "react";

import { useTheme }         from "../context/ThemeContext";
import { useSubscriptions } from "../context/SubscriptionContext";
import { useSubscriptionStats }       from "../hooks/useSubscriptionStats";
import { useFilteredSubscriptions }   from "../hooks/useFilteredSubscriptions";

import { fmt }                from "../utils/formatters";
import { DEFAULT_BUDGET }     from "../data/constants";
import TREND_DATA             from "../data/trendData";

import Header           from "../components/layout/Header";
import StatCard         from "../components/ui/StatCard";
import RenewalAlert     from "../components/ui/RenewalAlert";
import SubscriptionCard from "../components/ui/SubscriptionCard";
import SubscriptionForm from "../components/ui/SubscriptionForm";
import DeleteConfirm    from "../components/ui/DeleteConfirm";
import SearchFilterBar  from "../components/ui/SearchFilterBar";
import EmptyState       from "../components/ui/EmptyState";
import BudgetRing       from "../components/charts/BudgetRing";
import DonutChart       from "../components/charts/DonutChart";
import TrendChart       from "../components/charts/TrendChart";

export default function Dashboard() {
  const { theme }                                   = useTheme();
  const { subscriptions, addSubscription,
          updateSubscription, deleteSubscription,
          toggleActive }                            = useSubscriptions();

  const stats = useSubscriptionStats(subscriptions, DEFAULT_BUDGET);

  // UI state
  const [showForm,       setShowForm]       = useState(false);
  const [editItem,       setEditItem]       = useState(null);
  const [deleteTarget,   setDeleteTarget]   = useState(null);
  const [search,         setSearch]         = useState("");
  const [filterCategory, setFilterCategory] = useState("All");
  const [filterStatus,   setFilterStatus]   = useState("All");

  const filtered = useFilteredSubscriptions(
    subscriptions, search, filterCategory, filterStatus
  );

  // Handlers
  const openAdd  = useCallback(() => { setEditItem(null); setShowForm(true); }, []);
  const openEdit = useCallback((sub) => { setEditItem(sub); setShowForm(true); }, []);
  const closeForm = useCallback(() => { setShowForm(false); setEditItem(null); }, []);

  const handleSave = useCallback((form) => {
    if (editItem?.id) updateSubscription(editItem.id, form);
    else addSubscription(form);
    closeForm();
  }, [editItem, addSubscription, updateSubscription, closeForm]);

  const confirmDelete = useCallback(() => {
    if (deleteTarget) deleteSubscription(deleteTarget.id);
    setDeleteTarget(null);
  }, [deleteTarget, deleteSubscription]);

  return (
    <div style={{ minHeight: "100vh", background: theme.bg, color: theme.text, transition: "background 0.3s, color 0.3s" }}>
      <Header onAdd={openAdd} />

      <main style={{ maxWidth: 1200, margin: "0 auto", padding: "1.5rem" }}>

        {/* ── Summary stat cards ────────────────────────────────────────── */}
        <div
          style={{
            display:             "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap:                 "1rem",
            marginBottom:        "1.5rem",
          }}
        >
          <StatCard
            label="Monthly Spend"
            value={fmt(stats.monthlyTotal)}
            subLabel={`${stats.active.length} active subscriptions`}
            icon="📅"
            gradient="linear-gradient(135deg, rgba(124,58,237,0.12), rgba(124,58,237,0.04))"
          />
          <StatCard
            label="Annual Spend"
            value={fmt(stats.annualTotal)}
            subLabel={`Avg ${fmt(stats.avgPerSub)} / sub`}
            icon="📊"
            gradient="linear-gradient(135deg, rgba(6,182,212,0.12), rgba(6,182,212,0.04))"
          />
          <StatCard
            label="Renewals This Week"
            value={stats.upcoming.length}
            subLabel={stats.upcoming.length ? stats.upcoming[0]?.name : "All clear!"}
            icon="🔔"
            gradient="linear-gradient(135deg, rgba(245,158,11,0.12), rgba(245,158,11,0.04))"
          />
          <StatCard
            label="Paused Subs"
            value={stats.paused}
            subLabel={`${subscriptions.length} total tracked`}
            icon="⏸️"
            gradient="linear-gradient(135deg, rgba(16,185,129,0.12), rgba(16,185,129,0.04))"
          />
        </div>

        {/* ── Analytics row ─────────────────────────────────────────────── */}
        <div
          style={{
            display:             "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap:                 "1rem",
            marginBottom:        "1.5rem",
          }}
        >
          <BudgetRing spent={stats.monthlyTotal} budget={DEFAULT_BUDGET} />
          <DonutChart data={stats.categoryBreakdown} />
          <TrendChart data={TREND_DATA} />
        </div>

        {/* ── Renewal alerts ────────────────────────────────────────────── */}
        <RenewalAlert upcoming={stats.upcoming} />

        {/* ── Search & filter bar ───────────────────────────────────────── */}
        <SearchFilterBar
          search={search}           onSearch={setSearch}
          filterCategory={filterCategory} onCategory={setFilterCategory}
          filterStatus={filterStatus}     onStatus={setFilterStatus}
        />

        {/* ── Subscription cards grid ───────────────────────────────────── */}
        {filtered.length === 0 ? (
          <EmptyState onAdd={openAdd} />
        ) : (
          <div
            style={{
              display:             "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap:                 "1rem",
            }}
          >
            {filtered.map((sub) => (
              <SubscriptionCard
                key={sub.id}
                sub={sub}
                onEdit={openEdit}
                onDelete={(id) => setDeleteTarget(subscriptions.find((s) => s.id === id))}
                onToggle={toggleActive}
              />
            ))}
          </div>
        )}
      </main>

      {/* ── Modals ──────────────────────────────────────────────────────── */}
      {showForm && (
        <SubscriptionForm
          initial={editItem}
          onSave={handleSave}
          onCancel={closeForm}
        />
      )}

      {deleteTarget && (
        <DeleteConfirm
          subscription={deleteTarget}
          onConfirm={confirmDelete}
          onCancel={() => setDeleteTarget(null)}
        />
      )}
    </div>
  );
}
