import React from "react";

export default function Input({ label, hint, error, ...props }){
  return (
    <label style={{display:"grid", gap:8}}>
      {label && <div style={{fontWeight:600}}>{label}</div>}
      <input className="input" {...props} />
      {(hint || error) && (
        <div style={{fontSize:12, color: error ? "var(--danger)" : "var(--muted)"}}>
          {error || hint}
        </div>
      )}
    </label>
  );
}
