export default function AttendanceView({ data }) {

  const calcTotalDays = (r) =>
    Number(r.present||0) +
    Number(r.absent||0) +
    Number(r.leave||0) +
    Number(r.halfDay||0);

  return (
    <div className="paper">

      <h2>Attendance Sheet</h2>

      <div className="row split">
        <div>Company: {data?.company}</div>
        <div>Month: {data?.month}</div>
      </div>

      <table className="doc-table">
        <thead>
          <tr>
            <th>Emp ID</th>
            <th>Employee Name</th>
            <th>Designation</th>
            <th>Total Days</th>
            <th>Present</th>
            <th>Absent</th>
            <th>Leave</th>
            <th>Half Day</th>
            <th>Overtime</th>
          </tr>
        </thead>

        <tbody>
          {data?.rows?.map((r,i)=>(
            <tr key={i}>
              <td>{r.empId}</td>
              <td>{r.empName}</td>
              <td>{r.designation}</td>
              <td>{calcTotalDays(r)}</td>
              <td>{r.present}</td>
              <td>{r.absent}</td>
              <td>{r.leave}</td>
              <td>{r.halfDay}</td>
              <td>{r.overtime}</td>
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
