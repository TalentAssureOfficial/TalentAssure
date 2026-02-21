import { useState, useEffect } from "react";
import "../../../../styles/practical.css";

export default function TrialBalanceEdit({ data, onChange }) {

  const [asOnDate, setAsOnDate] = useState(data?.asOnDate || "");

  const [rows, setRows] = useState(
    data?.rows || [{ particulars: "", debit: "", credit: "" }]
  );

  const addRow = () => {
    setRows([...rows, { particulars: "", debit: "", credit: "" }]);
  };

  const handleChange = (i, field, value) => {
    const updated = [...rows];
    updated[i][field] = value;
    setRows(updated);
  };

  const debitTotal = rows.reduce(
    (s, r) => s + Number(r.debit || 0),
    0
  );

  const creditTotal = rows.reduce(
    (s, r) => s + Number(r.credit || 0),
    0
  );

  useEffect(() => {
    onChange({
      asOnDate,
      rows,
      debitTotal,
      creditTotal
    });
  }, [asOnDate, rows]);

  return (
    <div className="paper">

      <h2>Trial Balance</h2>

      <div className="row center">
        <b>As on:</b>
        <input
          type="date"
          value={asOnDate || ""}
          onChange={(e) => setAsOnDate(e.target.value)}
        />
      </div>

      <table className="doc-table">
        <thead>
          <tr>
            <th>Particulars</th>
            <th>Debit (Dr)</th>
            <th>Credit (Cr)</th>
          </tr>
        </thead>

        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              <td>
                <input
                value={r.particulars || ""}
                  onChange={(e) =>
                    handleChange(i, "particulars", e.target.value)
                  }
                />
              </td>

              <td>
                <input
                  type="number"
               value={r.debit || ""}
                  onChange={(e) =>
                    handleChange(i, "debit", e.target.value)
                  }
                />
              </td>

              <td>
                <input
                  type="number"
                  value={r.credit || ""}
                  onChange={(e) =>
                    handleChange(i, "credit", e.target.value)
                  }
                />
              </td>
            </tr>
          ))}

          <tr>
            <td><b>Total</b></td>
            <td><b>{debitTotal}</b></td>
            <td><b>{creditTotal}</b></td>
          </tr>
        </tbody>
      </table>

      <button className="save-btn" onClick={addRow}>
        ➕ Add Row
      </button>

    </div>
  );
}
