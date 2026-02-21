export default function LedgerView({ rows = [] }) {

  return (
    <div className="invoice-paper">
      <h2 className="title">LEDGER VIEW</h2>

      <table className="invoice-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Particulars</th>
            <th>Debit</th>
            <th>Credit</th>
          </tr>
        </thead>

        <tbody>
          {rows.map((r,i)=>(
            <tr key={i}>
              <td>{r.Date}</td>
              <td>{r.Particulars}</td>
              <td>{r.Debit}</td>
              <td>{r.Credit}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
