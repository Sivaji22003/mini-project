import React, { useState } from "react";
import PageShell from "./PageShell.jsx";
import Input from "../components/ui/Input.jsx";
import Button from "../components/ui/Button.jsx";

export default function FeedbackPage(){
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  function submit(e){
    e.preventDefault();
    if(!subject || !message) return;
    setSent(true);
    setTimeout(()=> setSent(false), 1500);
  }

  return (
    <PageShell title="Feedback" subtitle="Help us improve">
      <form className="card" style={{padding:18, maxWidth:640}} onSubmit={submit}>
        <div style={{display:"grid", gap:12}}>
          <Input label="Subject" placeholder="Issue or suggestion" value={subject} onChange={e=>setSubject(e.target.value)} />
          <label style={{display:"grid", gap:8}}>
            <div style={{fontWeight:600}}>Message</div>
            <textarea className="input" rows={6} placeholder="Tell us more..." value={message} onChange={e=>setMessage(e.target.value)} />
          </label>
          <div style={{display:"flex", gap:10}}>
            <Button disabled={!subject || !message}>{sent ? "Sent ✓" : "Send feedback"}</Button>
            <Button type="button" variant="ghost" onClick={()=>{ setSubject(""); setMessage(""); }}>Clear</Button>
          </div>
        </div>
      </form>
    </PageShell>
  );
}
