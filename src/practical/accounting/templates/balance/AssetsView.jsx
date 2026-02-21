export default function AssetsView({ data }) {

  return (
    <div className="paper">

      <h2>Assets</h2>

      <table className="doc-table">
        <thead>
          <tr>
            <th>Asset Name</th>
            <th>Amount (₹)</th>
          </tr>
        </thead>

        <tbody>
          {data?.rows?.map((r, i) => (
            <tr key={i}>
              <td>{r.name}</td>
              <td>{r.amount}</td>
            </tr>
          ))}

          <tr>
            <td><b>Total</b></td>
            <td><b>{data?.total}</b></td>
          </tr>
        </tbody>
      </table>

    </div>
  );
}
