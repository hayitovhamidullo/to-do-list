import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import "./App.css";

function App() {
  const [todo, setTodo] = useState(
    localStorage.getItem("TodoList")
      ? JSON.parse(localStorage.getItem("TodoList"))
      : []
  );

  const toatdelet = (id) => {
    toast((t) => (
        <div className="flex flex-col gap-3">
          <h2 className="font-semibold">Ma'lumotlarni o'chirmoqchimisiz?</h2>
          <div className="flex gap-3 justify-end">
            <button
              onClick={() => {
                toast.dismiss(t.id);
                deletid(id);
              }}
              className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
            >
              Ha
            </button>
            <button
              onClick={() => toast.dismiss(t.id)}
              className="px-3 py-1 bg-gray-500 text-white rounded hover:bg-gray-600"
            >
              Yo'q
            </button>
          </div>
        </div>
      ),
    );
  };

  const notify = () => {
    toast.success("Malumot saqlandi!");
  };
  const deletnotify = () => {
    toast.success("Malumot tozalandi!");
  };
  const etidnotify = () => {
    toast.success("Malumot o'zgartirildi!");
  };

  const saveLocalStorage = (items) => {
    localStorage.setItem("TodoList", JSON.stringify(items));
  };

  const deletid = (id) => {
    const updated = todo.filter((item) => item.id !== id);
    setTodo(updated);
    saveLocalStorage(updated);
    toast.success("Ma'lumot o'chirildi!");
  };

  const deleteTodo = (id) => {
    toatdelet(id);
  };

  const addTodo = (task) => {
    const newTodo = {
      id: Date.now(),
      task,
    };
    const updated = [newTodo, ...todo];
    setTodo(updated);
    saveLocalStorage(updated);
  };

  const editTodo = (id, newTask) => {
    const updated = todo.map((item) =>
      item.id === id ? { ...item, task: newTask } : item
    );
    setTodo(updated);
    saveLocalStorage(updated);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-start bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-6">
      <div>
        <Toaster />
      </div>

      <div className="w-full max-w-md bg-white/90 backdrop-blur-md shadow-2xl rounded-2xl p-6 mt-10">
        <h1 className="text-3xl font-extrabold text-center text-indigo-600 mb-6">
          📝 My To-Do List
        </h1>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            const task = e.target.elements.task.value.trim();
            if (task) {
              addTodo(task);
              e.target.reset();
            }
          }}
          className="flex items-center justify-center mb-6"
        >
          <input
            type="text"
            name="task"
            className="w-full border-2 border-indigo-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
            placeholder="Type your task..."
          />
          <button
            type="submit"
            onClick={notify}
            className="ml-2 px-4 py-2 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition"
          >
            Add
          </button>
          <button
            type="button"
            onClick={() => {
              setTodo([]);
              saveLocalStorage([]);
              localStorage.removeItem("TodoList");
              deletnotify();
            }}
            className="ml-2 px-4 py-2 bg-gray-200 text-gray-700 font-semibold rounded-lg hover:bg-gray-300 transition"
          >
            Clear
          </button>
        </form>

        <ul className="space-y-3">
          {todo.length === 0 ? (
            <li className="text-center text-gray-500">No tasks yet ✨</li>
          ) : (
            todo.map((item) => (
              <li
                key={item.id}
                className="flex justify-between items-center bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 rounded-xl p-3 shadow-sm transition"
              >
                <span className="text-gray-800 font-medium">{item.task}</span>
                <div className="flex space-x-2">
                  <button
                    onClick={() => {
                      const newTask = prompt("Edit task:", item.task);
                      if (newTask) editTodo(item.id, newTask);
                      etidnotify();
                    }}
                    className="text-blue-600 hover:text-blue-800 font-semibold transition"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => deleteTodo(item.id)}
                    className="text-red-600 hover:text-red-800 font-semibold transition"
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))
          )}
        </ul>
      </div>
      <footer className="text-white text-sm mt-6 opacity-70">
        © {new Date().getFullYear()} Made with ❤️ by Hamidullah
      </footer>
    </div>
  );
}

export default App;
