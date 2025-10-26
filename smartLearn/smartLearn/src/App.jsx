import React, { useState } from "react";
import Navbar from "./components/ui/Navbar.jsx";
import LoginPage from "./pages/Login.jsx";
import DashboardPage from "./pages/Dashboard.jsx";
import CoursesPage from "./pages/Courses.jsx";
import ProgressPage from "./pages/Progress.jsx";
import FeedbackPage from "./pages/Feedback.jsx";

export default function App() {
  const [user, setUser] = useState(null);
  const [view, setView] = useState("login"); // switches to "dashboard" on login

  function handleLogin(profile) {
    setUser(profile);
    setView("dashboard");
  }

  function handleLogout() {
    setUser(null);
    setView("login");
  }

  function renderPage() {
    if (!user) return <LoginPage onLogin={handleLogin} />;

    switch (view) {
      case "dashboard":
        return <DashboardPage user={user} />;
      case "courses":
        return <CoursesPage user={user} />;
      case "progress":
        return <ProgressPage user={user} />;
      case "feedback":
        return <FeedbackPage user={user} />;
      default:
        return <DashboardPage user={user} />;
    }
  }

  return (
    <div className="app-shell">
      {/* Show Navbar only after login */}
      {user && (
        <Navbar
          onNavigate={setView}
          current={view}
          user={user}
          onLogout={handleLogout}
        />
      )}
      {renderPage()}
    </div>
  );
}
