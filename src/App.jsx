import "./App.css";
import TablePergerakkan from "./TablePergerakkan";

function App() {
  return (
    <div className="dashboard-container">

      <h1>Task Organizer Dashboard</h1>

      <div className="card">
        <h2>Task Summary</h2>
        <p style={{ fontSize: "18px", fontWeight: "500" }}>Total Tasks: 3</p>

        <div className="summary-boxes">
          <div className="summary-item">Pending: 2</div>
          <div className="summary-item">Selesai: 1</div>
          <div className="summary-item">KIV: 0</div>
        </div>
      </div>

      <div className="section-title">Add New Task</div>

      <div className="card add-task-section">
        <input type="text" placeholder="Task name" />
        <select>
          <option value="Pending">Pending</option>
          <option value="Selesai">Selesai</option>
        </select>
        <button className="btn-add">Add</button>

        <table className="table-task">
          <thead>
            <tr>
              <th>ID</th>
              <th>Task</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>4</td>
              <td>ladang durian</td>
              <td>Pending</td>
              <td><button className="btn-delete">Padam</button></td>
            </tr>
            <tr>
              <td>2</td>
              <td>ss</td>
              <td>Selesai</td>
              <td><button className="btn-delete">Padam</button></td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* 🔥 MASUKKAN TABLE PERGERAKKAN DI SINI */}
      <div className="section-title">Table Pergerakkan</div>
      <TablePergerakkan />

    </div>
  );
}

export default App;
