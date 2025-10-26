import React from "react";
export default function PageShell({ title, subtitle, right, children }){
  return (
    <div className="container">
      <div className="grid" style={{marginTop: 16}}>
        <div className="col-12" style={{display:"flex", alignItems:"center", justifyContent:"space-between"}}>
          <div>
            <h1 style={{margin:"8px 0 0 0", fontSize:28}} className="grad">{title}</h1>
            {subtitle && <p style={{margin:"6px 0 0 0", color:"var(--muted)"}}>{subtitle}</p>}
          </div>
          <div>{right}</div>
        </div>
        <div className="col-12">
          {children}
        </div>
      </div>
    </div>
  );
}
