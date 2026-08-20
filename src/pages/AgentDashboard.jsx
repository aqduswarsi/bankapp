import { useState, useEffect } from "react";
import AgentSidebar from "../components/agent/AgentSidebar";
import AgentTopBar from "../components/agent/AgentTopBar";
import AgentDashboardPage from "./agent/AgentDashboardPage";
import AgentAccountList from "./agent/AgentAccountList";
import AgentRenewalList from "./agent/AgentRenewalList";

export default function AgentDashboard({ agent, onLogout }) {
  const [active, setActive] = useState("dashboard");
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Listen for internal navigation events (from dashboard quick links)
  useEffect(() => {
    const handleNavigate = (e) => {
      const tab = e.detail;
      if (tab) {
        setActive(tab);
        setMobileOpen(false);
      }
    };
    window.addEventListener("agent-navigate", handleNavigate);
    return () => window.removeEventListener("agent-navigate", handleNavigate);
  }, []);

  const renderPage = () => {
    switch (active) {
      case "dashboard":
        return <AgentDashboardPage agent={agent} />;
      case "account-list":
        return <AgentAccountList agent={agent} />;
      case "renewal-list":
        return <AgentRenewalList agent={agent} />;
      default:
        return <AgentDashboardPage agent={agent} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#04080f] text-white">
      {/* Background glows */}
      <div className="fixed -top-20 left-48 w-[450px] h-[450px] rounded-full bg-emerald-700/6 blur-[130px] pointer-events-none z-0" />
      <div className="fixed bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-blue-500/4 blur-[120px] pointer-events-none z-0" />

      <AgentSidebar
        active={active}
        setActive={setActive}
        agent={agent}
        onLogout={onLogout}
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      <AgentTopBar
        active={active}
        agent={agent}
        collapsed={collapsed}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      <main
        className={`transition-all duration-300 pt-[70px] min-h-screen relative z-10
        ${collapsed ? "md:ml-[72px]" : "md:ml-[260px]"} ml-0`}>
        <div className="p-4 sm:p-6 md:p-8">{renderPage()}</div>
      </main>
    </div>
  );
}
