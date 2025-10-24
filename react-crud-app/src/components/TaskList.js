import TaskItem from "./TaskItem";

function TaskList({ tasks, onEdit, onDelete }) {
  return (
    <ul style={{ listStyle: "none", padding: 0, marginTop: "30px" }}>
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}

export default TaskList;
