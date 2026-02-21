import { useState, useEffect } from "react";
import "../../../../styles/practical.css";

export default function LedgerEdit({ data, onChange }) {

  const [accountName, setAccountName] =
    useState(data?.accountName || "");

  const [period, setPeriod] =
    useState(data?.period || "");

  const [rows, setRows] = useState(
    data?.rows || [
      { date: "", particulars: "", debit: "", credit: "", balance: "" }
    ]
  );

  const addRow = () => {
    setRows([
      ...rows,
      { date: "", particulars: "", debit: "", credit: "", balance: "" }
    ]);
  };

  const handleChange = (i, field, value) => {
    const updated = [...rows];
    updated[i][field] = value;

    const debit = Number(updated[i].debit || 0);
    const credit = Number(updated[i].credit || 0);
    updated[i].balance = debit - credit;

    setRows(updated);
  };

  const totalBalance = rows.reduce(
    (s, r) => s + Number(r.balance || 0),
    0
  );

  useEffect(() => {
    onChange({
      accountName,
      period,
      rows,
      totalBalance
    });
  }, [accountName, period, rows]);

  return (
    <div className="paper">

      <h2>Ledger Account</h2>

      <div className="row split">
        <div>
          <b>Account Name:</b>
          <input
  value={accountName || ""}
            onChange={(e) => setAccountName(e.target.value)}
          />
        </div>

        <div>
          <b>Period:</b>
         <input
  value={period || ""}
            onChange={(e) => setPeriod(e.target.value)}
          />
        </div>
      </div>

      <table className="doc-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Particulars</th>
            <th>Debit (Dr)</th>
            <th>Credit (Cr)</th>
            <th>Balance</th>
          </tr>
        </thead>

        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              <td>
                <input
                value={r.date || ""}
                  onChange={(e) =>
                    handleChange(i, "date", e.target.value)
                  }
                />
              </td>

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

              <td>{r.balance}</td>
            </tr>
          ))}

          <tr>
            <td></td>
            <td><b>Balance c/d</b></td>
            <td colSpan="3"><b>{totalBalance}</b></td>
          </tr>
        </tbody>
      </table>

      <button className="save-btn" onClick={addRow}>
        ➕ Add Row
      </button>

    </div>
  );
}
