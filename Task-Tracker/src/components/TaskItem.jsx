import { useTasks } from "../store/taskContext";

function TaskItem({ task }) {
  const { tasks, setTasks } = useTasks();

  const toggleComplete = () => {
    setTasks(tasks.map(t =>
      t.id === task.id ? { ...t, completed: !t.completed } : t
    ));
  };

  const deleteTask = () => {
    setTasks(tasks.filter(t => t.id !== task.id));
  };

  return (
    <li className={`flex items-center justify-between p-3 rounded mb-2
  ${document.body.classList.contains('bg-gray-900') ? 'bg-gray-700 text-white' : 'bg-gray-200 text-black'}`}>
  <div className="flex items-center gap-2">
    <input type="checkbox" checked={task.completed} onChange={toggleComplete} />
    <span className={task.completed ? "line-through text-gray-400" : ""}>
      {task.text}
    </span>
  </div>
  <button
    onClick={deleteTask}
    className="bg-red-500 text-white px-2 py-1 rounded"
  >
    Delete
  </button>
</li>

  );
}

export default TaskItem;
