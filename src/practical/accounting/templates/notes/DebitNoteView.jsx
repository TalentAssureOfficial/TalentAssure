export default function DebitNoteView({ data }) {

  return (
    <div className="paper">

      <h2>Debit Note</h2>

      <div className="row split">
        <div>Debit Note No: {data?.meta?.no}</div>
        <div>Date: {data?.meta?.date}</div>
      </div>

      <div className="row">
        Supplier: {data?.meta?.supplier}
      </div>

      <table className="doc-table">
        <thead>
          <tr>
            <th>Particulars</th>
            <th>Amount (₹)</th>
          </tr>
        </thead>

        <tbody>
          {data?.rows?.map((r,i)=>(
            <tr key={i}>
              <td>{r.particular}</td>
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
        Reason: {data?.meta?.reason}
      </div>

    </div>
  );
}
