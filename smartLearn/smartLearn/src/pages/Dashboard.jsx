import React from "react";
import PageShell from "./PageShell.jsx";

export default function DashboardPage({ user }){
  return (
    <PageShell
      title="Dashboard"
      subtitle={user ? `Welcome back, ${user.name}!` : "Your learning at a glance."}
      right={<div className="card" style={{padding:"10px 14px"}}>🌟 Streak: <b>5 days</b></div>}
    >
      <div className="grid">
        <section className="col-6 card" style={{padding:18}}>
          <h3 style={{marginTop:0}}>Continue Learning</h3>
          <p style={{color:"var(--muted)"}}>Pick up where you left off.</p>
          <div className="card" style={{padding:14, marginTop:12}}>
            <b>Spring Boot 3 Microservices</b>
            <div style={{height:8, background:"rgba(255,255,255,.12)", borderRadius:8, marginTop:10}}>
              <div style={{height:"100%", width:"64%", background:"linear-gradient(90deg, var(--brand), var(--brand-2))", borderRadius:8}}></div>
            </div>
            <div style={{fontSize:12, color:"var(--muted)", marginTop:6}}>64% completed</div>
          </div>
        </section>

        <section className="col-6 card" style={{padding:18}}>
          <h3 style={{marginTop:0}}>Upcoming</h3>
          <ul style={{margin:0, paddingLeft:16, color:"var(--muted)"}}>
            <li>Java Collections Deep Dive – tomorrow 7pm</li>
            <li>React Hooks Workshop – Fri 6pm</li>
          </ul>
        </section>
      </div>
    </PageShell>
  );
}
