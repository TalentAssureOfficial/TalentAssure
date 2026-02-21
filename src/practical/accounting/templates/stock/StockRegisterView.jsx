export default function InventoryView({ data }) {

  const calcQty = (r) =>
    Number(r.inward || 0) - Number(r.outward || 0);

  const calcAmount = (r) =>
    calcQty(r) * Number(r.rate || 0);

  const getStatus = (r) => {
    if (!r.reorderLevel) return "";
    return calcQty(r) <= Number(r.reorderLevel)
      ? "LOW STOCK"
      : "OK";
  };

  return (
    <div className="paper">

      <h2>Inventory / Stock Register</h2>

      <div className="row split">
        <div>Company: {data?.company}</div>
        <div>Period: {data?.period}</div>
      </div>

      <table className="doc-table">
        <thead>
          <tr>
            <th>Product ID</th>
            <th>Product Name</th>
            <th>Inward</th>
            <th>Outward</th>
            <th>Qty In Stock</th>
            <th>Rate ₹</th>
            <th>Amount ₹</th>
            <th>Reorder Level</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {data?.rows?.map((r,i)=>(
            <tr key={i}>
              <td>{r.productId}</td>
              <td>{r.productName}</td>
              <td>{r.inward}</td>
              <td>{r.outward}</td>
              <td>{calcQty(r)}</td>
              <td>{r.rate}</td>
              <td>{calcAmount(r)}</td>
              <td>{r.reorderLevel}</td>
              <td>{getStatus(r)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="row split" style={{marginTop:20}}>
        <div>Prepared By: __________</div>
        <div>Checked By: __________</div>
      </div>

    </div>
  );
}
