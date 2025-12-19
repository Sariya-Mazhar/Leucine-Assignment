import { useEffect, useState } from "react";
import * as api from "../api/equipmentApi";
import EquipmentTable from "../components/EquipmentTable";
import EquipmentModal from "../components/EquipmentModal";

export default function Dashboard() {
  const [equipment, setEquipment] = useState([]);
  const [editing, setEditing] = useState(null);
  const [isAddOpen, setIsAddOpen] = useState(false);

  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortBy, setSortBy] = useState("name");

  const load = async () => {
    const res = await api.getEquipment();
    setEquipment(res.data);
  };

  useEffect(() => {
    load();
  }, []);

  const save = async (data) => {
    if (editing) {
      await api.updateEquipment(editing._id, data);
    } else {
      await api.addEquipment(data);
    }
    setEditing(null);
    setIsAddOpen(false);
    load();
  };

  const filteredData = equipment
    .filter((e) =>
      e.name.toLowerCase().includes(search.toLowerCase())
    )
    .filter((e) => typeFilter === "All" || e.type === typeFilter)
    .filter((e) => statusFilter === "All" || e.status === statusFilter)
    .sort((a, b) => {
      if (sortBy === "date") {
        return new Date(b.lastCleanedDate) - new Date(a.lastCleanedDate);
      }
      return a[sortBy].localeCompare(b[sortBy]);
    });

  return (
    <div className="container">
      <div id="about" className="about-section" >
  <h2>About CLEEN</h2>
  <p>
  CLEEN is a modern equipment tracking solution built for pharmaceutical manufacturing environments. It enables teams to monitor equipment status, maintenance, and cleaning history in real time, ensuring regulatory compliance, operational efficiency, and improved audit readiness across manufacturing operations.
  </p>
  </div>
  <div>
  <h1 className="title">CLEEN – Equipment Tracker</h1>

</div>
      {/* Top Bar */}
      <div className="top-bar">
        <button className="primary" onClick={() => setIsAddOpen(true)}>
          + Add Equipment
        </button>
      </div>

      <div id="tracker">
  {/* equipment tracker UI */}
</div>


      {/* Filters */}
      <div className="filters">
        <input
          placeholder="Search equipment..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select onChange={(e) => setTypeFilter(e.target.value)}>
          <option>All</option>
          <option>Machine</option>
          <option>Vessel</option>
          <option>Tank</option>
          <option>Mixer</option>
        </select>

        <select onChange={(e) => setStatusFilter(e.target.value)}>
          <option>All</option>
          <option>Active</option>
          <option>Inactive</option>
          <option>Under Maintenance</option>
        </select>

        <select onChange={(e) => setSortBy(e.target.value)}>
          <option value="name">Sort by Name</option>
          <option value="type">Sort by Type</option>
          <option value="date">Sort by Last Cleaned</option>
        </select>
      </div>

      <EquipmentTable
        data={filteredData}
        onEdit={setEditing}
        onDelete={async (id) => {
          await api.deleteEquipment(id);
          load();
        }}
      />

      {(editing || isAddOpen) && (
        <EquipmentModal
          editing={editing}
          onClose={() => {
            setEditing(null);
            setIsAddOpen(false);
          }}
          onSubmit={save}
        />
      )}
    </div>
  );
}
