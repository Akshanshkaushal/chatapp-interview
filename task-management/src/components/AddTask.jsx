import { useState } from "react";

export default function AddTask({ addTask }) {
  const [text, setText] = useState("");

  const handleAdd = () => {
    if (!text.trim()) return;
    addTask(text);
    setText("");
  };

  return (
    <div className="space-y-3">
     
      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium text-slate-700">Add task</label>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add task"
          className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-200"
        />
      </div>

      <button
        onClick={handleAdd}
        className="rounded-2xl bg-sky-600 px-5 py-3 text-sm font-semibold text-white hover:bg-sky-700"
      >
        Add
      </button>
    </div>
  );
}
