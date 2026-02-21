export default function ExportInvoice({ onNext }) {
  return (
    <div className="workspace">
      <h2>Export Invoice</h2>

      <input placeholder="Company Name" />
      <input placeholder="Buyer Name" />
      <input placeholder="Invoice No" />
      <input placeholder="Date" />

      <table className="table">
        <thead>
          <tr>
            <th>Item</th>
            <th>Qty</th>
            <th>Rate</th>
            <th>Amount</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><input /></td>
            <td><input /></td>
            <td><input /></td>
            <td><input /></td>
          </tr>
        </tbody>
      </table>

      <h3>Total: ______</h3>

      <button onClick={onNext}>Next</button>
    </div>
  );
}
