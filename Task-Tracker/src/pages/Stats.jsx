import { useTasks } from "../store/taskContext";

function Stats() {
  const { tasks } = useTasks();

  const completed = tasks.filter(t => t.completed).length;
  const remaining = tasks.length - completed;

  return (
    <div className="max-w-xl mx-auto p-4 border  bg-linear-to-b from-purple-600 to-purple-300 mt-5 rounded-md shadow-md">
      <h2 className="text-xl font-bold mb-4">Task Statistics</h2>
      <p>Total Tasks: {tasks.length}</p>
      <p>Completed Tasks: {completed}</p>
      <p>Remaining Tasks: {remaining}</p>
    </div>
  );
}

export default Stats;
