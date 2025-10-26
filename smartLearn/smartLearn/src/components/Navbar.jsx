import React, { useEffect, useRef, useState } from "react";

export default function Navbar({ onNavigate, current = "dashboard", onLogout, user }) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  // Close profile menu on outside click / Esc
  useEffect(() => {
    const closeOnClick = (e) => {
      if (!menuRef.current || menuRef.current.contains(e.target)) return;
      setOpen(false);
    };
    const closeOnEsc = (e) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("click", closeOnClick);
    document.addEventListener("keydown", closeOnEsc);
    return () => {
      document.removeEventListener("click", closeOnClick);
      document.removeEventListener("keydown", closeOnEsc);
    };
  }, []);

  // Navigate helper (also closes profile menu)
  const go = (view) => { setOpen(false); onNavigate?.(view); };

  return (
    <header className="navbar">
      <div className="nav-wrap">
        {/* Brand */}
        <div className="brand" onClick={() => go("dashboard")} style={{ cursor: "pointer" }} title="SmartLearn">
          <div className="brand-badge floaty" />
          <div>
            <div className="grad" style={{ fontSize: 18, lineHeight: 1 }}>SmartLearn</div>
            <div style={{ fontSize: 12, color: "var(--muted)" }}>Learn. Build. Shine.</div>
          </div>
        </div>

        {/* Links (auto-pushed right by CSS) */}
        <nav className="nav-links">
          <button
            type="button"
            className={`nav-link ${current === "dashboard" ? "active" : ""}`}
            aria-current={current === "dashboard" ? "page" : undefined}
            onClick={() => go("dashboard")}
          >
            Dashboard
          </button>
          <button
            type="button"
            className={`nav-link ${current === "courses" ? "active" : ""}`}
            aria-current={current === "courses" ? "page" : undefined}
            onClick={() => go("courses")}
          >
            Courses
          </button>
          <button
            type="button"
            className={`nav-link ${current === "progress" ? "active" : ""}`}
            aria-current={current === "progress" ? "page" : undefined}
            onClick={() => go("progress")}
          >
            Progress
          </button>
          <button
            type="button"
            className={`nav-link ${current === "feedback" ? "active" : ""}`}
            aria-current={current === "feedback" ? "page" : undefined}
            onClick={() => go("feedback")}
          >
            Feedback
          </button>

          {/* Theme toggle */}
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            title="Toggle theme"
            aria-label="Toggle theme"
          >
            🌓
          </button>

          {/* Profile dropdown (optional) */}
          {user && (
            <div ref={menuRef} style={{ position: "relative" }}>
              <button
                type="button"
                className="nav-link"
                onClick={() => setOpen((v) => !v)}
                style={{ display: "flex", alignItems: "center", gap: 8 }}
                aria-haspopup="menu"
                aria-expanded={open}
              >
                <span
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: "50%",
                    background: "linear-gradient(135deg, var(--brand), var(--brand-2))",
                    display: "inline-block",
                  }}
                  aria-hidden="true"
                />
                {user.name ?? "You"}
              </button>

              {open && (
  <div
    role="menu"
    className="nav-dropdown"   // ⬅️ changed from "card"
    style={{ right: 0, top: "calc(100% + 8px)" }}
  >
    <div className="nav-dropdown-head">
      Signed in as <b>{user.name ?? "User"}</b>
    </div>
    <button
      type="button"
      className="nav-link"
      style={{ width: "100%", textAlign: "left" }}
      onClick={() => { setOpen(false); onLogout?.(); }}
    >
      Logout
    </button>
  </div>
)}

            </div>
          )}

          {/* Always-visible Logout at far right */}
          {user && (
            <button
              type="button"
              className="nav-link danger"
              onClick={() => onLogout?.()}
              title="Logout"
            >
              Logout
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}

function toggleTheme() {
  const cur = document.documentElement.getAttribute("data-theme") || "auto";
  const next = cur === "auto" ? "dark" : cur === "dark" ? "light" : "auto";
  document.documentElement.setAttribute("data-theme", next);
  if (next === "light") {
    document.documentElement.style.setProperty("--bg", "#f6f8ff");
    document.documentElement.style.setProperty("--bg-elev", "#ffffff");
    document.documentElement.style.setProperty("--surface", "rgba(17,24,51,0.06)");
    document.documentElement.style.setProperty("--text", "#101530");
    document.documentElement.style.setProperty("--muted", "#475069");
    document.documentElement.style.setProperty("--brand", "#5a48ff");
    document.documentElement.style.setProperty("--brand-2", "#00b4e6");
    document.documentElement.style.setProperty("--shadow", "0 10px 30px rgba(16,21,48,0.12)");
  } else if (next === "dark") {
    document.documentElement.style.cssText = "";
  } else {
    document.documentElement.style.cssText = "";
    document.documentElement.removeAttribute("data-theme");
  }
}
