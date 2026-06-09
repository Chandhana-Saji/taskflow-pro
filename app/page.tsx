"use client";

import { useState, useEffect } from "react";

type Task = {
  text: string;
  completed: boolean;
  dueDate: string;
  priority: string;
  category: string;
};

export default function Home() {
  const [task, setTask] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [category, setCategory] = useState("Study");

  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("Default");
  const [darkMode, setDarkMode] = useState(false);
  const [mounted, setMounted] = useState(false);

  const [tasks, setTasks] = useState<Task[]>(() => {
  if (typeof window !== "undefined") {
    const savedTasks = localStorage.getItem("tasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  }
  return [];
});

  const [editingIndex, setEditingIndex] =
    useState<number | null>(null);

  const [editTask, setEditTask] = useState("");
  const [editDueDate, setEditDueDate] =
    useState("");
  const [editPriority, setEditPriority] =
    useState("Medium");
  const [editCategory, setEditCategory] =
    useState("Study");

  useEffect(() => {
    localStorage.setItem(
      "tasks",
      JSON.stringify(tasks)
    );
  }, [tasks]);
useEffect(() => {
  setMounted(true);
}, []);

  const addTask = () => {
    if (!task.trim()) return;

    setTasks([
      ...tasks,
      {
        text: task,
        completed: false,
        dueDate,
        priority,
        category,
      },
    ]);

    setTask("");
    setDueDate("");
    setPriority("Medium");
    setCategory("Study");
  };

  const deleteTask = (
    indexToDelete: number
  ) => {
    setTasks(
      tasks.filter(
        (_, index) =>
          index !== indexToDelete
      )
    );
  };

  const toggleComplete = (
    index: number
  ) => {
    const updatedTasks = [...tasks];

    updatedTasks[index].completed =
      !updatedTasks[index].completed;

    setTasks(updatedTasks);
  };

  const startEditing = (
    index: number
  ) => {
    setEditingIndex(index);

    setEditTask(tasks[index].text);
    setEditDueDate(tasks[index].dueDate);
    setEditPriority(
      tasks[index].priority
    );
    setEditCategory(
      tasks[index].category
    );
  };

  const saveEdit = () => {
    if (editingIndex === null) return;

    const updatedTasks = [...tasks];

    updatedTasks[editingIndex] = {
      ...updatedTasks[editingIndex],
      text: editTask,
      dueDate: editDueDate,
      priority: editPriority,
      category: editCategory,
    };

    setTasks(updatedTasks);
    setEditingIndex(null);
  };

  const clearAllTasks = () => {
    setTasks([]);
  };

  const isOverdue = (
    dueDate: string,
    completed: boolean
  ) => {
    if (!dueDate || completed)
      return false;

    const today = new Date();
    const due = new Date(dueDate);

    today.setHours(0, 0, 0, 0);
    due.setHours(0, 0, 0, 0);

    return due < today;
  };

  const completedTasks =
    tasks.filter(
      (task) => task.completed
    ).length;

  const pendingTasks =
    tasks.length - completedTasks;

  const progressPercentage =
    tasks.length === 0
      ? 0
      : Math.round(
          (completedTasks /
            tasks.length) *
            100
        );

  let motivationMessage = "";

  if (tasks.length === 0) {
    motivationMessage =
      "🌱 Add your first task!";
  } else if (
    progressPercentage < 40
  ) {
    motivationMessage =
      "🚀 Great start! Keep going!";
  } else if (
    progressPercentage < 80
  ) {
    motivationMessage =
      "🔥 You're making solid progress!";
  } else if (
    progressPercentage < 100
  ) {
    motivationMessage =
      "🏆 Excellent productivity today!";
  } else {
    motivationMessage =
      "🎉 Perfect! All tasks completed!";
  }

  const sortedTasks = [...tasks];

if (sortBy === "DueDate") {
  sortedTasks.sort((a, b) =>
    a.dueDate.localeCompare(b.dueDate)
  );
}

if (sortBy === "Priority") {
  const priorityOrder = {
    High: 1,
    Medium: 2,
    Low: 3,
  };

  sortedTasks.sort(
    (a, b) =>
      priorityOrder[
        a.priority as keyof typeof priorityOrder
      ] -
      priorityOrder[
        b.priority as keyof typeof priorityOrder
      ]
  );
}

if (sortBy === "Category") {
  sortedTasks.sort((a, b) =>
    a.category.localeCompare(b.category)
  );
}
if (!mounted) {
  return null;
}  
return (
    <main
      className={`min-h-screen p-8 ${
        darkMode
          ? "bg-gray-900"
          : "bg-gray-100"
      }`}
    >
      <div className="max-w-2xl mx-auto bg-white p-6 rounded-xl shadow-lg">

        <h1 className="text-4xl font-bold text-center mb-6 text-black">
          Time Management App
        </h1>

        <button
          onClick={() =>
            setDarkMode(!darkMode)
          }
          className="mb-4 px-4 py-2 rounded bg-gray-700 text-white"
        >
          {darkMode
            ? "☀ Light Mode"
            : "🌙 Dark Mode"}
        </button>

        <input
        title="Search Tasks"
aria-label="Search Tasks"
          type="text"
          placeholder="🔍 Search tasks..."
          value={searchTerm}
          onChange={(e) =>
            setSearchTerm(
              e.target.value
            )
          }
          className="w-full border border-gray-300 rounded p-3 mb-4 bg-white text-black"
        />
        <select
        title="Sort Tasks"
aria-label="Sort Tasks"
  value={sortBy}
  onChange={(e) => setSortBy(e.target.value)}
  className="w-full border border-gray-300 rounded p-3 mb-4 bg-white text-black"
>
  <option value="Default">
    Sort: Default
  </option>

  <option value="DueDate">
    Sort: Due Date
  </option>

  <option value="Priority">
    Sort: Priority
  </option>

  <option value="Category">
    Sort: Category
  </option>
</select>

        <input
        title="Task Name"
aria-label="Task Name"
          type="text"
          placeholder="Enter task"
          value={task}
          onChange={(e) =>
            setTask(e.target.value)
          }
          className="w-full border border-gray-300 rounded p-3 mb-3 bg-white text-black"
        />

        <input
        title="Due Date"
aria-label="Due Date"
          type="date"
          value={dueDate}
          onChange={(e) =>
            setDueDate(
              e.target.value
            )
          }
          className="w-full border border-gray-300 rounded p-3 mb-4 bg-white text-black"
        />

        <select
        title="Priority"
aria-label="Priority"
          value={priority}
          onChange={(e) =>
            setPriority(
              e.target.value
            )
          }
          className="w-full border border-gray-300 rounded p-3 mb-4 bg-white text-black"
        >
          <option value="High">
            🔴 High Priority
          </option>
          <option value="Medium">
            🟡 Medium Priority
          </option>
          <option value="Low">
            🟢 Low Priority
          </option>
        </select>

        <select
        title="Category"
aria-label="Category"
          value={category}
          onChange={(e) =>
            setCategory(
              e.target.value
            )
          }
          className="w-full border border-gray-300 rounded p-3 mb-4 bg-white text-black"
        >
          <option value="Study">
            📚 Study
          </option>
          <option value="Coding">
            💻 Coding
          </option>
          <option value="Personal">
            🏠 Personal
          </option>
          <option value="Health">
            🏋 Health
          </option>
          <option value="Career">
            🎯 Career
          </option>
        </select>

        <div className="flex gap-3 mb-6">
          <button
            onClick={addTask}
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Add Task
          </button>

          <button
            onClick={
              clearAllTasks
            }
            className="bg-gray-700 text-white px-4 py-2 rounded"
          >
            Clear All
          </button>
        </div>

        <hr className="mb-6" />

        <h2 className="text-2xl font-semibold mb-3 text-black">
          Statistics
        </h2>

        <p className="text-black">
          Total Tasks: {tasks.length}
        </p>

        <p className="text-black">
          Completed Tasks:{" "}
          {completedTasks}
        </p>

        <p className="text-black mb-6">
          Pending Tasks:{" "}
          {pendingTasks}
        </p>

        <div className="mt-4 mb-4">
          <h2 className="text-xl font-semibold mb-2 text-black">
            Progress
          </h2>

          <p className="text-black">
            {
              progressPercentage
            }
            % Completed
          </p>

          <div className="w-full bg-gray-300 rounded-full h-5 mt-2">
            <div
              className="bg-green-500 h-5 rounded-full"
              style={{
                width: `${progressPercentage}%`,
              }}
            ></div>
          </div>
        </div>

        <div className="bg-yellow-100 border border-yellow-300 rounded-lg p-4 mb-6 text-black">
          <h2 className="text-xl font-semibold mb-2">
            Motivation Dashboard
          </h2>

          <p className="text-lg">
            {
              motivationMessage
            }
          </p>
        </div>

        <hr className="mb-6" />

        {editingIndex !==
          null && (
          <div className="border p-4 rounded mb-6 bg-gray-100">

            <h2 className="text-xl font-semibold mb-3 text-black">
              Edit Task
            </h2>

            <input
            title="Edit Task"
aria-label="Edit Task"
              type="text"
              value={editTask}
              onChange={(e) =>
                setEditTask(
                  e.target.value
                )
              }
              className="w-full border rounded p-2 mb-2 text-black"
            />

            <input
            title="Edit Due Date"
aria-label="Edit Due Date"
              type="date"
              value={editDueDate}
              onChange={(e) =>
                setEditDueDate(
                  e.target.value
                )
              }
              className="w-full border rounded p-2 mb-2 text-black"
            />

            <select
            title="Edit Priority"
aria-label="Edit Priority"
              value={
                editPriority
              }
              onChange={(e) =>
                setEditPriority(
                  e.target
                    .value
                )
              }
              className="w-full border rounded p-2 mb-2 text-black"
            >
              <option value="High">
                🔴 High Priority
              </option>
              <option value="Medium">
                🟡 Medium Priority
              </option>
              <option value="Low">
                🟢 Low Priority
              </option>
            </select>

            <select
            title="Edit Category"
aria-label="Edit Category"
              value={
                editCategory
              }
              onChange={(e) =>
                setEditCategory(
                  e.target
                    .value
                )
              }
              className="w-full border rounded p-2 mb-3 text-black"
            >
              <option value="Study">
                📚 Study
              </option>
              <option value="Coding">
                💻 Coding
              </option>
              <option value="Personal">
                🏠 Personal
              </option>
              <option value="Health">
                🏋 Health
              </option>
              <option value="Career">
                🎯 Career
              </option>
            </select>

            <button
              onClick={
                saveEdit
              }
              className="bg-green-600 text-white px-4 py-2 rounded"
            >
              Save Changes
            </button>

          </div>
        )}

        <ul className="space-y-3">
  {sortedTasks
  .filter((item) =>
    item.text
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  )
  .map((item) => {
    const actualIndex = tasks.findIndex(
      (task) =>
        task.text === item.text &&
        task.dueDate === item.dueDate &&
        task.priority === item.priority &&
        task.category === item.category
    );

    return (
                <li
                  key={actualIndex}
                  className="flex justify-between items-center border border-gray-200 rounded p-3"
                >
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      checked={
                        item.completed
                      }
                      onChange={() =>
  toggleComplete(actualIndex)
}
                    />

                    <div className="ml-3">
                      <span
  className={`text-black ${
    item.completed
      ? "line-through"
      : ""
  }`}
>
                        {
                          item.text
                        }
                      </span>

                      <div className="text-sm font-medium text-black">
                        Priority:{" "}
                        {
                          item.priority
                        }
                      </div>

                      <div className="text-sm text-blue-600">
                        Category:{" "}
                        {
                          item.category
                        }
                      </div>

                      {item.dueDate && (
                        <div className="text-sm text-gray-500">
                          Due:{" "}
                          {
                            item.dueDate
                          }
                        </div>
                      )}

                      {isOverdue(
                        item.dueDate,
                        item.completed
                      ) && (
                        <div className="text-sm text-red-600 font-bold">
                          ⚠
                          Overdue
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() =>
  startEditing(actualIndex)
}
                      className="bg-yellow-500 text-white px-3 py-1 rounded"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() =>
  deleteTask(actualIndex)
}
                      className="bg-red-500 text-white px-3 py-1 rounded"
                    >
                      Delete
                    </button>
                  </div>
                </li>
    );
  })}
        </ul>

      </div>
    </main>
  );
}