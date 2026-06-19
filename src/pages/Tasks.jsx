import { useState } from "react";
import { useOutletContext } from "react-router-dom";
import PageHeader from "../components/PageHeader";

import {
  employees,
  initialTasks,
  WEEK,
  formatDay,
} from "../assets/mockData";

const Tasks = () => {
  const { menuOpen, onMenuToggle } = useOutletContext();

  const [tasks, setTasks] = useState(initialTasks);

  const [formData, setFormData] = useState({
    employeeId: "",
    name: "",
    date: WEEK[0],
    hours: "",
  });

  const [editingTask, setEditingTask] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.employeeId ||
      !formData.name ||
      !formData.hours
    ) {
      return;
    }

    if (editingTask) {
      setTasks(
        tasks.map((task) =>
          task.id === editingTask
            ? {
                ...task,
                employeeId: formData.employeeId,
                name: formData.name,
                date: formData.date,
                hours: Number(formData.hours),
              }
            : task
        )
      );

      setEditingTask(null);
    } else {
      const newTask = {
        id: Date.now().toString(),
        employeeId: formData.employeeId,
        name: formData.name,
        date: formData.date,
        hours: Number(formData.hours),
        completed: false,
      };

      setTasks([...tasks, newTask]);
    }

    setFormData({
      employeeId: "",
      name: "",
      date: WEEK[0],
      hours: "",
    });
  };

  const editTask = (task) => {
    setEditingTask(task.id);

    setFormData({
      employeeId: task.employeeId,
      name: task.name,
      date: task.date,
      hours: task.hours,
    });
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <div className="flex-1 bg-gray-50 min-h-screen w-full px-4 py-6 sm:px-6">
      <PageHeader
        title="Task Scheduler"
        subtitle="Assign work and balance your team's week."
        menuOpen={menuOpen}
        onMenuToggle={onMenuToggle}
      />

      <div className="max-w-5xl mx-auto mt-6">
        {/* Assign Task Card */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
          <h2 className="text-lg font-semibold mb-5">
            Assign Task
          </h2>

          <form onSubmit={handleSubmit}>
            <div className="space-y-4">
              <div>
                <label className="block text-sm mb-2 text-gray-600">
                  Employee
                </label>

                <select
                  name="employeeId"
                  value={formData.employeeId}
                  onChange={handleChange}
                  className="w-full border rounded-lg px-3 py-2"
                >
                  <option value="">
                    Select an employee
                  </option>

                  {employees.map((employee) => (
                    <option
                      key={employee.id}
                      value={employee.id}
                    >
                      {employee.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm mb-2 text-gray-600">
                  Task Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Conduct interview"
                  className="w-full border rounded-lg px-3 py-2"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm mb-2 text-gray-600">
                    Date
                  </label>

                  <select
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    className="w-full border rounded-lg px-3 py-2"
                  >
                    {WEEK.map((day) => (
                      <option
                        key={day}
                        value={day}
                      >
                        {formatDay(day)}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm mb-2 text-gray-600">
                    Hours Required
                  </label>

                  <input
                    type="number"
                    min="1"
                    name="hours"
                    value={formData.hours}
                    onChange={handleChange}
                    placeholder="2"
                    className="w-full border rounded-lg px-3 py-2"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-blue-950 hover:bg-blue-300 text-white py-3 rounded-lg font-medium transition"
              >
                {editingTask
                  ? "Update Task"
                  : "Assign Task"}
              </button>
            </div>
          </form>
        </div>

        {/* Assigned Tasks Card */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 mt-6">
          <h2 className="text-lg font-semibold mb-5">
            Assigned Tasks
          </h2>

          <div className="space-y-3 max-h-[500px] overflow-y-auto">
            {tasks.map((task) => {
              const employee = employees.find(
                (emp) => emp.id === task.employeeId
              );

              return (
                <div
                  key={task.id}
                  className="border rounded-xl p-4 flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="h-10 w-10 rounded-full text-white flex items-center justify-center text-sm font-semibold"
                      style={{
                        backgroundColor:
                          employee?.color,
                      }}
                    >
                      {employee?.initials}
                    </div>

                    <div>
                      <h3 className="font-medium">
                        {task.name}
                      </h3>

                      <p className="text-sm text-gray-500">
                        {employee?.name}
                        {" • "}
                        {formatDay(task.date)}
                        {" • "}
                        {task.hours}h
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => editTask(task)}
                      className="px-3 py-1 text-sm bg-gray-100 rounded-lg hover:bg-gray-200"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() =>
                        deleteTask(task.id)
                      }
                      className="px-3 py-1 text-sm bg-red-100 text-red-600 rounded-lg hover:bg-red-200"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              );
            })}

            {tasks.length === 0 && (
              <div className="text-center text-gray-500 py-8">
                No tasks assigned yet.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tasks;