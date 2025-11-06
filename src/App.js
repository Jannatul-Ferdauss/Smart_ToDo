import React, { useState, useEffect } from "react";
import { db } from "./firebase";
import {
  collection,
  addDoc,
  deleteDoc,
  doc,
  onSnapshot,
  updateDoc,
  serverTimestamp,
  orderBy,
  query,
} from "firebase/firestore";

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [category, setCategory] = useState("");
  const [dueDate, setDueDate] = useState("");

  // 🔁 Real-time listener for tasks (auto updates)
  useEffect(() => {
    const q = query(collection(db, "tasks"), orderBy("timestamp", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const updatedTasks = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setTasks(updatedTasks);
    });
    return () => unsubscribe();
  }, []);

  // ➕ Add new task
  const addTask = async (e) => {
    e.preventDefault();
    if (newTask.trim() === "") return;
    await addDoc(collection(db, "tasks"), {
      text: newTask,
      category,
      dueDate,
      completed: false,
      timestamp: serverTimestamp(),
    });
    setNewTask("");
    setCategory("");
    setDueDate("");
  };

  // ✅ Toggle completion
  const toggleTask = async (id, currentStatus) => {
    await updateDoc(doc(db, "tasks", id), {
      completed: !currentStatus,
    });
  };

  // ❌ Delete task
  const deleteTask = async (id) => {
    await deleteDoc(doc(db, "tasks", id));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col items-center py-10 px-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">
        <h1 className="text-3xl font-extrabold text-indigo-600 mb-6 text-center">
          📝 Smart To-Do
        </h1>

        {/* ➕ Add Task Form */}
        <form onSubmit={addTask} className="flex flex-col gap-3 mb-6">
          <input
            type="text"
            placeholder="Add a new task..."
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            className="border border-gray-300 p-2 rounded-lg focus:ring-2 focus:ring-indigo-400"
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="border border-gray-300 p-2 rounded-lg focus:ring-2 focus:ring-indigo-400"
          >
            <option value="">Select Category</option>
            <option value="Work">💼 Work</option>
            <option value="Personal">🏠 Personal</option>
            <option value="Shopping">🛍️ Shopping</option>
            <option value="Study">📚 Study</option>
          </select>

          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="border border-gray-300 p-2 rounded-lg focus:ring-2 focus:ring-indigo-400"
          />

          <button
            type="submit"
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-all"
          >
            Add Task
          </button>
        </form>

        {/* 📋 Task List */}
        {tasks.length === 0 ? (
          <p className="text-gray-500 text-center">No tasks yet 😴</p>
        ) : (
          <ul className="space-y-3">
            {tasks.map((task) => (
              <li
                key={task.id}
                className={`flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl shadow-sm border ${
                  task.completed
                    ? "bg-green-50 border-green-300"
                    : "bg-gray-50 border-gray-200"
                } transition-all duration-300`}
              >
                <div
                  onClick={() => toggleTask(task.id, task.completed)}
                  className={`flex-grow cursor-pointer ${
                    task.completed
                      ? "line-through text-gray-400"
                      : "text-gray-700"
                  }`}
                >
                  <p className="font-medium">{task.text}</p>
                  <p className="text-sm text-gray-500">
                    🗂️ {task.category || "No Category"} | 📅{" "}
                    {task.dueDate || "No Due Date"}
                  </p>
                </div>
                <button
                  onClick={() => deleteTask(task.id)}
                  className="text-red-500 hover:text-red-700 font-bold mt-2 sm:mt-0 sm:ml-3"
                >
                  ✖
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <p className="mt-8 text-gray-500 text-sm text-center">
        Made with 💜 by <span className="font-semibold">Jannatul Ferdaus</span> 🌸
      </p>
    </div>
  );
}

export default App;
