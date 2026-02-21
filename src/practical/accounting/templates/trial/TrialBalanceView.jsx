export default function TrialBalanceView({ data }) {

  return (
    <div className="paper">

      <h2>Trial Balance</h2>

      <div className="row center">
        <b>As on:</b> {data?.asOnDate}
      </div>

      <table className="doc-table">
        <thead>
          <tr>
            <th>Particulars</th>
            <th>Debit (Dr)</th>
            <th>Credit (Cr)</th>
          </tr>
        </thead>

        <tbody>
          {data?.rows?.map((r, i) => (
            <tr key={i}>
              <td>{r.particulars}</td>
              <td>{r.debit}</td>
              <td>{r.credit}</td>
            </tr>
          ))}

          <tr>
            <td><b>Total</b></td>
            <td><b>{data?.debitTotal}</b></td>
            <td><b>{data?.creditTotal}</b></td>
          </tr>
        </tbody>
      </table>

    </div>
  );
}
