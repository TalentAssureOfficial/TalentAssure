import { useState, useEffect } from "react";
import "../../../../styles/practical.css";

export default function BalanceSheetEdit({ data, onChange }) {

  const [liabilities, setLiabilities] = useState(
    data?.liabilities || [{ name: "", amount: "" }]
  );

  const [assets, setAssets] = useState(
    data?.assets || [{ name: "", amount: "" }]
  );

  const updateL = (i, field, val) => {
    const copy = [...liabilities];
    copy[i][field] = val;
    setLiabilities(copy);
  };

  const updateA = (i, field, val) => {
    const copy = [...assets];
    copy[i][field] = val;
    setAssets(copy);
  };

  const addL = () =>
    setLiabilities([...liabilities, { name: "", amount: "" }]);

  const addA = () =>
    setAssets([...assets, { name: "", amount: "" }]);

  const totalL = liabilities.reduce(
    (s,r)=>s + Number(r.amount||0),0
  );

  const totalA = assets.reduce(
    (s,r)=>s + Number(r.amount||0),0
  );

  useEffect(() => {
    onChange({ liabilities, assets });
  }, [liabilities, assets]);

  return (
    <div className="paper">

      <h2>Balance Sheet</h2>
      <p className="center">As On: ____ / ____ / ____</p>

      <table className="doc-table">
        <thead>
          <tr>
            <th>Liabilities</th>
            <th>Amount ₹</th>
            <th>Assets</th>
            <th>Amount ₹</th>
          </tr>
        </thead>

        <tbody>

          {Array.from({
            length: Math.max(liabilities.length, assets.length)
          }).map((_,i)=>(
            <tr key={i}>
              <td>
                <input
                  value={liabilities[i]?.name || ""}
                  onChange={(e)=>updateL(i,"name",e.target.value)}
                />
              </td>

              <td>
                <input
                  type="number"
                  value={liabilities[i]?.amount || ""}
                  onChange={(e)=>updateL(i,"amount",e.target.value)}
                />
              </td>

              <td>
                <input
                  value={assets[i]?.name || ""}
                  onChange={(e)=>updateA(i,"name",e.target.value)}
                />
              </td>

              <td>
                <input
                  type="number"
                  value={assets[i]?.amount || ""}
                  onChange={(e)=>updateA(i,"amount",e.target.value)}
                />
              </td>
            </tr>
          ))}

          <tr>
            <td><b>Total</b></td>
            <td><b>{totalL}</b></td>
            <td><b>Total</b></td>
            <td><b>{totalA}</b></td>
          </tr>

        </tbody>
      </table>

      <button className="save-btn" onClick={addL}>
        ➕ Add Liability
      </button>

      <button className="save-btn" onClick={addA}>
        ➕ Add Asset
      </button>

    </div>
  );
}
