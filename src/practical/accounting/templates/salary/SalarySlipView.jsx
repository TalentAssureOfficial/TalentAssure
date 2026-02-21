export default function SalarySlipView({ data }) {

  return (
    <div className="paper">

      <h2>Salary Slip</h2>

      <div className="row split">
        <div>Month: {data?.month}</div>
        <div>Employee: {data?.empName}</div>
        <div>Days: {data?.days}</div>
      </div>

      <table className="doc-table">
        <thead>
          <tr>
            <th>Salary Earned</th>
            <th>Amount</th>
            <th>Deduction</th>
            <th>Amount</th>
          </tr>
        </thead>

        <tbody>
          {data?.earnings?.map((e,i)=>(
            <tr key={i}>
              <td>{e.title}</td>
              <td>{e.amount}</td>
              <td>{data?.deductions[i]?.title}</td>
              <td>{data?.deductions[i]?.amount}</td>
            </tr>
          ))}

          <tr>
            <td><b>Total</b></td>
            <td><b>{data?.totalEarn}</b></td>
            <td><b>Total</b></td>
            <td><b>{data?.totalDed}</b></td>
          </tr>

          <tr>
            <td><b>Net Salary Paid</b></td>
            <td colSpan="3"><b>{data?.netSalary}</b></td>
          </tr>
        </tbody>
      </table>

    </div>
  );
}
