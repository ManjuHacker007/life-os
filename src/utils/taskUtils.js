export function isTaskForToday(task) {
  const today = new Date().getDay(); // 0 = Sunday

  if (task.frequency === "daily") return true;

  if (task.frequency === "weekly") {
    return task.days.includes(today);
  }

  if (task.frequency === "monthly") {
    const date = new Date().getDate();
    return task.date === date;
  }

  return false;
}