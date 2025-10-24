function TaskItem({ task, onEdit, onDelete }) {
  return (
    <li
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        backgroundColor: "#fff",
        padding: "12px 15px",
        borderRadius: "8px",
        marginBottom: "10px",
        boxShadow: "0 2px 5px rgba(0,0,0,0.05)",
      }}
    >
      <span style={{ fontSize: "16px", color: "#333" }}>{task.title}</span>
      <div style={{ display: "flex", gap: "10px" }}>
        <button
          onClick={() => onEdit(task)}
          style={{
            backgroundColor: "#ffc107",
            border: "none",
            color: "#fff",
            padding: "6px 12px",
            borderRadius: "5px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(task.id)}
          style={{
            backgroundColor: "#dc3545",
            border: "none",
            color: "#fff",
            padding: "6px 12px",
            borderRadius: "5px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Delete
        </button>
      </div>
    </li>
  );
}

export default TaskItem;
