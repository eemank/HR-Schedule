import { useOutletContext } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import { employees } from "../assets/mockData";
import { BriefcaseBusiness, Clock3 } from "lucide-react";

const Employees = () => {
  const { menuOpen, onMenuToggle } = useOutletContext();

  return (
    <div className="flex-1 bg-gray-50 min-h-screen w-full px-4 py-6 sm:px-6">
      <PageHeader
        title="Employees"
        subtitle="Your HR team and current workloads."
        menuOpen={menuOpen}
        onMenuToggle={onMenuToggle}
      />

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-5">
        {employees.map((employee) => {
          const progress =
            (employee.weeklyHours / employee.capacity) * 100;

          return (
            <div
              key={employee.id}
              className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm hover:shadow-md transition"
            >
              <div className="flex items-start justify-between">
                <div className="flex gap-4">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center text-white font-semibold shrink-0"
                    style={{ backgroundColor: employee.color }}
                  >
                    {employee.initials}
                  </div>

                  <div>
                    <h3 className="font-semibold text-lg text-gray-900">
                      {employee.name}
                    </h3>

                    <div className="flex items-center gap-1 text-gray-500 text-sm mt-1">
                      <BriefcaseBusiness size={14} />
                      <span>{employee.position}</span>
                    </div>
                  </div>
                </div>

                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap ${
                    employee.status === "Busy"
                      ? "bg-amber-100 text-amber-700"
                      : "bg-green-100 text-green-700"
                  }`}
                >
                  {employee.status}
                </span>
              </div>

              <div className="mt-6">
                <div className="flex items-center gap-2 text-gray-500 text-sm">
                  <Clock3 size={14} />
                  <span>Weekly hours</span>
                </div>

                <div className="flex justify-end text-sm font-semibold text-gray-700 mt-1 mb-2">
                  {employee.weeklyHours} / {employee.capacity}h
                </div>

                <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                  <div
                    className="bg-teal-600 h-2 rounded-full"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Employees;