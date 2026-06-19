import { Link, useOutletContext } from "react-router-dom";
import { employees, initialTasks, employeeById } from "../assets/mockData";
import {
  Users,
  ClipboardList,
  Clock,
  CalendarDays,MoveUpRight
} from "lucide-react";
import Card from '../components/Card'
import PageHeader from '../components/PageHeader'

const Dashboard = () => {
  const { menuOpen, onMenuToggle } = useOutletContext();
    const totalEmployees = employees.length;

  const tasksToday = initialTasks.filter(
    (task) => !task.completed
  ).length;

  const totalHours = employees.reduce(
    (total, employee) => total + employee.weeklyHours,
    0
  );

  const upcomingTasks = initialTasks.filter(
    (task) => !task.completed
  );
  return (
    <div className="flex-1 bg-gray-50 min-h-screen w-full px-4 py-6 sm:px-6">
        <PageHeader
          title="HR Dashboard"
          subtitle="Your team at a glance this week."
          menuOpen={menuOpen}
          onMenuToggle={onMenuToggle}
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5 mb-6">

        <Card
          icon={<Users />}
          number={totalEmployees}
          text="Total Employees"
        />

        <Card
          icon={<ClipboardList />}
          number={tasksToday}
          text="Tasks Assigned"
        />

        <Card
          icon={<Clock />}
          number={`${totalHours}h`}
          text="Total Hours Scheduled"
        />

        <Card
          icon={<CalendarDays />}
          number={upcomingTasks.length}
          text="Upcoming Deadlines"
        />

      </div>
      <div className="bg-white rounded-xl shadow p-4 sm:p-5 mb-6 overflow-hidden">

        <div className="flex items-center justify-between gap-3 mb-4">
          <h2 className="font-semibold text-base sm:text-lg">
            Upcoming Deadlines
          </h2>
          <Link
            to="/schedule"
            className="text-sm flex gap-2 text-blue-900 hover:text-blue-800  whitespace-nowrap shrink-0"
          >
            View Calendar<MoveUpRight size={15} />
          </Link>
        </div>


        <div className="space-y-4">

          {upcomingTasks.map((task) => {
            const employee = employeeById(task.employeeId);

            return (
              <div
                key={task.id}
                className="flex flex-col gap-2 sm:flex-row sm:justify-between sm:items-center border-b border-gray-200 pb-3 last:border-0 last:pb-0"
              >
                <div className="flex gap-3 items-center min-w-0">

                  <div
                    className="w-9 h-9 rounded-full text-white flex items-center justify-center text-sm font-semibold"
                    style={{
                      backgroundColor: employee.color,
                    }}
                  >
                    {employee.initials}
                  </div>


                  <div className="min-w-0">
                    <h3 className="font-medium truncate">
                      {task.name}
                    </h3>

                    <p className="text-sm text-gray-500 truncate">
                      {employee.name}
                    </p>
                  </div>

                </div>


                <div className="text-sm text-gray-500 sm:text-right pl-12 sm:pl-0">
                  {task.hours}h
                </div>

              </div>
            );
          })}

        </div>

      </div>
      <div className="bg-white rounded-xl shadow p-4 sm:p-5 overflow-hidden">

        <h2 className="font-semibold text-base sm:text-lg mb-4">
          Team Availability
        </h2>


        <div className="space-y-4">

          {employees.map((employee) => (
            <div
              key={employee.id}
              className="flex flex-col gap-2 sm:flex-row sm:justify-between sm:items-center"
            >

              <div className="flex items-center gap-3 min-w-0">

                <div
                  className="w-9 h-9 rounded-full text-white flex justify-center items-center text-sm font-semibold"
                  style={{
                    backgroundColor: employee.color,
                  }}
                >
                  {employee.initials}
                </div>


                <div className="min-w-0">
                  <p className="font-medium truncate">
                    {employee.name}
                  </p>

                  <p className="text-sm text-gray-500 truncate">
                    {employee.position}
                  </p>
                </div>

              </div>


              <span
                className={`self-center sm:self-auto px-3 py-1 rounded-full text-sm whitespace-nowrap
                ${
                  employee.status === "Available"
                    ? "bg-green-100 text-green-700"
                    : "bg-yellow-100 text-yellow-700"
                }`}
              >
                {employee.status}
              </span>


            </div>
          ))}

        </div>

      </div>
      
    </div>
  )
}

export default Dashboard
