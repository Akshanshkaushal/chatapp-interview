export default function TaskCard({ task, setDraggedTaskId }) {
  
  const handleDragStart = () => {
    setDraggedTaskId(task.id);
  };

  return (
    <div
      draggable="true"
      onDragStart={handleDragStart}
      className="rounded-3xl border border-slate-200 bg-white px-4 py-3 shadow-sm"
    >
      <p className="text-sm font-medium text-slate-900">{task.text}</p>
    </div>
  );
}
