export default function SalarySlip({ onNext }) {
  return (
    <div className="workspace">
      <h2>Salary Slip</h2>

      <input placeholder="Employee Name" />
      <input placeholder="Month" />

      <h4>Earnings</h4>
      <input placeholder="Basic Salary" />
      <input placeholder="HRA" />
      <input placeholder="Allowance" />

      <h4>Deductions</h4>
      <input placeholder="PF" />
      <input placeholder="ESI" />

      <h3>Net Salary: ______</h3>

      <button onClick={onNext}>Next</button>
    </div>
  );
}
