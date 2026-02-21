import { useState, useEffect } from "react";
import "../../../../styles/practical.css";

export default function DebitNoteEdit({ data, onChange }) {

  const [meta, setMeta] = useState(
    data?.meta || { no:"", date:"", supplier:"", reason:"" }
  );

  const [rows, setRows] = useState(
    data?.rows || [{ particular:"", amount:"" }]
  );

  const addRow = () => {
    setRows([...rows, { particular:"", amount:"" }]);
  };

  const handleRowChange = (i, field, value) => {
    const updated = [...rows];
    updated[i][field] = value;
    setRows(updated);
  };

  const total = rows.reduce(
    (s,r)=>s + Number(r.amount||0),0
  );

  useEffect(()=>{
    onChange({
      meta,
      rows,
      total
    });
  },[meta, rows]);

  return (
    <div className="paper">

      <h2>Debit Note</h2>

      <div className="row split">
        <div>
          Debit Note No:
          <input
           value={meta.no || ""}
            onChange={e=>setMeta({...meta,no:e.target.value})}
          />
        </div>

        <div>
          Date:
          <input
            type="date"
          value={meta.date || ""}
            onChange={e=>setMeta({...meta,date:e.target.value})}
          />
        </div>
      </div>

      <div className="row">
        Supplier:
        <input
       value={meta.supplier || ""}
          onChange={e=>setMeta({...meta,supplier:e.target.value})}
        />
      </div>

      <table className="doc-table">
        <thead>
          <tr>
            <th>Particulars</th>
            <th>Amount (₹)</th>
          </tr>
        </thead>

        <tbody>
          {rows.map((r,i)=>(
            <tr key={i}>
              <td>
                <input
                 value={r.particular || ""}
                  onChange={e=>handleRowChange(i,"particular",e.target.value)}
                />
              </td>
              <td>
                <input
                  type="number"
                  value={r.amount || ""}
                  onChange={e=>handleRowChange(i,"amount",e.target.value)}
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

      <div className="row">
        Reason:
        <textarea
          value={meta.reason || ""}
          onChange={e=>setMeta({...meta,reason:e.target.value})}
        />
      </div>

    </div>
  );
}
