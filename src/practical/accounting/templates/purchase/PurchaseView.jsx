export default function PurchaseView({ data }) {

  const taxable = data?.rows?.reduce(
    (s,r)=>s + Number(r.amount||0),0
  );

  const cgst = taxable * 0.09;
  const sgst = taxable * 0.09;
  const total = taxable + cgst + sgst;

  return (
    <div className="paper">

      <h2>Purchase Invoice</h2>

      <p>Seller: {data?.seller}</p>
      <p>Buyer: {data?.buyer}</p>

      <table className="doc-table">
        <thead>
          <tr>
            <th>S.No</th>
            <th>Description</th>
            <th>Batch</th>
            <th>Mfg</th>
            <th>Exp</th>
            <th>Qty</th>
            <th>Rate</th>
            <th>Tax%</th>
            <th>Amount</th>
          </tr>
        </thead>

        <tbody>
          {data?.rows?.map((r,i)=>(
            <tr key={i}>
              <td>{i+1}</td>
              <td>{r.desc}</td>
              <td>{r.batch}</td>
              <td>{r.mfg}</td>
              <td>{r.exp}</td>
              <td>{r.qty}</td>
              <td>{r.rate}</td>
              <td>{r.tax}</td>
              <td>{r.amount}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="summary">
        <p>Taxable Value : {taxable}</p>
        <p>CGST @9% : {cgst}</p>
        <p>SGST @9% : {sgst}</p>
        <p><b>Total Invoice Value : {total}</b></p>
      </div>

    </div>
  );
}
