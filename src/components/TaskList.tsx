import React, { useState } from "react";
import type { Task, TaskStatus } from "../types/task.types";

const statusStyles: Record<TaskStatus, string> = {
  Todo: "bg-yellow-50 text-yellow-700 border-yellow-200",
  "In-progress": "bg-blue-50 text-blue-700 border-blue-200",
  Done: "bg-green-50 text-green-700 border-green-200",
};

const TASK_STATUSES: TaskStatus[] = ["Todo", "In-progress", "Done"];

interface TaskListProps {
  tasks: Task[];
  onUpdateTask: (updatedTask: Task) => void;
  onDeleteTask: (id: string) => void;
}

const TaskList: React.FC<TaskListProps> = ({
  tasks,
  onUpdateTask,
  onDeleteTask,
}) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editFormData, setEditFormData] = useState<Task | null>(null);
  const [allTask, setAllTask] = useState(tasks);

  const handleEditClick = (task: Task) => {
    setEditingId(task.id);
    setEditFormData(task);
  };

  const handleSaveEdit = () => {
    if (editFormData) {
      onUpdateTask(editFormData);
      setEditingId(null);
      setEditFormData(null);
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditFormData(null);
  };

  const handleStatusChange = (task: Task, newStatus: TaskStatus) => {
    onUpdateTask({ ...task, status: newStatus });
  };

  if (tasks.length === 0) {
    return (
      <div className="w-full mt-10 p-10 bg-white border border-dashed border-gray-300 rounded-xl text-center shadow-sm">
        <h3 className="text-lg font-medium text-gray-900">No tasks found</h3>
        <p className="mt-1 text-sm text-gray-500">
          Get started by creating a new task above.
        </p>
      </div>
    );
  }

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) {
    const { value } = e.target;
    if (value == "all") {
      setAllTask(tasks);
    } else {
      setAllTask(tasks.filter((task) => task.status === e.target.value));
    }
  }

  return (
    <div className="w-full mt-10">
      <div className="flex justify-around pb-3">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-6 px-1">
          Your Tasks <span className="text-blue-500">({allTask.length})</span>
        </h2>

        <select
          id="status"
          name="status"
          onChange={handleChange}
          required
          className="w-60 h-10 text-center  md:text-sm text-base border border-blue-500 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white"
        >
          <option value="all" className="font-mono" selected={true}>
            -- Select a status --
          </option>
          {TASK_STATUSES.map((status) => (
            <option key={status} value={status} className="font-medium">
              {status}
            </option>
          ))}
        </select>
      </div>

      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 ">
        {allTask.map((task) => {
          const isEditing = editingId === task.id;
          const currentStatus = (task.status || "Todo") as TaskStatus;
          const badgeStyle =
            statusStyles[currentStatus] || "bg-gray-100 text-gray-700";

          return (
            <li
              key={task.id}
              className="bg-white rounded-xl p-5 shadow-md hover:shadow-lg hover:translate-x-0.5 border border-black-100 transition-all duration-500 flex flex-col h-full"
            >
              {isEditing && editFormData ? (
                <div className="flex flex-col h-full space-y-3">
                  <input
                    type="text"
                    value={editFormData.title}
                    onChange={(e) =>
                      setEditFormData({
                        ...editFormData,
                        title: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 border border-blue-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none font-bold"
                  />
                  <textarea
                    value={editFormData.description}
                    onChange={(e) =>
                      setEditFormData({
                        ...editFormData,
                        description: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 border border-blue-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none grow text-sm resize-none"
                    rows={3}
                  />
                  <select
                    value={editFormData.status}
                    onChange={(e) =>
                      setEditFormData({
                        ...editFormData,
                        status: e.target.value as TaskStatus,
                      })
                    }
                    className="w-full px-3 py-2 border border-blue-300 rounded-lg outline-none text-sm bg-white"
                  >
                    {TASK_STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                  <div className="flex justify-end gap-2 mt-2">
                    <button
                      onClick={handleCancelEdit}
                      className="px-3 py-1.5 text-sm font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleSaveEdit}
                      className="px-3 py-1.5 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
                    >
                      Save
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col h-full">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-lg font-bold text-gray-800 line-clamp-2 pr-2">
                      {task.title}
                    </h3>
                    <select
                      value={currentStatus}
                      onChange={(e) =>
                        handleStatusChange(task, e.target.value as TaskStatus)
                      }
                      className={`px-2 py-1 text-xs font-semibold rounded-full border outline-none cursor-pointer ${badgeStyle}`}
                    >
                      {TASK_STATUSES.map((s) => (
                        <option
                          key={s}
                          value={s}
                          className="bg-white text-gray-800"
                        >
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>

                  <p className="text-gray-600 text-sm grow line-clamp-3 mb-4">
                    {task.description}
                  </p>

                  <div className="flex justify-end gap-2 pt-3 border-t border-gray-100">
                    <button
                      onClick={() => handleEditClick(task)}
                      className="px-3 py-1.5 text-sm font-medium text-blue-600 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => onDeleteTask(task.id)}
                      className="px-3 py-1.5 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default TaskList;
