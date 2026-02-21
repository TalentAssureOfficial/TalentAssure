import { useState, useEffect } from "react";
import "../../../../styles/practical.css";

export default function SalesEdit({ data, onChange }) {

  const [seller, setSeller] = useState(data?.seller || "");
  const [customer, setCustomer] = useState(data?.customer || "");

  const [rows, setRows] = useState(
    data?.rows || [
      { desc:"", qty:"", rate:"", tax:"18", amount:0 }
    ]
  );

  const updateRow = (i, field, val) => {
    const copy = [...rows];
    copy[i][field] = val;
    copy[i].amount =
      Number(copy[i].qty||0) * Number(copy[i].rate||0);
    setRows(copy);
  };

  const addRow = () => {
    setRows([
      ...rows,
      { desc:"", qty:"", rate:"", tax:"18", amount:0 }
    ]);
  };

  const taxable = rows.reduce((s,r)=>s + r.amount,0);
  const cgst = taxable * 0.09;
  const sgst = taxable * 0.09;
  const total = taxable + cgst + sgst;

  useEffect(()=>{
    onChange({
      seller,customer,rows
    });
  },[seller,customer,rows]);

  return (
    <div className="paper">

      <h2>Sales Invoice</h2>

      <div className="row split">
        <div>
          Seller:
          <input
           value={seller || ""}
            onChange={(e)=>setSeller(e.target.value)}
          />
        </div>

        <div>
          Customer:
          <input
            value={customer || ""}
            onChange={(e)=>setCustomer(e.target.value)}
          />
        </div>
      </div>

      <table className="doc-table">
        <thead>
          <tr>
            <th>S.No</th>
            <th>Description</th>
            <th>Qty</th>
            <th>Rate</th>
            <th>Tax %</th>
            <th>Amount</th>
          </tr>
        </thead>

        <tbody>
          {rows.map((r,i)=>(
            <tr key={i}>
              <td>{i+1}</td>

              <td>
                <input
                 value={r.desc || ""}
                  onChange={(e)=>updateRow(i,"desc",e.target.value)}
                />
              </td>

              <td>
                <input
                  type="number"
                value={r.qty || ""}
                  onChange={(e)=>updateRow(i,"qty",e.target.value)}
                />
              </td>

              <td>
                <input
                  type="number"
                value={r.rate || ""}
                  onChange={(e)=>updateRow(i,"rate",e.target.value)}
                />
              </td>

              <td>
                <input
                  type="number"
                 value={r.tax || ""}
                  onChange={(e)=>updateRow(i,"tax",e.target.value)}
                />
              </td>

              <td>{r.amount}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <button className="save-btn" onClick={addRow}>
        ➕ Add Item
      </button>

      <div className="summary">
        <p>Taxable Value : {taxable}</p>
        <p>Output CGST @9% : {cgst}</p>
        <p>Output SGST @9% : {sgst}</p>
        <p><b>Total Invoice Value : {total}</b></p>
      </div>

    </div>
  );
}
