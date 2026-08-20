import { useState, useEffect } from "react";
import { Routes, Route, useNavigate, useLocation } from "react-router-dom";
import "./index.css";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import AgentLoginPage from "./pages/AgentLoginPage";
import AgentDashboard from "./pages/AgentDashboard";
import ConsumerLoginPage from "./pages/ConsumerLoginPage";
import ConsumerDashboard from "./pages/ConsumerDashboard";
import NetBanking from "./pages/NetBanking";
import OpenAccountForm from "./pages/OpenAccountForm";
import AdminDashboard from "./pages/AdminDashboard";

export default function App() {
  const navigate = useNavigate();
  const location = useLocation();

  const [user, setUser] = useState(null);
  const [admin, setAdmin] = useState(null);
  const [agent, setAgent] = useState(null);
  const [consumer, setConsumer] = useState(null);
  const [authChecked, setAuthChecked] = useState(false);
  const [activeTab, setActiveTab] = useState(() => {
    const saved = localStorage.getItem("glbpay_admin_active_tab");
    return saved || "dashboard";
  });

  // ✅ Active tab change par save
  useEffect(() => {
    localStorage.setItem("glbpay_admin_active_tab", activeTab);
  }, [activeTab]);

  useEffect(() => {
    const path = location.pathname;

    // ✅ Admin session restore
    if (path.startsWith("/admin")) {
      const token = localStorage.getItem("glbpay_admin_token");
      const savedUsername = localStorage.getItem("glbpay_admin_user");

      if (token && savedUsername) {
        setAdmin({
          username: savedUsername,
          role: "Super Admin",
          token,
        });
        const savedTab = localStorage.getItem("glbpay_admin_active_tab");
        setActiveTab(savedTab || "dashboard");
        if (path === "/admin" || path === "/admin/") {
          navigate("/admin/dashboard", { replace: true });
        }
      } else {
        if (path === "/admin/dashboard") {
          navigate("/admin", { replace: true });
        }
      }
    }

    // ✅ Agent session restore
    if (path.startsWith("/agent")) {
      const token = localStorage.getItem("glbpay_agent_token");
      const phone = localStorage.getItem("glbpay_agent_phone");
      const name = localStorage.getItem("glbpay_agent_name");

      if (token && phone) {
        setAgent({ name: name || "Agent", phone, token, role: "Agent" });
      } else {
        navigate("/agent-login", { replace: true });
      }
    }

    // ✅ Consumer session restore
    if (path.startsWith("/consumer")) {
      const token = localStorage.getItem("glbpay_consumer_token");
      const phone =
        localStorage.getItem("glbpay_consumer_phone") ||
        localStorage.getItem("glbpay_consumer_id");
      const savedData = JSON.parse(
        localStorage.getItem("glbpay_consumer_data") || "{}",
      );

      if (token && (phone || savedData)) {
        setConsumer({
          name: savedData.name || savedData.consumerName || "Consumer",
          phone,
          consumerId: savedData._id || savedData.consumerId || phone || "",
          token,
          data: savedData,
        });
      } else {
        navigate("/consumer-login", { replace: true });
      }
    }

    setAuthChecked(true);
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem("glbpay_user_token", userData.token || "logged_in");
    navigate("/netbanking");
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("glbpay_user_token");
    navigate("/");
  };

  const handleAdminLogin = (adminData) => {
    setAdmin(adminData);
    setActiveTab("dashboard");
    navigate("/admin/dashboard");
  };

  const handleAdminLogout = () => {
    localStorage.removeItem("glbpay_admin_token");
    localStorage.removeItem("glbpay_admin_user");
    localStorage.removeItem("glbpay_admin_active_tab");
    setAdmin(null);
    setActiveTab("dashboard");
    navigate("/");
  };

  const handleAgentLogin = (agentData) => {
    setAgent(agentData);
    navigate("/agent/dashboard");
  };

  const handleAgentLogout = () => {
    localStorage.removeItem("glbpay_agent_token");
    localStorage.removeItem("glbpay_agent_phone");
    localStorage.removeItem("glbpay_agent_name");
    setAgent(null);
    navigate("/");
  };

  const handleConsumerLogin = (consumerData) => {
    setConsumer(consumerData);
    navigate("/consumer/dashboard");
  };

  const handleConsumerLogout = () => {
    localStorage.removeItem("glbpay_consumer_token");
    localStorage.removeItem("glbpay_consumer_phone");
    localStorage.removeItem("glbpay_consumer_id");
    localStorage.removeItem("glbpay_consumer_data");
    setConsumer(null);
    navigate("/");
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  if (!authChecked) return null;

  return (
    <Routes>
      {/* ✅ Landing Page */}
      <Route
        path="/"
        element={
          <LandingPage
            onAdminLogin={() => navigate("/login")}
            onAgentLogin={() => navigate("/agent-login")}
            onConsumerLogin={() => navigate("/consumer-login")}
            onOpenAccount={() => navigate("/?blocked=1")}
            onOpenAccountBlocked={location.search.includes("blocked=1")}
            onDismissBlocked={() => navigate("/")}
          />
        }
      />

      {/* ✅ User Login */}
      <Route
        path="/login"
        element={
          <LoginPage
            onLogin={handleLogin}
            onAdminLogin={handleAdminLogin}
            onBack={() => navigate("/")}
          />
        }
      />

      {/* ✅ Net Banking */}
      <Route
        path="/netbanking"
        element={<NetBanking user={user} onLogout={handleLogout} />}
      />

      {/* ✅ Admin Login — /admin */}
      <Route
        path="/admin"
        element={
          admin ? (
            // Already logged in ho to dashboard pe redirect
            <AdminDashboard
              admin={admin}
              onLogout={handleAdminLogout}
              onOpenAccount={() => {
                setActiveTab("savings-account");
              }}
              activeTab={activeTab}
              setActiveTab={handleTabChange}
            />
          ) : (
            <LoginPage
              onLogin={handleLogin}
              onAdminLogin={handleAdminLogin}
              onBack={() => navigate("/")}
            />
          )
        }
      />

      {/* ✅ Admin Dashboard — /admin/dashboard */}
      <Route
        path="/admin/dashboard"
        element={
          admin ? (
            <AdminDashboard
              admin={admin}
              onLogout={handleAdminLogout}
              onOpenAccount={() => {
                setActiveTab("savings-account");
              }}
              activeTab={activeTab}
              setActiveTab={handleTabChange}
            />
          ) : (
            // Logged out hai to login pe bhejo
            <LoginPage
              onLogin={handleLogin}
              onAdminLogin={handleAdminLogin}
              onBack={() => navigate("/")}
            />
          )
        }
      />

      {/* ✅ Admin Open Account */}
      <Route
        path="/admin/open-account"
        element={
          <OpenAccountForm
            isAdmin={true}
            onBack={() => {
              setActiveTab("savings-account");
              navigate("/admin/dashboard");
            }}
            onSuccess={() => {
              setActiveTab("savings-account");
              navigate("/admin/dashboard");
            }}
          />
        }
      />

      {/* ✅ Agent Login */}
      <Route
        path="/agent-login"
        element={
          <AgentLoginPage
            onAgentLogin={handleAgentLogin}
            onBack={() => navigate("/")}
          />
        }
      />

      {/* ✅ Agent Dashboard */}
      <Route
        path="/agent/dashboard"
        element={
          agent ? (
            <AgentDashboard agent={agent} onLogout={handleAgentLogout} />
          ) : (
            <AgentLoginPage
              onAgentLogin={handleAgentLogin}
              onBack={() => navigate("/")}
            />
          )
        }
      />

      {/* ✅ Consumer Login */}
      <Route
        path="/consumer-login"
        element={
          <ConsumerLoginPage
            onConsumerLogin={handleConsumerLogin}
            onBack={() => navigate("/")}
          />
        }
      />

      {/* ✅ Consumer Dashboard */}
      <Route
        path="/consumer/dashboard"
        element={
          consumer ? (
            <ConsumerDashboard
              consumer={consumer}
              onLogout={handleConsumerLogout}
            />
          ) : (
            <ConsumerLoginPage
              onConsumerLogin={handleConsumerLogin}
              onBack={() => navigate("/")}
            />
          )
        }
      />

      {/* ✅ Fallback — koi bhi unknown URL landing pe */}
      <Route
        path="*"
        element={
          <LandingPage
            onAdminLogin={() => navigate("/login")}
            onAgentLogin={() => navigate("/agent-login")}
            onConsumerLogin={() => navigate("/consumer-login")}
            onOpenAccount={() => navigate("/?blocked=1")}
            onOpenAccountBlocked={false}
            onDismissBlocked={() => navigate("/")}
          />
        }
      />
    </Routes>
  );
}
