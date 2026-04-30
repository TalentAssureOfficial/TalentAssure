import { useState, useEffect } from "react";
import "../../../../styles/practical.css";

export default function CreditNoteEdit({ data, onChange }) {

  const [header, setHeader] = useState(
    data?.header || {
      noteNo: "",
      date: "",
      customer: ""
    }
  );

  const [rows, setRows] = useState(
    data?.rows || [{ particulars: "", amount: "" }]
  );

  const [reason, setReason] = useState(data?.reason || "");

  const addRow = () => {
    setRows([...rows, { particulars: "", amount: "" }]);
  };

  const handleRowChange = (i, field, value) => {
    const updated = [...rows];
    updated[i][field] = value;
    setRows(updated);
  };

  const total = rows.reduce(
    (sum, r) => sum + Number(r.amount || 0),
    0
  );

  useEffect(() => {
   onChange({
  header: header || {},
  rows: rows || [],
  total: total || 0,
  reason: reason || ""
});
  }, [header, rows, reason]);

  return (
    <div className="paper">

      <h2>Credit Note</h2>

      {/* HEADER */}
      <div className="row split">
        <div>
          <b>Credit Note No:</b>
          <input
           value={header.noteNo || ""}
            onChange={(e) =>
              setHeader({ ...header, noteNo: e.target.value })
            }
          />
        </div>

        <div>
          <b>Date:</b>
          <input
            type="date"
           value={header.date || ""}
            onChange={(e) =>
              setHeader({ ...header, date: e.target.value })
            }
          />
        </div>
      </div>

      <div className="row">
        <b>Customer:</b>
        <input
        value={header.customer || ""}
          onChange={(e) =>
            setHeader({ ...header, customer: e.target.value })
          }
        />
      </div>

      {/* TABLE */}
      <table className="doc-table">
        <thead>
          <tr>
            <th>Particulars</th>
            <th>Amount (₹)</th>
          </tr>
        </thead>

        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              <td>
                <input
                  value={r.particulars || ""}
                  onChange={(e) =>
                    handleRowChange(i, "particulars", e.target.value)
                  }
                />
              </td>

              <td>
                <input
                  type="number"
                  value={r.amount || ""}
                  onChange={(e) =>
                    handleRowChange(i, "amount", e.target.value)
                  }
                />
              </td>
            </tr>
          ))}

          <tr>
            <td><b>Total</b></td>
            <td><b>{total}</b></td>
          </tr>
        </tbody>
      </table>

      <button className="save-btn" onClick={addRow}>
        ➕ Add Item
      </button>

      {/* REASON */}
      <div className="row">
        <b>Reason:</b>
        <textarea
          value={reason || ""}
          onChange={(e) => setReason(e.target.value)}
        />
      </div>

    </div>
  );
}
