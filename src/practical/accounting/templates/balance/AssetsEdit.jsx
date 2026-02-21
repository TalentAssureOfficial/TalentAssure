import { useState, useEffect } from "react";
import "../../../../styles/practical.css";

export default function AssetsEdit({ data, onChange }) {

  const [rows, setRows] = useState(
    data?.rows || [{ name: "", amount: "" }]
  );

  // ➕ Add Row
  const addRow = () => {
    setRows([...rows, { name: "", amount: "" }]);
  };

  const handleChange = (i, field, value) => {
    const updated = [...rows];
    updated[i][field] = value;
    setRows(updated);
  };

  // 🧮 Total
  const total = rows.reduce(
    (sum, r) => sum + Number(r.amount || 0),
    0
  );

  useEffect(() => {
    onChange({
      rows,
      total
    });
  }, [rows]);

  return (
    <div className="paper">

      <h2>Assets</h2>

      <table className="doc-table">
        <thead>
          <tr>
            <th>Asset Name</th>
            <th>Amount (₹)</th>
          </tr>
        </thead>

        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              <td>
                <input
  value={r.name || ""}
  onChange={(e) =>
    handleChange(i, "name", e.target.value)
  }
/>

              </td>

              <td>
               <input
  type="number"
  value={r.amount || ""}
  onChange={(e) =>
    handleChange(i, "amount", e.target.value)
  }
/>

              </td>
            </tr>
          ))}

          {/* TOTAL */}
          <tr>
            <td><b>Total</b></td>
            <td><b>{total}</b></td>
          </tr>
        </tbody>
      </table>

      <button className="save-btn" onClick={addRow}>
        ➕ Add Item
      </button>

    </div>
  );
}
