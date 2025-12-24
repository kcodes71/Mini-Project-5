import TaskInput from "../components/TaskInput";
import TaskList from "../components/TaskList";

function Home() {
  return (
    <div className="max-w-xl mx-auto p-4 min-h-screen ">
      <TaskInput />
      <TaskList />
    </div>
  );
}

export default Home;
