import { ThemeProvider } from "./context/ThemeContext";
import { SubscriptionProvider } from "./context/SubscriptionContext";
import Dashboard from "./pages/Dashboard";

export default function App() {
  return (
    <ThemeProvider>
      <SubscriptionProvider>
        <Dashboard />
      </SubscriptionProvider>
    </ThemeProvider>
  );
}
