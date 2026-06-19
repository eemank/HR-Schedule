import { useOutletContext } from "react-router-dom";
import { employees, initialTasks } from "../assets/mockData";
import {
  CheckCircle,
  ClipboardList,
  TrendingUp,
} from "lucide-react";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  Tooltip,
} from "recharts";
import PageHeader from "../components/PageHeader";

const Reports = () => {
  const { menuOpen, onMenuToggle } = useOutletContext();

  const totalTasks = initialTasks.length;
  const completedTasks = initialTasks.filter(
    (task) => task.completed
  ).length;

  const completionRate = Math.round(
    (completedTasks / totalTasks) * 100
  );

  const chartData = employees.map((employee) => {
    const hours = initialTasks
      .filter((task) => task.employeeId === employee.id)
      .reduce((sum, task) => sum + task.hours, 0);

    return {
      name: employee.initials,
      hours,
    };
  });

  const employeeStats = employees.map((employee) => {
    const tasks = initialTasks.filter(
      (task) => task.employeeId === employee.id
    );

    const completed = tasks.filter(
      (task) => task.completed
    ).length;

    const total = tasks.length;

    const percentage =
      total > 0
        ? Math.round((completed / total) * 100)
        : 0;

    return {
      ...employee,
      completed,
      total,
      percentage,
    };
  });

  return (
    <div className="flex-1 bg-gray-50 min-h-screen w-full px-4 py-6 sm:px-6">
      <PageHeader
        title="Reports"
        subtitle="Hours worked and task completion insights."
        menuOpen={menuOpen}
        onMenuToggle={onMenuToggle}
      />

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-6">
        <div className="bg-white rounded-2xl border p-6 shadow-sm">
          <div className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center mb-4">
            <ClipboardList className="text-teal-600" size={20} />
          </div>
          <h2 className="text-4xl font-bold">{totalTasks}</h2>
          <p className="text-gray-500 mt-1">Total Tasks</p>
        </div>

        <div className="bg-white rounded-2xl border p-6 shadow-sm">
          <div className="w-10 h-10 rounded-xl bg-lime-50 flex items-center justify-center mb-4">
            <CheckCircle className="text-lime-600" size={20} />
          </div>
          <h2 className="text-4xl font-bold">{completedTasks}</h2>
          <p className="text-gray-500 mt-1">Completed</p>
        </div>

        <div className="bg-white rounded-2xl border p-6 shadow-sm">
          <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center mb-4">
            <TrendingUp className="text-amber-600" size={20} />
          </div>
          <h2 className="text-4xl font-bold">
            {completionRate}%
          </h2>
          <p className="text-gray-500 mt-1">
            Completion Rate
          </p>
        </div>
      </div>

      {/* Chart */}
      <div className="bg-white rounded-2xl border shadow-sm p-6 mt-6">
        <h2 className="text-xl font-semibold mb-6">
          Hours Worked by Employee
        </h2>

        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <XAxis dataKey="name" />
              <Tooltip />
              <Bar
                dataKey="hours"
                fill="#172554"
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Completion Stats */}
      <div className="bg-white rounded-2xl border shadow-sm p-6 mt-6">
        <h2 className="text-xl font-semibold mb-6">
          Task Completion Statistics
        </h2>

        <div className="space-y-6">
          {employeeStats.map((employee) => (
            <div key={employee.id}>
              <div className="flex justify-between mb-2 text-sm">
                <span className="font-medium">
                  {employee.name}
                </span>

                <span className="text-gray-500">
                  {employee.completed}/{employee.total} •{" "}
                  {employee.percentage}%
                </span>
              </div>

              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${employee.percentage}%`,
                    backgroundColor: employee.color,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Reports;
