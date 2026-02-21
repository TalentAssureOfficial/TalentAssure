export default function ContraView({ data }) {

  const totalDebit = data?.rows?.reduce(
    (s,r)=>s + Number(r.debit||0),0
  );

  const totalCredit = data?.rows?.reduce(
    (s,r)=>s + Number(r.credit||0),0
  );

  return (
    <div className="paper">

      <h2>Contra Voucher</h2>

      <p>
        Voucher No: {data?.voucherNo} |
        Date: {data?.date}
      </p>

      <p>Entry Type: {data?.entryType}</p>

      <table className="doc-table">
        <thead>
          <tr>
            <th>Particulars</th>
            <th>Debit (₹)</th>
            <th>Credit (₹)</th>
          </tr>
        </thead>

        <tbody>
          {data?.rows?.map((r,i)=>(
            <tr key={i}>
              <td>{r.particulars}</td>
              <td>{r.debit}</td>
              <td>{r.credit}</td>
            </tr>
          ))}

          <tr>
            <td><b>Total</b></td>
            <td><b>{totalDebit}</b></td>
            <td><b>{totalCredit}</b></td>
          </tr>
        </tbody>
      </table>

      <p><b>Narration:</b> {data?.narration}</p>

    </div>
  );
}
