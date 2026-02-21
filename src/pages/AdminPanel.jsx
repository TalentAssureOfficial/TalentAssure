import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/firebaseConfig";

import BulkInvite from "../components/admin/BulkInvite";
import AdminResultTable from "../components/admin/AdminResultTable";

export default function AdminPanel() {
  const [results, setResults] = useState([]);

  useEffect(() => {
    const fetchResults = async () => {
      const snap = await getDocs(collection(db, "testAttempts"));
      setResults(snap.docs.map(d => d.data()));
    };
    fetchResults();
  }, []);

  return (
    <div className="sim-root">
      <h2>Admin Panel</h2>

      <BulkInvite />
      <AdminResultTable results={results} />
    </div>
  );
}
