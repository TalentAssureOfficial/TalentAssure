export default function LiabilitiesView({ data }) {

  const total = data?.rows?.reduce(
    (s,r)=> s + Number(r.amount || 0),
    0
  );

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
          {data?.rows?.map((r,i)=>(
            <tr key={i}>
              <td>{r.name}</td>
              <td>{r.amount}</td>
            </tr>
          ))}

          <tr>
            <td><b>Total</b></td>
            <td><b>{total}</b></td>
          </tr>
        </tbody>
      </table>

    </div>
  );
}
