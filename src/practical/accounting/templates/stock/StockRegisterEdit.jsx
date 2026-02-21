import { useRef } from "react";

export default function StockRegisterEdit({ data, onChange, onEdit }) {
  const initialValueRef = useRef("");

  const updateRow = (i, field, value) => {
    const rows = [...data.rows];
    rows[i][field] = value;
    onChange({ ...data, rows });
  };

  const track = (oldVal, newVal) => {
    if ((oldVal || "") !== (newVal || "")) {
      onEdit && onEdit(); // ✅ ONE meaningful edit
    }
  };

  return (
    <div className="paper">
      <h2 className="center">INVENTORY / STOCK REGISTER</h2>
      <h4 className="center">Period: {data.period || ""}</h4>

      <div className="row">
        <strong>Company (Details):</strong>
        <textarea
          value={data.company || ""}
          onFocus={() => (initialValueRef.current = data.company || "")}
          onChange={(e) =>
            onChange({ ...data, company: e.target.value })
          }
          onBlur={(e) => track(initialValueRef.current, e.target.value)}
        />
      </div>

      <table className="doc-table">
        <thead>
          <tr>
            <th>Product ID</th>
            <th>Product Name</th>
            <th>Inward Qty</th>
            <th>Outward Qty</th>
            <th>Qty in Stock</th>
            <th>Rate (₹)</th>
            <th>Amount (₹)</th>
            <th>Reorder Level</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {data.rows.map((r, i) => (
            <tr key={i}>
              {[
                "productId",
                "productName",
                "inward",
                "outward",
                "stock",
                "rate",
                "amount",
                "reorder",
              ].map((field) => (
                <td key={field}>
                  <input
                    value={r[field] || ""}
                    onFocus={() =>
                      (initialValueRef.current = r[field] || "")
                    }
                    onChange={(e) =>
                      updateRow(i, field, e.target.value)
                    }
                    onBlur={(e) =>
                      track(initialValueRef.current, e.target.value)
                    }
                  />
                </td>
              ))}

              <td>
                <select
                  value={r.status || ""}
                  onFocus={() =>
                    (initialValueRef.current = r.status || "")
                  }
                  onChange={(e) =>
                    updateRow(i, "status", e.target.value)
                  }
                  onBlur={(e) =>
                    track(initialValueRef.current, e.target.value)
                  }
                >
                  <option value="">Select</option>
                  <option value="OK">OK</option>
                  <option value="LOW STOCK">Low Stock</option>
                  <option value="OUT OF STOCK">Out of Stock</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="row split">
        <div>
          <label>Prepared By:</label>
          <input
            value={data.preparedBy || ""}
            onFocus={() =>
              (initialValueRef.current = data.preparedBy || "")
            }
            onChange={(e) =>
              onChange({ ...data, preparedBy: e.target.value })
            }
            onBlur={(e) => track(initialValueRef.current, e.target.value)}
          />
        </div>

        <div>
          <label>Checked By:</label>
          <input
            value={data.checkedBy || ""}
            onFocus={() =>
              (initialValueRef.current = data.checkedBy || "")
            }
            onChange={(e) =>
              onChange({ ...data, checkedBy: e.target.value })
            }
            onBlur={(e) => track(initialValueRef.current, e.target.value)}
          />
        </div>
      </div>

      <div className="row">
        <label>Date:</label>
        <input
          type="date"
          value={data.date || ""}
          onFocus={() => (initialValueRef.current = data.date || "")}
          onChange={(e) =>
            onChange({ ...data, date: e.target.value })
          }
          onBlur={(e) => track(initialValueRef.current, e.target.value)}
        />
      </div>
    </div>
  );
}
