import { useState } from "react";
import TaskCard from "../components/TaskCard";
import { isTaskForToday } from "../utils/taskUtils";

const initialTasks = [
  {
    id: 1,
    title: "Exercise",
    category: "Health",
    frequency: "daily",
    completed: false,
  },
  {
    id: 2,
    title: "Take Tablets",
    category: "Health",
    frequency: "daily",
    completed: false,
  },
  {
    id: 3,
    title: "Wash Clothes",
    category: "Life",
    frequency: "weekly",
    days: [0], // Sunday
    completed: false,
  },
  {
    id: 4,
    title: "Reading Novel",
    category: "Learning",
    frequency: "daily",
    completed: false,
  },
  {
    id: 5,
    title: "PS5 Gaming",
    category: "Fun",
    frequency: "weekly",
    days: [6], // Saturday
    completed: false,
  },
];

export default function Dashboard() {
  const [tasks, setTasks] = useState(initialTasks);

  const todayTasks = tasks.filter(isTaskForToday);

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  return (
    <div className="container">
      <h1>🔥 Life Dashboard</h1>

      {todayTasks.length === 0 ? (
        <p>No tasks for today 🎉</p>
      ) : (
        todayTasks.map((task) => (
          <TaskCard key={task.id} task={task} onToggle={toggleTask} />
        ))
      )}
    </div>
  );
}