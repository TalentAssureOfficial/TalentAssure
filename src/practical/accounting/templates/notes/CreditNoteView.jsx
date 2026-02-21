export default function CreditNoteView({ data }) {

  return (
    <div className="paper">

      <h2>Credit Note</h2>

      <div className="row split">
        <div><b>Credit Note No:</b> {data?.header?.noteNo}</div>
        <div><b>Date:</b> {data?.header?.date}</div>
      </div>

      <div className="row">
        <b>Customer:</b> {data?.header?.customer}
      </div>

      <table className="doc-table">
        <thead>
          <tr>
            <th>Particulars</th>
            <th>Amount (₹)</th>
          </tr>
        </thead>

        <tbody>
          {data?.rows?.map((r, i) => (
            <tr key={i}>
              <td>{r.particulars}</td>
              <td>{r.amount}</td>
            </tr>
          ))}

          <tr>
            <td><b>Total</b></td>
            <td><b>{data?.total}</b></td>
          </tr>
        </tbody>
      </table>

      <div className="row">
        <b>Reason:</b>
        <div>{data?.reason}</div>
      </div>

    </div>
  );
}
