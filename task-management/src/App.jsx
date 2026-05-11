import { useState } from "react";
import AddTask from "./components/AddTask";
import Column from "./components/Column";

export default function App() {
  // MAIN STATE
  const [tasks, setTasks] = useState([]);

  // STORE CURRENT DRAGGED TASK
  const [draggedTaskId, setDraggedTaskId] = useState(null);

  // ADD TASK
  const addTask = (text) => {

    const newTask = {
      id: Date.now(),
      text,
      status: "todo",
    };

    setTasks((prev) => [...prev, newTask]); //append
  };

  // MOVE TASK
  const moveTask = (newStatus) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === draggedTaskId
          ? { ...task, status: newStatus } //modify
          : task
      )
    );
  };

  return (
    <div className="app">
      <h1>Task Manager</h1>

      <AddTask addTask={addTask} />

      <div className="board">
        <Column
          title="Todo"
          status="todo"
          tasks={tasks}
          setDraggedTaskId={setDraggedTaskId}
          moveTask={moveTask}
        />

        <Column
          title="In Progress"
          status="progress"
          tasks={tasks}
          setDraggedTaskId={setDraggedTaskId}
          moveTask={moveTask}
        />

        <Column
          title="Done"
          status="done"
          tasks={tasks}
          setDraggedTaskId={setDraggedTaskId}
          moveTask={moveTask}
        />
      </div>
    </div>
  );
}