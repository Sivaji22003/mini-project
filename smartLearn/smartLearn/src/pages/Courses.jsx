import React, { useEffect, useState } from "react";

const API = import.meta.env.VITE_API_BASE_URL || ""; // e.g. http://localhost:8080

// Build URL: use env base if present, otherwise hit /api/... (Vite proxy)
function url(path) {
  if (!path.startsWith("/")) path = `/${path}`;
  return API ? `${API}${path}` : `/api${path}`;
}

export default function CoursesPage({ user }) {
  const [courses, setCourses] = useState([]);
  const [q, setQ] = useState("");
  const [enrolled, setEnrolled] = useState(() => new Set());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [loadingId, setLoadingId] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        setError("");
        const res = await fetch(url("/courses"), { credentials: "include" });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        setCourses(Array.isArray(data) ? data : []);
      } catch (e) {
        console.warn("Failed to fetch /courses, using demo data. Reason:", e);
        // graceful fallback so UI stays usable
        setCourses([
          { id: 1, title: "Java 17 Fundamentals", category: "Backend", duration: 14, description: "OOP, collections, streams." },
          { id: 2, title: "Spring Boot 3 Microservices", category: "Backend", duration: 18, description: "REST, JPA, cloud-native." },
          { id: 3, title: "React 18 for Pros", category: "Frontend", duration: 12, description: "Hooks, patterns, performance." },
        ]);
        setError("Connected to demo data (API not reachable).");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const filtered = courses.filter(c => c.title.toLowerCase().includes(q.toLowerCase()));

  async function onEnroll(courseId) {
    if (enrolled.has(courseId)) return;
    setLoadingId(courseId);
    setEnrolled(prev => new Set(prev).add(courseId)); // optimistic

    try {
      // Try your backend; adjust route/body to match your API
      const res = await fetch(url(`/enrollments/${courseId}`), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ userId: user?.id ?? 1 }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      // optionally parse and update local state with server response
    } catch (e) {
      console.warn("Enroll failed; keeping optimistic state. Reason:", e);
      // If you prefer strict rollback, uncomment:
      // setEnrolled(prev => { const next = new Set(prev); next.delete(courseId); return next; });
    } finally {
      setLoadingId(null);
    }
  }

  return (
    <div className="container">
      <div className="card" style={{ padding: 14, marginBottom: 14, display: "flex", gap: 10, alignItems: "center" }}>
        <input
          className="input"
          style={{ maxWidth: 420 }}
          placeholder="Search courses..."
          value={q}
          onChange={e => setQ(e.target.value)}
        />
        <div style={{ marginLeft: "auto", color: "var(--muted)" }}>
          {loading ? "Loading…" : `${filtered.length} results`}
        </div>
      </div>

      {error && (
        <div className="card" style={{ padding: 12, marginBottom: 14, color: "var(--muted)" }}>
          {error}
        </div>
      )}

      {loading ? (
        <div className="grid">
          {[1,2,3].map(i => (
            <div key={i} className="col-4">
              <div className="card" style={{ padding: 16, height: 150, opacity: .6 }} />
            </div>
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="card" style={{ padding: 16 }}>No courses match “{q}”.</div>
      ) : (
        <div className="grid">
          {filtered.map(c => {
            const isEnrolled = enrolled.has(c.id);
            const isLoading = loadingId === c.id;
            return (
              <div key={c.id} className="col-4">
                <article className="card" style={{ padding: 16 }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <h3 style={{ margin: "0 0 6px 0" }}>{c.title}</h3>
                    <span style={{ fontSize: 12, color: "var(--muted)" }}>{c.category}</span>
                  </div>
                  <p style={{ margin: "6px 0 10px 0", color: "var(--muted)" }}>{c.description}</p>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: 12, color: "var(--muted)" }}>{c.duration} hrs</span>

                    {!isEnrolled ? (
                      <button className="btn" disabled={isLoading} onClick={() => onEnroll(c.id)}>
                        {isLoading ? "Enrolling..." : "Enroll"}
                      </button>
                    ) : (
                      <button className="btn ghost" disabled>Enrolled ✓</button>
                    )}
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
