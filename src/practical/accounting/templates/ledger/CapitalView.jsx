export default function CapitalView({ data }) {

  return (
    <div className="paper">

      <h2>Capital Account</h2>

      <table className="doc-table">

        <thead>
          <tr>
            <th>Date</th>
            <th>Particulars</th>
            <th>Debit (₹)</th>
            <th>Credit (₹)</th>
          </tr>
        </thead>

        <tbody>

          {/* NORMAL ROWS */}
          {data?.rows?.map((r,i)=>(
            <tr key={i}>
              <td>{r.date}</td>
              <td>{r.particulars}</td>
              <td>{r.debit}</td>
              <td>{r.credit}</td>
            </tr>
          ))}

          {/* BALANCE C/D */}
          <tr>
            <td></td>
            <td><b>Balance c/d</b></td>
            <td>{data?.balance?.debit}</td>
            <td>{data?.balance?.credit}</td>
          </tr>

          {/* TOTAL */}
          <tr>
            <td></td>
            <td><b>Total</b></td>
            <td>{data?.total}</td>
            <td>{data?.total}</td>
          </tr>

        </tbody>

      </table>

    </div>
  );
}
