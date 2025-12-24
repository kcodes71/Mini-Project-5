import { useState } from "react";
import { useTasks } from "../store/taskContext";

function TaskInput() {
  const [text, setText] = useState("");
  const { setTasks } = useTasks();

  const addTask = () => {
    if (!text.trim()) return;

    setTasks(prev => [
      ...prev,
      { id: Date.now(), text, completed: false }
    ]);

    setText("");
  };

  return (
    <div className="flex gap-2 mb-4">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter a task"
        className="flex-1 border px-3 py-2 rounded"
      />
      <button
        type="button"
        onClick={addTask}
        className="bg-green-500 text-white px-4 py-2 rounded"
      >
        Add Task
      </button>
    </div>
  );
}

export default TaskInput;
