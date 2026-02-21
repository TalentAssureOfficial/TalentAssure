import { useState, useEffect } from "react";
import "../../../../styles/practical.css";

export default function SalarySlipEdit({ data, onChange }) {

  const [month, setMonth] = useState(data?.month || "");
  const [empName, setEmpName] = useState(data?.empName || "");
  const [days, setDays] = useState(data?.days || "");

  const [earnings, setEarnings] = useState(
    data?.earnings || [
      { title: "Basic Salary", amount: "" },
      { title: "Over Time", amount: "" },
      { title: "Bus Fare", amount: "" },
      { title: "Others", amount: "" }
    ]
  );

  const [deductions, setDeductions] = useState(
    data?.deductions || [
      { title: "Advance", amount: "" },
      { title: "Loan", amount: "" },
      { title: "Provident Fund", amount: "" },
      { title: "ESIC", amount: "" },
      { title: "Professional Tax", amount: "" },
      { title: "Labour Welfare Tax", amount: "" }
    ]
  );

  const addEarningRow = () =>
    setEarnings([...earnings, { title: "", amount: "" }]);

  const addDeductionRow = () =>
    setDeductions([...deductions, { title: "", amount: "" }]);

  const sum = (arr) =>
    arr.reduce((s, r) => s + Number(r.amount || 0), 0);

  const totalEarn = sum(earnings);
  const totalDed = sum(deductions);
  const netSalary = totalEarn - totalDed;

  useEffect(() => {
    onChange({
      month,
      empName,
      days,
      earnings,
      deductions,
      totalEarn,
      totalDed,
      netSalary
    });
  }, [month, empName, days, earnings, deductions]);

  return (
    <div className="paper">

      <h2>Salary Slip</h2>

      <div className="row split">
        <div>
          Month:
          <input value={month || ""}
            onChange={(e)=>setMonth(e.target.value)} />
        </div>

        <div>
          Employee Name:
          <input value={empName || ""}
            onChange={(e)=>setEmpName(e.target.value)} />
        </div>

        <div>
          No. of Days:
          <input value={days || ""}
            onChange={(e)=>setDays(e.target.value)} />
        </div>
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
          {earnings.map((e,i)=>(
            <tr key={i}>
              <td>
                <input
               value={e.title || ""}
                  onChange={(ev)=>{
                    const t=[...earnings];
                    t[i].title=ev.target.value;
                    setEarnings(t);
                  }}
                />
              </td>

              <td>
                <input
                  type="number"
                  value={e.amount || ""}
                  onChange={(ev)=>{
                    const t=[...earnings];
                    t[i].amount=ev.target.value;
                    setEarnings(t);
                  }}
                />
              </td>

              <td>
                {deductions[i] &&
                  <input
                    value={deductions[i].title || ""}
                    onChange={(ev)=>{
                      const t=[...deductions];
                      t[i].title=ev.target.value;
                      setDeductions(t);
                    }}
                  />
                }
              </td>

              <td>
                {deductions[i] &&
                  <input
                    type="number"
                   value={deductions[i].amount || ""}
                    onChange={(ev)=>{
                      const t=[...deductions];
                      t[i].amount=ev.target.value;
                      setDeductions(t);
                    }}
                  />
                }
              </td>
            </tr>
          ))}

          <tr>
            <td><b>Total</b></td>
            <td><b>{totalEarn}</b></td>
            <td><b>Total</b></td>
            <td><b>{totalDed}</b></td>
          </tr>

          <tr>
            <td><b>Net Salary Paid</b></td>
            <td colSpan="3"><b>{netSalary}</b></td>
          </tr>
        </tbody>
      </table>

      <button className="save-btn" onClick={addEarningRow}>
        ➕ Add Row
      </button>

      <button className="save-btn" onClick={addDeductionRow}>
        ➕ Add Deduction Row
      </button>

    </div>
  );
}
