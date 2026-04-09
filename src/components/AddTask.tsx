import React, { useState } from "react";
import type { TaskFormData, TaskStatus } from "../types/task.types.ts";

const TASK_STATUSES: TaskStatus[] = ["Todo", "In-progress", "Done"];

interface AddTaskProps {
  onAddTask?: (task: TaskFormData) => void;
}

const AddTask: React.FC<AddTaskProps> = ({ onAddTask }) => {
  const [formData, setFormData] = useState<TaskFormData>({
    title: "",
    description: "",
    status: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value, id: Date.now() }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (onAddTask) {
      onAddTask(formData);
    }
    setFormData({ title: "", description: "", status: "" });
  };

  return (
    <div className="w-full mx-auto md:w-xl p-5 rounded-xl shadow-lg border border-dark-700">
      <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-5 sm:mb-6 text-center">
        Create New Task
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
        <div>
          <label
            htmlFor="title"
            className="block text-sm sm:text-base font-semibold text-gray-700 mb-1.5 sm:mb-2"
          >
            Title
          </label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="e.g., Update documentation"
            required
            className="w-full px-3 py-2 sm:px-4 sm:py-2.5 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
          />
        </div>

        <div>
          <label
            htmlFor="description"
            className="block text-sm sm:text-base font-semibold text-gray-700 mb-1.5 sm:mb-2"
          >
            Description
          </label>
          <input
            type="text"
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Briefly describe the task..."
            required
            className="w-full px-3 py-2 sm:px-4 sm:py-2.5 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
          />
        </div>

        <div>
          <label
            htmlFor="status"
            className="block text-sm sm:text-base font-semibold text-gray-700 mb-1.5 sm:mb-2"
          >
            Status
          </label>
          <select
            id="status"
            name="status"
            value={formData.status}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 sm:px-4 sm:py-2.5 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white"
          >
            <option value="" disabled>
              -- Select a status --
            </option>
            {TASK_STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 sm:py-3 px-4 rounded-lg shadow-md hover:shadow-lg transform transition-all active:scale-95 text-sm sm:text-base mt-2"
        >
          Add Task
        </button>
      </form>
    </div>
  );
};

export default AddTask;
