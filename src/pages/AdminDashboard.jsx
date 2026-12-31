import './admin/workspace.css';
import CashDeductions from "./admin/CashDeductions";
import PaymentRequests from "../components/admin/PaymentRequests";
import { useState, useEffect } from "react";
import AdminSidebar from "../components/admin/AdminSidebar";
import AdminTopBar from "../components/admin/AdminTopBar";
import DashboardPage from "./admin/DashboardPage";
import ConsumersPage from "./admin/ConsumersPage";
import AddConsumerPage from "./admin/AddConsumerPage";
import SavingsAccountPage from "./admin/SavingsAccountPage";
import ViewAccountsPage from "./admin/ViewAccountsPage";
import AgentList from "./admin/AgentList";  
import RenewalSavings from "./admin/RenewalSavings";
import RenewalSavingList from "./admin/RenewalSavingList";
import TransactionList from "./admin/TransactionList";
import UpiTransactionList from "./admin/UpiTransactionList";
import ConsumerTransactions from "./admin/ConsumerTransactions";
import AccountStatement from './admin/AccountStatement';


export default function AdminDashboard({ admin, onLogout }) {
  const [active, setActive] = useState(() => {
    const saved = localStorage.getItem("glbpay_admin_active_tab");
    if (saved === "payment-requests") return "upi-notifications";
    return saved || "dashboard";
  });

  const [collapsed, setCollapsed] = useState(() => {
    const saved = localStorage.getItem("glbpay_admin_collapsed");
    return saved === "true" ? true : false;
  });

  const [counts, setCounts] = useState({ upi: 0, bank: 0 });
  const paymentPage = active === "upi-notifications" ? "upi"
    : active === "bank-notifications" ? "bank" : null;
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem("glbpay_admin_active_tab", active);
  }, [active]);

  useEffect(() => {
    localStorage.setItem("glbpay_admin_collapsed", String(collapsed));
  }, [collapsed]);

  useEffect(() => {
    const handleNavigate = (e) => {
      const tab = e.detail;
      if (tab) {
        setActive(tab);
        setMobileOpen(false);
      }
    };

    window.addEventListener("navigate", handleNavigate);
    return () => window.removeEventListener("navigate", handleNavigate);
  }, []);

  const renderPage = () => {
    switch (active) {
      case "cash-deductions":
        return <CashDeductions token={admin?.token} />;
      case "dashboard":
        return <DashboardPage />;
      case "add-consumer":
        return <AddConsumerPage />;
      case "consumers":
        return <ConsumersPage />;
      case "savings-account":
        return <SavingsAccountPage />;
      case "view-accounts":
        return <ViewAccountsPage />;
      case "agents":
        return <AgentList />;
      case "renewal-savings":
        return <RenewalSavings />;
      case "renewal-saving-list":
        return <RenewalSavingList />;
      case "transactions":
        return <TransactionList />;
      case "upi-transactions": // ✅ SIDEBAR SE MATCH KARTA HAI
        return <UpiTransactionList />;
      // Switch mein
      case "consumer-transactions":
        return <ConsumerTransactions />;
        case "account-statement":
  return <AccountStatement />;
      default:
        return <DashboardPage />;
    }
  };

  return (
    <div className="fin-admin fin-workspace min-h-screen bg-[#04080f] text-white">
      <div className="fixed -top-20 left-48 w-[450px] h-[450px] rounded-full bg-[#0078AF]/15 blur-[130px] pointer-events-none z-0" />
      <div className="fixed bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-emerald-500/5 blur-[120px] pointer-events-none z-0" />

      <AdminSidebar
        counts={counts}
        active={active}
        setActive={setActive}
        admin={admin}
        onLogout={onLogout}
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      <AdminTopBar
        active={active}
        admin={admin}
        collapsed={collapsed}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      <main
        className={`transition-all duration-300 pt-[70px] min-h-screen relative z-10
        ${collapsed ? "md:ml-[72px]" : "md:ml-[260px]"} ml-0`}
      >
        <div className="p-4 sm:p-6 md:p-8">
          <PaymentRequests token={admin?.token} page={paymentPage} onCounts={setCounts} navigate={setActive} />
          {!paymentPage && renderPage()}
        </div>
      </main>
    </div>
  );
}
