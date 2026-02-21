import { useState, useEffect } from "react";
import "../../../../styles/practical.css";

export default function EmailEdit({ data, onChange }) {

  const [from, setFrom] = useState(data?.from || "");
  const [to, setTo] = useState(data?.to || "");
  const [subject, setSubject] = useState(data?.subject || "");
  const [body, setBody] = useState(data?.body || "");
  const [signature, setSignature] = useState(data?.signature || "");

  useEffect(() => {
    onChange({
      from,
      to,
      subject,
      body,
      signature
    });
  }, [from, to, subject, body, signature]);

  return (
    <div className="paper">

      <h2>Professional Email Draft</h2>

      <div className="row">
        From:
        <input value={from || ""} onChange={e=>setFrom(e.target.value)} />
      </div>

      <div className="row">
        To:
        <input value={to || ""} onChange={e=>setTo(e.target.value)} />
      </div>

      <div className="row">
        Subject:
        <input value={subject || ""} onChange={e=>setSubject(e.target.value)} />
      </div>

      <div className="row">
        Email Body:
        <textarea
          value={body || ""}
          onChange={e=>setBody(e.target.value)}
          rows="8"
        />
      </div>

      <div className="row">
        Signature:
        <input
          value={signature || ""}
          onChange={e=>setSignature(e.target.value)}
        />
      </div>

    </div>
  );
}