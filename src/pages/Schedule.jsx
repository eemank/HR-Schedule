import { useOutletContext } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import {
  employees,
  initialTasks,
  WEEK,
  WEEKDAY_LABELS,
  formatDay,
} from "../assets/mockData";

const Schedule = () => {
  const { menuOpen, onMenuToggle } = useOutletContext();

  const getEmployee = (id) =>
    employees.find((employee) => employee.id === id);

  return (
    <div className="flex-1 bg-gray-50 min-h-screen w-full px-4 py-6 sm:px-6">
      <PageHeader
        title="Schedule Calendar"
        subtitle="This week's assignments, color-coded by employee."
        menuOpen={menuOpen}
        onMenuToggle={onMenuToggle}
      />

      <div className="mt-6">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {WEEK.map((date, index) => {
            const dayTasks = initialTasks.filter(
              (task) => task.date === date
            );

            return (
              <div
                key={date}
                className="bg-white rounded-2xl border border-gray-200 p-4 min-h-[190px] shadow-sm"
              >
                {/* Day Header */}
                <div className="mb-4">
                  <p className="text-xs font-semibold text-gray-500 uppercase">
                    {WEEKDAY_LABELS[index]}
                  </p>

                  <h3 className="font-bold text-lg text-gray-900">
                    {formatDay(date)}
                  </h3>
                </div>

                {/* Tasks */}
                <div className="space-y-2">
                  {dayTasks.length > 0 ? (
                    dayTasks.map((task) => {
                      const employee = getEmployee(task.employeeId);

                      return (
                        <div
                          key={task.id}
                          className="rounded-xl p-3 text-white"
                          style={{
                            backgroundColor: employee?.color,
                          }}
                        >
                          <p className="font-medium text-sm">
                            {task.name}
                          </p>

                          <p className="text-xs opacity-90 mt-1">
                            {employee?.initials} • {task.hours}h
                          </p>
                        </div>
                      );
                    })
                  ) : (
                    <p className="text-gray-300 text-lg">—</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Employee Legend */}
        <div className="flex flex-wrap gap-4 mt-8">
          {employees.map((employee) => (
            <div
              key={employee.id}
              className="flex items-center gap-2"
            >
              <div
                className="w-3 h-3 rounded-full"
                style={{
                  backgroundColor: employee.color,
                }}
              />

              <span className="text-sm text-gray-600">
                {employee.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Schedule;