import { useState } from "react";

function App() {
  const [nama, setNama] = useState("");
  const [lokasi, setLokasi] = useState("");
  const [masa, setMasa] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("nama", nama);
    formData.append("lokasi", lokasi);
    formData.append("masa", masa);

    const response = await fetch("http://localhost/tugasan_pergerakkan/add_pergerakkan.php", {
      method: "POST",
      body: formData,
    });

    const result = await response.json();
    console.log(result);

    alert(result.message);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Tambah Pergerakkan</h2>
      <form onSubmit={handleSubmit}>
        <label>Nama:</label><br />
        <input type="text" value={nama} onChange={(e) => setNama(e.target.value)} /><br /><br />

        <label>Lokasi:</label><br />
        <input type="text" value={lokasi} onChange={(e) => setLokasi(e.target.value)} /><br /><br />

        <label>Masa:</label><br />
        <input type="datetime-local" value={masa} onChange={(e) => setMasa(e.target.value)} /><br /><br />

        <button type="submit">Tambah</button>
      </form>
    </div>
  );
}

export default App;
