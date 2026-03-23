import "./../styles/global.css";

export default function TaskCard({ task, onToggle }) {
  return (
    <div className="task-card">
      <div>
        <h3>{task.title}</h3>
        <p>{task.category}</p>
      </div>

      <button onClick={() => onToggle(task.id)}>
        {task.completed ? "✅ Done" : "❌ Pending"}
      </button>
    </div>
  );
}