import { useState, useEffect } from "react";
import "../../../../styles/practical.css";

export default function CapitalEdit({ data, onChange }) {

  const [rows, setRows] = useState(
    data?.rows || [
      { date:"", particulars:"", debit:"", credit:"" }
    ]
  );

  // ➕ Add Row
  const addRow = () => {
    setRows([...rows, { date:"", particulars:"", debit:"", credit:"" }]);
  };

  const handleChange = (i, field, value) => {
    const updated = [...rows];
    updated[i][field] = value;
    setRows(updated);
  };

  // 🧮 Auto Balance & Total
  const debitTotal = rows.reduce((s,r)=>s + Number(r.debit||0),0);
  const creditTotal = rows.reduce((s,r)=>s + Number(r.credit||0),0);

  const balance =
    creditTotal > debitTotal
      ? { debit:"", credit: creditTotal - debitTotal }
      : { debit: debitTotal - creditTotal, credit:"" };

  useEffect(()=>{
    onChange({
      rows,
      balance,
      total: Math.max(debitTotal, creditTotal)
    });
  },[rows]);

  return (
    <div className="paper">

      <h2>Capital Account</h2>

      <table className="doc-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Particulars</th>
            <th>Debit (₹)</th>
            <th>Credit (₹)</th>
          </tr>
        </thead>

        <tbody>
          {rows.map((r,i)=>(
            <tr key={i}>
              <td><input value={r.date  || ""} onChange={e=>handleChange(i,"date",e.target.value)} /></td>
              <td><input value={r.particulars  || ""} onChange={e=>handleChange(i,"particulars",e.target.value)} /></td>
              <td><input type="number" value={r.debit || ""} onChange={e=>handleChange(i,"debit",e.target.value)} /></td>
              <td><input type="number" value={r.credit || ""} onChange={e=>handleChange(i,"credit",e.target.value)} /></td>
            </tr>
          ))}

          {/* Balance c/d */}
          <tr>
            <td></td>
            <td><b>Balance c/d</b></td>
            <td>{balance.debit}</td>
            <td>{balance.credit}</td>
          </tr>

          {/* Total */}
          <tr>
            <td></td>
            <td><b>Total</b></td>
            <td>{Math.max(debitTotal, creditTotal)}</td>
            <td>{Math.max(debitTotal, creditTotal)}</td>
          </tr>

        </tbody>
      </table>

      <button className="save-btn" onClick={addRow}>
        ➕ Add Row
      </button>

    </div>
  );
}
