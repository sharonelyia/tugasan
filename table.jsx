import React from "react";

const TablePergerakan = () => {
  const data = [
    { nama: "Ahmad", status: "Dalam Tugas", lokasi: "Kuala Lumpur" },
    { nama: "Siti", status: "Selesai", lokasi: "Johor Bahru" },
    { nama: "Ali", status: "Belum Mula", lokasi: "Pulau Pinang" },
  ];

  return (
    <div style={{ padding: "40px", backgroundColor: "#B4CFEC", minHeight: "100vh" }}>
      <h1 style={{ textAlign: "center", marginBottom: "30px" }}>📋 Jadual Pergerakan Pekerja</h1>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          backgroundColor: "#fff",
          borderRadius: "10px",
          overflow: "hidden",
        }}
      >
        <thead style={{ backgroundColor: "#6ca6cd", color: "white" }}>
          <tr>
            <th style={thStyle}>Nama</th>
            <th style={thStyle}>Status</th>
            <th style={thStyle}>Lokasi</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item, index) => (
            <tr
              key={index}
              style={{
                backgroundColor: index % 2 === 0 ? "#f2f8fc" : "#ffffff",
                textAlign: "center",
              }}
            >
              <td style={tdStyle}>{item.nama}</td>
              <td style={tdStyle}>{item.status}</td>
              <td style={tdStyle}>{item.lokasi}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const thStyle = {
  padding: "12px",
  border: "1px solid #ddd",
  fontWeight: "bold",
};

const tdStyle = {
  padding: "12px",
  border: "1px solid #ddd",
};

export default TablePergerakan;
