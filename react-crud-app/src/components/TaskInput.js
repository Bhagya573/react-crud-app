function TaskInput({ taskText, setTaskText, onAddOrUpdate, editTask }) {
  return (
    <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
      <input
        type="text"
        value={taskText}
        onChange={(e) => setTaskText(e.target.value)}
        placeholder="Enter task..."
        style={{
          flex: 1,
          padding: "10px 15px",
          borderRadius: "5px",
          border: "1px solid #ccc",
          fontSize: "16px",
          outline: "none",
        }}
      />
      <button
        onClick={onAddOrUpdate}
        style={{
          padding: "10px 20px",
          backgroundColor: editTask ? "#ffc107" : "#007bff",
          color: "#fff",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
          fontWeight: "bold",
        }}
      >
        {editTask ? "Update" : "Add"}
      </button>
    </div>
  );
}

export default TaskInput;
