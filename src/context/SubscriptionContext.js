import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { SEED_SUBSCRIPTIONS } from "../data/constants";

const SubscriptionContext = createContext(null);

const STORAGE_KEY = "subtrack_v1_subs";

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : SEED_SUBSCRIPTIONS;
  } catch {
    return SEED_SUBSCRIPTIONS;
  }
}

export function SubscriptionProvider({ children }) {
  const [subscriptions, setSubscriptions] = useState(loadFromStorage);

  // Persist on every change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(subscriptions));
  }, [subscriptions]);

  const addSubscription = useCallback((form) => {
    setSubscriptions((prev) => [
      ...prev,
      { ...form, id: Date.now(), amount: Number(form.amount) },
    ]);
  }, []);

  const updateSubscription = useCallback((id, form) => {
    setSubscriptions((prev) =>
      prev.map((s) =>
        s.id === id ? { ...s, ...form, amount: Number(form.amount) } : s
      )
    );
  }, []);

  const deleteSubscription = useCallback((id) => {
    setSubscriptions((prev) => prev.filter((s) => s.id !== id));
  }, []);

  const toggleActive = useCallback((id) => {
    setSubscriptions((prev) =>
      prev.map((s) => (s.id === id ? { ...s, active: !s.active } : s))
    );
  }, []);

  return (
    <SubscriptionContext.Provider
      value={{
        subscriptions,
        addSubscription,
        updateSubscription,
        deleteSubscription,
        toggleActive,
      }}
    >
      {children}
    </SubscriptionContext.Provider>
  );
}

export function useSubscriptions() {
  const ctx = useContext(SubscriptionContext);
  if (!ctx) throw new Error("useSubscriptions must be used inside SubscriptionProvider");
  return ctx;
}
