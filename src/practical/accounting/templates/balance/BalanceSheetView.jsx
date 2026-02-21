export default function BalanceSheetView({ data }) {

  const totalL = data?.liabilities?.reduce(
    (s,r)=>s + Number(r.amount||0),0
  );

  const totalA = data?.assets?.reduce(
    (s,r)=>s + Number(r.amount||0),0
  );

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
            length: Math.max(
              data?.liabilities?.length || 0,
              data?.assets?.length || 0
            )
          }).map((_,i)=>(
            <tr key={i}>
              <td>{data?.liabilities?.[i]?.name}</td>
              <td>{data?.liabilities?.[i]?.amount}</td>
              <td>{data?.assets?.[i]?.name}</td>
              <td>{data?.assets?.[i]?.amount}</td>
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

    </div>
  );
}
