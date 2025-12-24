import { Link } from "react-router-dom";
import { useTasks } from "../store/taskContext";
import { useEffect } from "react";

function Header() {
  const { darkMode, setDarkMode } = useTasks();

  // Apply dark mode manually to the <body>
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("bg-gray-900", "text-white");
      document.body.classList.remove("bg-white", "text-black");
    } else {
      document.body.classList.add("bg-white", "text-black");
      document.body.classList.remove("bg-gray-900", "text-white");
    }
  }, [darkMode]);

  return (
    <header className="flex justify-between items-center px-6 py-4 shadow-md">
      <h1 className="text-2xl font-bold">Task Tracker</h1>

      <div className="flex gap-4 items-center">
        <Link to="/" className="hover:underline">Home</Link>
        <Link to="/stats" className="hover:underline">Stats</Link>

        <button
          type="button"
          onClick={() => setDarkMode(!darkMode)}
          className="px-3 py-1 rounded bg-blue-500 text-white"
        >
          {darkMode ? "Light" : "Dark"}
        </button>
      </div>
    </header>
  );
}

export default Header;
