export const employees = [
  {
    id: "e1",
    name: "Amara Okafor",
    position: "Senior Recruiter",
    weeklyHours: 32,
    capacity: 40,
    status: "Busy",
    color: "#0D9488", // teal
    initials: "AO",
  },
  {
    id: "e2",
    name: "Liam Chen",
    position: "HR Coordinator",
    weeklyHours: 18,
    capacity: 40,
    status: "Available",
    color: "#88B04B", // light green
    initials: "LC",
  },
  {
    id: "e3",
    name: "Sofia Marino",
    position: "Payroll Specialist",
    weeklyHours: 38,
    capacity: 40,
    status: "Busy",
    color: "#F2B134", // amber/yellow
    initials: "SM",
  },
  {
    id: "e4",
    name: "Noah Williams",
    position: "Talent Sourcer",
    weeklyHours: 22,
    capacity: 40,
    status: "Available",
    color: "#D96B63", // coral red
    initials: "NW",
  },
  {
    id: "e5",
    name: "Priya Nair",
    position: "L&D Manager",
    weeklyHours: 30,
    capacity: 40,
    status: "Busy",
    color: "#6B6FD6", // purple
    initials: "PN",
  },
  {
    id: "e6",
    name: "Diego Santos",
    position: "HR Generalist",
    weeklyHours: 14,
    capacity: 40,
    status: "Available",
    color: "#0F8A7A", // dark teal
    initials: "DS",
  },
];
function getWeekDates() {
  const today = new Date();
  const day = today.getDay();

  // Find Monday of current week
  const diff = (day === 0 ? -6 : 1) - day;

  const monday = new Date(today);
  monday.setDate(today.getDate() + diff);

  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(monday);
    date.setDate(monday.getDate() + index);

    return date.toISOString().slice(0, 10);
  });
}

export const WEEK = getWeekDates();

export const initialTasks = [
  {
    id: "t1",
    employeeId: "e1",
    name: "Interview - Backend Role",
    date: WEEK[0],
    hours: 3,
    completed: true,
  },
  {
    id: "t2",
    employeeId: "e3",
    name: "Run Monthly Payroll",
    date: WEEK[0],
    hours: 5,
    completed: true,
  },
  {
    id: "t3",
    employeeId: "e2",
    name: "Onboarding Paperwork",
    date: WEEK[1],
    hours: 2,
    completed: false,
  },
  {
    id: "t4",
    employeeId: "e5",
    name: "Leadership Workshop",
    date: WEEK[1],
    hours: 4,
    completed: false,
  },
  {
    id: "t5",
    employeeId: "e4",
    name: "Source Design Candidates",
    date: WEEK[2],
    hours: 3,
    completed: true,
  },
  {
    id: "t6",
    employeeId: "e1",
    name: "Offer Negotiation",
    date: WEEK[2],
    hours: 2,
    completed: false,
  },
  {
    id: "t7",
    employeeId: "e6",
    name: "Update HR Handbook",
    date: WEEK[3],
    hours: 4,
    completed: false,
  },
  {
    id: "t8",
    employeeId: "e3",
    name: "Benefits Reconciliation",
    date: WEEK[4],
    hours: 3,
    completed: false,
  },
  {
    id: "t9",
    employeeId: "e5",
    name: "Mentorship Sync",
    date: WEEK[4],
    hours: 1,
    completed: true,
  },
  {
    id: "t10",
    employeeId: "e2",
    name: "Exit Interview",
    date: WEEK[5],
    hours: 2,
    completed: false,
  },
];

export function employeeById(id) {
  return employees.find((employee) => employee.id === id);
}

export const WEEKDAY_LABELS = [
  "Mon",
  "Tue",
  "Wed",
  "Thu",
  "Fri",
  "Sat",
  "Sun",
];

export function formatDay(date) {
  return new Date(date + "T00:00:00").toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}