import React from "react";

const TableEdit = ({ rows, setRows, columns, onAutoCalc }) => {

  const handleChange = (index, field, value) => {
    const updated = [...rows];
    updated[index][field] = value;

    if(onAutoCalc){
      onAutoCalc(updated);
    }

    setRows(updated);
  };

  const addRow = () => {
    setRows([...rows, {}]);
  };

  return (
    <>
      <table border="1">
        <thead>
          <tr>
            {columns.map((c) => (
              <th key={c}>{c}</th>
            ))}
          </tr>
        </thead>

        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              {columns.map((col) => (
                <td key={col}>
                  <input
                    value={row[col] || ""}
                    onChange={(e) =>
                      handleChange(i, col, e.target.value)
                    }
                  />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      <button onClick={addRow}>Add Row</button>
    </>
  );
};

export default TableEdit;
