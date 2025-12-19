import { useState } from "react";

const initialState = {
  name: "",
  type: "Machine",
  status: "Active",
  lastCleanedDate: "",
};

export default function EquipmentForm({ onSubmit, editing }) {
  const [form, setForm] = useState(editing || initialState);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  return (
    <form className="card" onSubmit={(e) => {
      e.preventDefault();
      onSubmit(form);
      setForm(initialState);
    }}>
      <h3>{editing ? "Edit" : "Add"} Equipment</h3>

      <input name="name" placeholder="Equipment Name" required onChange={handleChange} value={form.name} />

      <select name="type" onChange={handleChange} value={form.type}>
        <option>Machine</option>
        <option>Vessel</option>
        <option>Tank</option>
        <option>Mixer</option>
      </select>

      <select name="status" onChange={handleChange} value={form.status}>
        <option>Active</option>
        <option>Inactive</option>
        <option>Under Maintenance</option>
      </select>

      <input type="date" name="lastCleanedDate" required onChange={handleChange} value={form.lastCleanedDate} />

      <button className="primary">Save</button>
    </form>
  );
}
