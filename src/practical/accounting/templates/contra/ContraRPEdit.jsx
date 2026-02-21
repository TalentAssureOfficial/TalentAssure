import { useState, useEffect } from "react";
import "../../../../styles/practical.css";

export default function ContraEdit({ data, onChange }) {

  const [voucherNo, setVoucherNo] = useState(data?.voucherNo || "");
  const [date, setDate] = useState(data?.date || "");
  const [entryType, setEntryType] = useState(data?.entryType || "contra");
  const [narration, setNarration] = useState(data?.narration || "");

  const [rows, setRows] = useState(
    data?.rows || [{ particulars:"", debit:"", credit:"" }]
  );

  const updateRow = (i, field, val) => {
    const copy = [...rows];
    copy[i][field] = val;
    setRows(copy);
  };

  const addRow = () => {
    setRows([...rows, { particulars:"", debit:"", credit:"" }]);
  };

  const totalDebit = rows.reduce(
    (s,r)=>s + Number(r.debit||0),0
  );

  const totalCredit = rows.reduce(
    (s,r)=>s + Number(r.credit||0),0
  );

  useEffect(() => {
    onChange({
      voucherNo,
      date,
      entryType,
      narration,
      rows
    });
  }, [voucherNo,date,entryType,narration,rows]);

  return (
    <div className="paper">

      <h2>Contra Voucher</h2>

      <div className="row split">
        <div>
          Voucher No:
        <input value={voucherNo || ""}
            onChange={(e)=>setVoucherNo(e.target.value)} />
        </div>

        <div>
          Date:
         <input type="date"
  value={date || ""}
            onChange={(e)=>setDate(e.target.value)} />
        </div>
      </div>

      <div className="row">
        Entry Type:
        <label>
          <input type="radio"
            checked={entryType==="receipt"}
            onChange={()=>setEntryType("receipt")} />
          Receipt
        </label>

        <label>
          <input type="radio"
            checked={entryType==="payment"}
            onChange={()=>setEntryType("payment")} />
          Payment
        </label>

        <label>
          <input type="radio"
            checked={entryType==="contra"}
            onChange={()=>setEntryType("contra")} />
          Contra
        </label>
      </div>

      <table className="doc-table">
        <thead>
          <tr>
            <th>Particulars</th>
            <th>Debit (₹)</th>
            <th>Credit (₹)</th>
          </tr>
        </thead>

        <tbody>
          {rows.map((r,i)=>(
            <tr key={i}>
              <td>
               <input value={r.particulars || ""}
                  onChange={(e)=>updateRow(i,"particulars",e.target.value)} />
              </td>

              <td>
                <input type="number"
                value={r.debit || ""}
                  onChange={(e)=>updateRow(i,"debit",e.target.value)} />
              </td>

              <td>
               <input type="number"
                value={r.credit || ""}
                  onChange={(e)=>updateRow(i,"credit",e.target.value)} />
              </td>
            </tr>
          ))}

          <tr>
            <td><b>Total</b></td>
            <td><b>{totalDebit}</b></td>
            <td><b>{totalCredit}</b></td>
          </tr>
        </tbody>
      </table>

      <button className="save-btn" onClick={addRow}>
        ➕ Add Item
      </button>

      <div className="row">
        Narration:
       <textarea
  value={narration || ""}
          onChange={(e)=>setNarration(e.target.value)}
        />
      </div>

    </div>
  );
}
