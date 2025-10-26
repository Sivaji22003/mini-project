import React from "react";
import PageShell from "./PageShell.jsx";

export default function ProgressPage(){
  const items = [
    {id:1, title:"Java 17 Fundamentals", progress: 0.64},
    {id:2, title:"Spring Boot 3 Microservices", progress: 0.22},
  ];
  return (
    <PageShell title="Progress" subtitle="Track your learning journey">
      <div className="grid">
        {items.map(i => (
          <div key={i.id} className="col-6 card" style={{padding:16}}>
            <b>{i.title}</b>
            <div style={{height:10, background:"rgba(255,255,255,.12)", borderRadius:999, marginTop:10}}>
              <div style={{height:"100%", width:`${Math.round(i.progress*100)}%`, background:"linear-gradient(90deg, var(--brand), var(--brand-2))", borderRadius:999}} />
            </div>
            <div style={{fontSize:12, color:"var(--muted)", marginTop:6}}>{Math.round(i.progress*100)}% completed</div>
          </div>
        ))}
      </div>
    </PageShell>
  );
}
