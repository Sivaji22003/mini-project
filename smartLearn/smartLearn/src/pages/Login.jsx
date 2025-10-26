import React, { useState } from "react";
import Button from "../components/ui/Button.jsx";
import Input from "../components/ui/Input.jsx";

export default function LoginPage({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    if (!username || !password) {
      setError("Please enter both username and password.");
      return;
    }
    try {
      setLoading(true);
      await new Promise((r) => setTimeout(r, 800)); // demo delay
      onLogin?.({ id: 1, name: username });
    } catch {
      setError("Login failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="login-wrap">
      <div className="login-hero">
        {/* Left: hero visual */}
        <div className="hero-blob">
          <div className="sparkle one" />
          <div className="sparkle two" />
          <div className="hero-inner">
            <div>
              <div className="hero-kicker">Welcome to</div>
              <h1 className="grad hero-title">SmartLearn</h1>
              <p style={{ maxWidth: 560, margin: "10px auto 0", color: "var(--muted)" }}>
                A minimal, beautiful learning platform. Sign in to continue your journey.
              </p>
            </div>
          </div>
        </div>

        {/* Right: form */}
        <form onSubmit={handleSubmit} className="card" style={{ padding: 24, alignSelf: "center" }}>
          <div style={{ display: "grid", gap: 14, width: 380, maxWidth: "100%" }}>
            <div>
              <div style={{ fontSize: 22, fontWeight: 800, marginBottom: 6 }}>Sign in</div>
              <div style={{ fontSize: 13, color: "var(--muted)" }}>Use your SmartLearn account</div>
            </div>

            <Input
              label="Username"
              placeholder="e.g. username"
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
            <Input
              label="Password"
              type="password"
              placeholder="••••••••"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            {error && <div style={{ color: "var(--danger)", fontWeight: 600 }}>{error}</div>}

            <Button disabled={loading}>{loading ? "Signing in..." : "Sign in"}</Button>
            <Button type="button" variant="ghost" onClick={() => { setUsername("demo"); setPassword("demo"); }}>
              Use demo
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
