export default function StockRegister({ onNext }) {
  return (
    <div className="paper">
      <h2>STOCK REGISTER</h2>

      <table>
        <thead>
          <tr>
            <th>Item</th>
            <th>Opening</th>
            <th>Purchase</th>
            <th>Sales</th>
            <th>Closing</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><input/></td>
            <td><input/></td>
            <td><input/></td>
            <td><input/></td>
            <td><input/></td>
          </tr>
        </tbody>
      </table>

      <button onClick={onNext}>Submit</button>
    </div>
  );
}
