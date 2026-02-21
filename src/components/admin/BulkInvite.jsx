import { useState } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../../firebase/firebaseConfig";

export default function BulkInvite() {
  const [selectedRole, setSelectedRole] = useState("ACCOUNTS_EXECUTIVE");

  const handleCSV = async (file) => {
    if (!file) return;

    const text = await file.text();
    const rows = text.split("\n").slice(1);

    for (let r of rows) {
      const line = r.trim();
      if (!line) continue;

      const [name, email] = line.split(",");
      if (!email) continue;

      await addDoc(collection(db, "invites"), {
        name: name?.trim() || "",
        email: email.trim(),
        testRole: selectedRole,   // 🔥 DROPDOWN SE AAYEGA
        status: "PENDING",
        createdAt: serverTimestamp(),
        expiresAt: Date.now() + 1000 * 60 * 60 * 24 * 3
      });
    }

    alert("Invites uploaded successfully");
  };

  return (
    <div className="paper">
      <h3>Bulk Invite (CSV Upload)</h3>

      {/* 🔽 YE HAI DROPDOWN */}
      <label>Select Test Type</label>
      <select
        value={selectedRole}
        onChange={(e) => setSelectedRole(e.target.value)}
        style={{ display: "block", marginBottom: "10px" }}
      >
        <option value="ACCOUNTS_EXECUTIVE">Accounts Executive</option>
        <option value="SALES_EXECUTIVE">Sales Executive</option>
        <option value="DATA_ENTRY">Data Entry Operator</option>
      </select>

      <input
        type="file"
        accept=".csv"
        onChange={(e) => handleCSV(e.target.files[0])}
      />

      <p style={{ fontSize: 12, opacity: 0.7 }}>
        CSV format: name,email
      </p>
    </div>
  );
}
