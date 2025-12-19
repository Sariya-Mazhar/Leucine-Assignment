import { useState } from "react";

export default function EquipmentModal({ editing, onClose, onSubmit }) {
  const [form, setForm] = useState(
    editing || {
      name: "",
      type: "Machine",
      status: "Active",
      lastCleanedDate: "",
    }
  );

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <div className="modal-header">
          <h3>{editing ? "Edit Equipment" : "Add Equipment"}</h3>
          <button onClick={onClose} className="cancel">✕</button>
        </div>

        <div className="modal-body">
          <input
            name="name"
            placeholder="Equipment Name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <select name="type" value={form.type} onChange={handleChange}>
            <option>Machine</option>
            <option>Vessel</option>
            <option>Tank</option>
            <option>Mixer</option>
          </select>

          <select name="status" value={form.status} onChange={handleChange}>
            <option>Active</option>
            <option>Inactive</option>
            <option>Under Maintenance</option>
          </select>

          <input
            type="date"
            name="lastCleanedDate"
            value={form.lastCleanedDate?.slice(0, 10)}
            onChange={handleChange}
            required
          />
        </div>

        <div className="modal-footer">
          <button className="secondary" onClick={onClose}>
            Cancel
          </button>
          <button className="primary" onClick={() => onSubmit(form)}>
            {editing ? "Save Changes" : "Add Equipment"}
          </button>
        </div>
      </div>
    </div>
  );
}
