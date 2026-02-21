import { useState, useEffect } from "react";
import "../../../../styles/practical.css";

export default function LiabilitiesEdit({ data, onChange }) {

  const [rows, setRows] = useState(
    data?.rows || [
      { name: "", amount: "" }
    ]
  );

  const updateRow = (i, field, value) => {
    const copy = [...rows];
    copy[i][field] = value;
    setRows(copy);
  };

  const addRow = () => {
    setRows([...rows, { name: "", amount: "" }]);
  };

  const total = rows.reduce(
    (s,r)=> s + Number(r.amount || 0),
    0
  );

  useEffect(() => {
    onChange({ rows });
  }, [rows]);

  return (
    <div className="paper">

      <h2>Liabilities</h2>

      <table className="doc-table">
        <thead>
          <tr>
            <th>Liability Name</th>
            <th>Amount ₹</th>
          </tr>
        </thead>

        <tbody>
          {rows.map((r,i)=>(
            <tr key={i}>
              <td>
              <input
  value={r.name || ""}
  onChange={(e)=>updateRow(i,"name",e.target.value)}
/>


              </td>

              <td>
              <input
  type="number"
  value={r.amount || ""}
  onChange={(e)=>updateRow(i,"amount",e.target.value)}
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

    </div>
  );
}
