import { useState, useEffect } from "react";
import "../../../../styles/practical.css";

export default function AttendanceEdit({ data, onChange }) {

  const [company, setCompany] = useState(data?.company || "");
  const [month, setMonth] = useState(data?.month || "");

  const [rows, setRows] = useState(
    data?.rows || [
      {
        empId: "",
        empName: "",
        designation: "",
        present: "",
        absent: "",
        leave: "",
        halfDay: "",
        overtime: ""
      }
    ]
  );

  const updateRow = (i, field, value) => {
    const copy = [...rows];
    copy[i][field] = value;
    setRows(copy);
  };

  const addRow = () => {
    setRows([
      ...rows,
      {
        empId: "",
        empName: "",
        designation: "",
        present: "",
        absent: "",
        leave: "",
        halfDay: "",
        overtime: ""
      }
    ]);
  };

  const calcTotalDays = (r) =>
    Number(r.present||0) +
    Number(r.absent||0) +
    Number(r.leave||0) +
    Number(r.halfDay||0);

  useEffect(() => {
    onChange({ company, month, rows });
  }, [company, month, rows]);

  return (
    <div className="paper">

      <h2>Attendance Sheet</h2>

      <div className="row split">
        <div>
          Company Details:
         <input value={company || ""}
            onChange={(e)=>setCompany(e.target.value)}
          />
        </div>

        <div>
          Month:
         <input value={month || ""}
            onChange={(e)=>setMonth(e.target.value)}
          />
        </div>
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
          {rows.map((r,i)=>(
            <tr key={i}>
              <td><input value={r.empId || ""}
                onChange={(e)=>updateRow(i,"empId",e.target.value)} /></td>

              <td><input value={r.empName || ""}
                onChange={(e)=>updateRow(i,"empName",e.target.value)} /></td>

              <td><input value={r.designation || ""}
                onChange={(e)=>updateRow(i,"designation",e.target.value)} /></td>

              <td>{calcTotalDays(r)}</td>

              <td><input type="number" value={r.present || ""}
                onChange={(e)=>updateRow(i,"present",e.target.value)} /></td>

              <td><input type="number" value={r.absent || ""}
                onChange={(e)=>updateRow(i,"absent",e.target.value)} /></td>

              <td><input type="number" value={r.leave || ""}
                onChange={(e)=>updateRow(i,"leave",e.target.value)} /></td>

              <td><input type="number" value={r.halfDay || ""}
                onChange={(e)=>updateRow(i,"halfDay",e.target.value)} /></td>

              <td><input value={r.overtime || ""}
                onChange={(e)=>updateRow(i,"overtime",e.target.value)} /></td>
            </tr>
          ))}
        </tbody>
      </table>

      <button className="save-btn" onClick={addRow}>
        ➕ Add Employee
      </button>

      <div className="row split" style={{marginTop:20}}>
        <div>Prepared By: __________</div>
        <div>Checked By: __________</div>
      </div>

    </div>
  );
}
