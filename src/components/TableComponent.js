import React from "react";

function TableComponent({ title, data }) {
  return (
    <div style={{
      background: "white",
      borderRadius: "10px",
      padding: "20px",
      boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
    }}>

      <h2 style={{
        marginBottom: "15px",
        color: "#34495e"
      }}>
        {title}
      </h2>

      <table style={{
        width: "100%",
        borderCollapse: "collapse"
      }}>
        <thead>
          <tr style={{ backgroundColor: "#2c3e50", color: "white" }}>
            {Object.keys(data[0]).map((key, index) => (
              <th key={index} style={{ padding: "10px" }}>{key}</th>
            ))}
          </tr>
        </thead>

        <tbody>
          {data.map((item, index) => (
            <tr key={index} style={{ textAlign: "center" }}>
              {Object.values(item).map((value, i) => (
                <td key={i} style={{
                  padding: "10px",
                  borderBottom: "1px solid #ddd"
                }}>
                  {value}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}

export default TableComponent;