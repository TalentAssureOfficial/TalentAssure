export default function LedgerView({ data }) {

  return (
    <div className="paper">

      <h2>Ledger Account</h2>

      <div className="row split">
        <div><b>Account Name:</b> {data?.accountName}</div>
        <div><b>Period:</b> {data?.period}</div>
      </div>

      <table className="doc-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Particulars</th>
            <th>Debit (Dr)</th>
            <th>Credit (Cr)</th>
            <th>Balance</th>
          </tr>
        </thead>

        <tbody>
          {data?.rows?.map((r, i) => (
            <tr key={i}>
              <td>{r.date}</td>
              <td>{r.particulars}</td>
              <td>{r.debit}</td>
              <td>{r.credit}</td>
              <td>{r.balance}</td>
            </tr>
          ))}

          <tr>
            <td></td>
            <td><b>Balance c/d</b></td>
            <td colSpan="3">
              <b>{data?.totalBalance}</b>
            </td>
          </tr>
        </tbody>
      </table>

    </div>
  );
}
