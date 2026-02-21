export default function AttendanceSheet({ onNext }) {
  return (
    <div className="workspace">
      <h2>Attendance Sheet</h2>

      <table className="table">
        <thead>
          <tr>
            <th>Employee Name</th>
            <th>Present Days</th>
            <th>Absent Days</th>
            <th>Total Days</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><input placeholder="Name" /></td>
            <td><input type="number" /></td>
            <td><input type="number" /></td>
            <td><input type="number" /></td>
          </tr>
        </tbody>
      </table>

      <button onClick={onNext}>Next</button>
    </div>
  );
}
