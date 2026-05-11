import TaskCard from "./TaskCard.jsx";

export default function Column({ title, status, tasks, setDraggedTaskId, moveTask }) {
  // FILTER TASKS
  const filteredTasks = tasks.filter((task) => task.status === status);

  // ALLOW DROP
  const handleDragOver = (e) => {
    e.preventDefault();
  };

  // DROP TASK
  const handleDrop = (e) => {
    e.preventDefault();
    moveTask(status);
  };

  return (
    <div
      className="column rounded-[1.5rem] border border-slate-200 bg-slate-50 p-4"
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      <h2 className="mb-4 text-lg font-semibold text-slate-900">{title}</h2>
      <div className="space-y-3">
        {filteredTasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            setDraggedTaskId={setDraggedTaskId}
          />
        ))}
      </div>
    </div>
  );
}
