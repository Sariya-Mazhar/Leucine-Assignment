export default function EquipmentTable({ data, onEdit, onDelete }) {
    return (
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Type</th>
              <th>Status</th>
              <th>Last Cleaned</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {data.map((e) => (
              <tr key={e._id}>
                <td>{e.name}</td>
                <td>{e.type}</td>
                <td>
                  <span className={`badge ${e.status.replace(" ", "")}`}>
                    {e.status}
                  </span>
                </td>
                <td>{new Date(e.lastCleanedDate).toLocaleDateString()}</td>
                <td>
                  <button className="btn" onClick={() => onEdit(e)}>Edit</button>
                  
                  <button className="danger" onClick={() => onDelete(e._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
  