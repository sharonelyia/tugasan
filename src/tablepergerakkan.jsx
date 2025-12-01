import React, { useState, useEffect } from "react";

function TablePergerakkan() {
  const [nama, setNama] = useState("");
  const [status, setStatus] = useState("");
  const [lokasi, setLokasi] = useState("");
  const [tarikh, setTarikh] = useState("");
  const [senarai, setSenarai] = useState([]);

  // 🔧 STYLE INPUT (Fix white page)
  const inputStyle = {
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #aac4e0",
    width: "200px",
    fontSize: "14px",
  };

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const response = await fetch(
        "http://localhost/tugasan_pergerakkan/get_pergerakkan.php"
      );
      const result = await response.json();

      if (Array.isArray(result)) {
        setSenarai(result);
      } else {
        console.error("Unexpected response:", result);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
      alert("Gagal memuatkan data daripada pangkalan data.");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!nama || !status || !lokasi || !tarikh) {
      alert("⚠️ Sila isi semua ruangan!");
      return;
    }

    const data = { nama, status, lokasi, tarikh };

    try {
      const response = await fetch(
        "http://localhost/tugasan_pergerakkan/add_pergerakkan.php",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        }
      );

      const result = await response.json();

      if (result.success) {
        alert("✅ Data berjaya disimpan!");
        fetchData();
        setNama("");
        setStatus("");
        setLokasi("");
        setTarikh("");
      } else {
        alert("❌ Gagal simpan: " + result.message);
      }
    } catch (error) {
      console.error("Error:", error);
      alert("⚠️ Ralat sambungan ke server!");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Adakah anda pasti mahu padam rekod ini?")) return;

    try {
      const response = await fetch(
        "http://localhost/tugasan_pergerakkan/delete_pergerakkan.php",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id }),
        }
      );

      const result = await response.json();

      if (result.success) {
        alert("Rekod berjaya dipadam!");
        fetchData();
      } else {
        alert("Gagal padam: " + result.message);
      }
    } catch (error) {
      console.error("Ralat sambungan:", error);
      alert("Ralat sambungan ke server!");
    }
  };

  return (
    <div
      style={{
        background: "white",
        padding: "20px",
        borderRadius: "10px",
        marginBottom: "50px",
        border: "1px solid #d0d7e3",
      }}
    >
      <h2 style={{ color: "#003366" }}>📋 Rekod Pergerakkan Pekerja</h2>

      {/* --------------- FORM TAMBAH DATA ---------------- */}
      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          gap: "10px",
          marginBottom: "20px",
          flexWrap: "wrap",
        }}
      >
        <input
          type="text"
          placeholder="Nama"
          value={nama}
          onChange={(e) => setNama(e.target.value)}
          style={inputStyle}
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          style={inputStyle}
        >
          <option value="">Pilih Status</option>
          <option value="Dalam Tugas">Dalam Tugas</option>
          <option value="Selesai">Selesai</option>
          <option value="Kursus">Kursus</option>
          <option value="Cuti">Cuti</option>
        </select>

        <input
          type="text"
          placeholder="Lokasi"
          value={lokasi}
          onChange={(e) => setLokasi(e.target.value)}
          style={inputStyle}
        />

        <input
          type="date"
          value={tarikh}
          onChange={(e) => setTarikh(e.target.value)}
          style={inputStyle}
        />

        <button
          type="submit"
          style={{
            padding: "10px 20px",
            background: "#4a89dc",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Simpan
        </button>
      </form>

      {/* --------------- TABLE ---------------- */}
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          background: "white",
        }}
      >
        <thead>
          <tr style={{ background: "#b4cfec" }}>
            <th style={thStyle}>ID</th>
            <th style={thStyle}>Nama</th>
            <th style={thStyle}>Status</th>
            <th style={thStyle}>Lokasi</th>
            <th style={thStyle}>Tarikh</th>
            <th style={thStyle}>Action</th>
          </tr>
        </thead>

        <tbody>
          {senarai.map((row) => (
            <tr key={row.id}>
              <td style={tdStyle}>{row.id}</td>
              <td style={tdStyle}>{row.nama}</td>
              <td style={tdStyle}>{row.status}</td>
              <td style={tdStyle}>{row.lokasi}</td>
              <td style={tdStyle}>{row.tarikh}</td>
              <td style={tdStyle}>
                <button
                  onClick={() => handleDelete(row.id)}
                  style={{
                    padding: "5px 10px",
                    background: "red",
                    color: "white",
                    borderRadius: "5px",
                    border: "none",
                    cursor: "pointer",
                  }}
                >
                  Padam
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const thStyle = {
  padding: "10px",
  textAlign: "left",
  borderBottom: "2px solid #ccc",
};

const tdStyle = {
  padding: "10px",
  borderBottom: "1px solid #ddd",
};

export default TablePergerakkan;
