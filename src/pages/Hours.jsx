import { useOutletContext } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import { employees, initialTasks } from "../assets/mockData";

const Hours = () => {
  const { menuOpen, onMenuToggle } = useOutletContext();

  return (
    <div className="flex-1 bg-gray-50 min-h-screen w-full px-4 py-6 sm:px-6">
      <PageHeader
        title="Hours Tracking"
        subtitle="Usage against weekly capacity."
        menuOpen={menuOpen}
        onMenuToggle={onMenuToggle}
      />

      <div className="mt-6 bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px]">
            <thead>
              <tr className="border-b bg-white">
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-500">
                  Employee
                </th>
                <th className="px-6 py-4 text-center text-sm font-medium text-gray-500">
                  Tasks Completed
                </th>
                <th className="px-6 py-4 text-center text-sm font-medium text-gray-500">
                  Hours Used
                </th>
                <th className="px-6 py-4 text-center text-sm font-medium text-gray-500">
                  Remaining Hours
                </th>
              </tr>
            </thead>

            <tbody>
              {employees.map((employee) => {
                const employeeTasks = initialTasks.filter(
                  (task) => task.employeeId === employee.id
                );

                const completedTasks = employeeTasks.filter(
                  (task) => task.completed
                ).length;

                const totalTasks = employeeTasks.length;

                const hoursUsed = employeeTasks.reduce(
                  (total, task) => total + task.hours,
                  0
                );

                const remainingHours =
                  employee.capacity - hoursUsed;

                return (
                  <tr
                    key={employee.id}
                    className="border-b last:border-b-0 hover:bg-gray-50"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-semibold"
                          style={{
                            backgroundColor: employee.color,
                          }}
                        >
                          {employee.initials}
                        </div>

                        <div>
                          <p className="font-medium text-gray-900">
                            {employee.name}
                          </p>

                          <p className="text-sm text-gray-500">
                            {employee.position}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-6 py-4 text-center text-gray-700">
                      {completedTasks} / {totalTasks}
                    </td>

                    <td className="px-6 py-4 text-center text-gray-700">
                      {hoursUsed}h
                    </td>

                    <td className="px-6 py-4 text-center font-medium text-green-600">
                      {remainingHours}h
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Hours;