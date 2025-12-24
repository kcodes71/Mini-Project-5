import { useTasks } from "../store/taskContext";
import TaskItem from "./TaskItem";

function TaskList() {
  const { tasks } = useTasks();

  return (
    <ul>
      {tasks.map(task => (
        <TaskItem key={task.id} task={task} />
      ))}
    </ul>
  );
}

export default TaskList;
