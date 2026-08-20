import { useState, useEffect } from "react";
import ConsumerSidebar from "../components/consumer/ConsumerSidebar";
import ConsumerTopBar from "../components/consumer/ConsumerTopBar";
import ConsumerDashboardPage from "./consumer/ConsumerDashboardPage";
import ConsumerAccountsPage from "./consumer/ConsumerAccountsPage";
import ConsumerTransactionsPage from "./consumer/ConsumerTransactionsPage";
import ConsumerProfilePage from "./consumer/ConsumerProfilePage";

export default function ConsumerDashboard({ consumer, onLogout }) {
  const [active, setActive] = useState("dashboard");
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Listen for internal navigation events
  useEffect(() => {
    const handleNavigate = (e) => {
      const tab = e.detail;
      if (tab) {
        setActive(tab);
        setMobileOpen(false);
      }
    };
    window.addEventListener("consumer-navigate", handleNavigate);
    return () => window.removeEventListener("consumer-navigate", handleNavigate);
  }, []);

  const renderPage = () => {
    switch (active) {
      case "dashboard":
        return <ConsumerDashboardPage consumer={consumer} />;
      case "accounts":
        return <ConsumerAccountsPage consumer={consumer} />;
      case "transactions":
        return <ConsumerTransactionsPage consumer={consumer} />;
      case "profile":
        return <ConsumerProfilePage consumer={consumer} />;
      default:
        return <ConsumerDashboardPage consumer={consumer} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#04080f] text-white">
      {/* Background glows */}
      <div className="fixed -top-20 left-48 w-[450px] h-[450px] rounded-full bg-[#E63946]/8 blur-[130px] pointer-events-none z-0" />
      <div className="fixed bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-[#C1121F]/5 blur-[120px] pointer-events-none z-0" />

      <ConsumerSidebar
        active={active}
        setActive={setActive}
        consumer={consumer}
        onLogout={onLogout}
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      <ConsumerTopBar
        active={active}
        consumer={consumer}
        collapsed={collapsed}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      <main
        className={`transition-all duration-300 pt-[70px] min-h-screen relative z-10
        ${collapsed ? "md:ml-[72px]" : "md:ml-[260px]"} ml-0`}
      >
        <div className="p-4 sm:p-6 md:p-8">{renderPage()}</div>
      </main>
    </div>
  );
}
