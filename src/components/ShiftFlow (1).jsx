import  { useState } from "react";

/* =========================================================================
   ShiftFlow — HR Scheduling System (single-file demo, JSX / no TypeScript)
   All pages combined: Login, Dashboard, Employees, Scheduler,
   Calendar, Hours Tracking, Reports. Uses mock data + in-memory state.
   Styling: Tailwind CSS utility classes.
   ========================================================================= */

/* ----------------------------- Mock Data ------------------------------- */

const employees = [
  { id: "e1", name: "Ava Bennett", position: "Recruiter", initials: "AB", color: "#0d9488", weeklyHours: 28, capacity: 40, status: "Busy" },
  { id: "e2", name: "Liam Carter", position: "HR Analyst", initials: "LC", color: "#6366f1", weeklyHours: 16, capacity: 40, status: "Available" },
  { id: "e3", name: "Mia Flores", position: "Onboarding Lead", initials: "MF", color: "#f59e0b", weeklyHours: 34, capacity: 40, status: "Busy" },
  { id: "e4", name: "Noah Patel", position: "HR Coordinator", initials: "NP", color: "#ec4899", weeklyHours: 12, capacity: 40, status: "Available" },
  { id: "e5", name: "Zoe Kim", position: "Payroll Specialist", initials: "ZK", color: "#10b981", weeklyHours: 22, capacity: 40, status: "Available" },
];

const employeeById = (id) => employees.find((e) => e.id === id);

// Build the current week's Mon–Sun ISO dates
const buildWeek = () => {
  const now = new Date();
  const day = now.getDay(); // 0=Sun
  const monday = new Date(now);
  monday.setDate(now.getDate() - ((day + 6) % 7));
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    return d.toISOString().slice(0, 10);
  });
};

const WEEK = buildWeek();
const WEEKDAY_LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const formatDay = (iso) =>
  new Date(iso + "T00:00:00").toLocaleDateString(undefined, { month: "short", day: "numeric" });

const initialTasks = [
  { id: "t1", employeeId: "e1", name: "Screen candidates", date: WEEK[0], hours: 4, completed: true },
  { id: "t2", employeeId: "e3", name: "Onboard new hire", date: WEEK[1], hours: 6, completed: false },
  { id: "t3", employeeId: "e2", name: "Compile turnover report", date: WEEK[2], hours: 3, completed: true },
  { id: "t4", employeeId: "e5", name: "Run payroll cycle", date: WEEK[3], hours: 5, completed: false },
  { id: "t5", employeeId: "e4", name: "Schedule interviews", date: WEEK[1], hours: 2, completed: false },
  { id: "t6", employeeId: "e1", name: "Update job postings", date: WEEK[4], hours: 3, completed: true },
];

/* ------------------------- Tiny UI Primitives -------------------------- */

const Card = ({ className = "", children }) => (
  <div className={`rounded-2xl border border-slate-200 bg-white shadow-sm ${className}`}>{children}</div>
);

const Button = ({ className = "", variant = "solid", ...props }) => {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-lg text-sm font-medium px-4 py-2 transition disabled:opacity-50";
  const styles =
    variant === "ghost"
      ? "text-slate-600 hover:bg-slate-100"
      : variant === "danger"
      ? "bg-rose-600 text-white hover:bg-rose-700"
      : "bg-teal-600 text-white hover:bg-teal-700";
  return <button className={`${base} ${styles} ${className}`} {...props} />;
};

const Input = ({ className = "", ...props }) => (
  <input
    className={`w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 ${className}`}
    {...props}
  />
);

const Select = ({ className = "", children, ...props }) => (
  <select
    className={`w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 ${className}`}
    {...props}
  >
    {children}
  </select>
);

const Label = ({ children }) => <label className="block text-sm font-medium text-slate-700">{children}</label>;

const Avatar = ({ emp, size = 9 }) => (
  <span
    className={`grid place-items-center rounded-full text-xs font-semibold text-white size-${size}`}
    style={{ background: emp?.color }}
  >
    {emp?.initials}
  </span>
);

/* ------------------------------ Layout --------------------------------- */

const NAV = [
  { key: "dashboard", label: "Dashboard" },
  { key: "employees", label: "Employees" },
  { key: "scheduler", label: "Task Scheduler" },
  { key: "calendar", label: "Calendar" },
  { key: "hours", label: "Hours Tracking" },
  { key: "reports", label: "Reports" },
];

const AppLayout = ({ page, setPage, onLogout, title, subtitle, children }) => (
  <div className="min-h-screen bg-slate-50 text-slate-900">
    <div className="flex">
      {/* Sidebar */}
      <aside className="hidden w-60 shrink-0 border-r border-slate-200 bg-white p-5 md:block">
        <div className="mb-8 flex items-center gap-2">
          <div className="grid size-9 place-items-center rounded-xl bg-teal-600 text-white font-bold">S</div>
          <span className="text-lg font-bold">ShiftFlow</span>
        </div>
        <nav className="space-y-1">
          {NAV.map((n) => (
            <button
              key={n.key}
              onClick={() => setPage(n.key)}
              className={`block w-full rounded-lg px-3 py-2 text-left text-sm font-medium transition ${
                page === n.key ? "bg-teal-50 text-teal-700" : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              {n.label}
            </button>
          ))}
        </nav>
        <button onClick={onLogout} className="mt-8 w-full rounded-lg px-3 py-2 text-left text-sm text-rose-600 hover:bg-rose-50">
          Log out
        </button>
      </aside>

      {/* Main */}
      <main className="flex-1 p-6 md:p-8">
        {/* Mobile nav */}
        <div className="mb-6 flex gap-2 overflow-x-auto md:hidden">
          {NAV.map((n) => (
            <button
              key={n.key}
              onClick={() => setPage(n.key)}
              className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium ${
                page === n.key ? "bg-teal-600 text-white" : "bg-white text-slate-600 border border-slate-200"
              }`}
            >
              {n.label}
            </button>
          ))}
        </div>

        <header className="mb-6">
          <h1 className="text-2xl font-bold">{title}</h1>
          {subtitle && <p className="text-sm text-slate-500">{subtitle}</p>}
        </header>
        {children}
      </main>
    </div>
  </div>
);

/* ------------------------------ Login ---------------------------------- */

const Login = ({ onLogin }) => {
  const [email, setEmail] = useState("hr@shiftflow.com");
  const [password, setPassword] = useState("demo1234");

  const submit = (e) => {
    e.preventDefault();
    onLogin();
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="hidden flex-col justify-between bg-gradient-to-br from-teal-600 to-emerald-700 p-12 text-white lg:flex">
        <div className="flex items-center gap-2">
          <div className="grid size-10 place-items-center rounded-xl bg-white/15 font-bold">S</div>
          <span className="text-xl font-bold">ShiftFlow</span>
        </div>
        <div className="max-w-md space-y-4">
          <h1 className="text-4xl font-bold leading-tight">Schedule smarter. Track every hour.</h1>
          <p className="text-lg text-white/80">
            One workspace to assign tasks, balance workloads and keep your HR team perfectly in sync.
          </p>
        </div>
        <p className="text-sm text-white/70">© {new Date().getFullYear()} ShiftFlow HR Suite</p>
      </div>

      <div className="flex items-center justify-center bg-slate-50 p-6 md:p-12">
        <form onSubmit={submit} className="w-full max-w-sm space-y-6">
          <div>
            <h2 className="text-2xl font-bold">Welcome back</h2>
            <p className="text-sm text-slate-500">Sign in to your HR dashboard.</p>
          </div>
          <div className="space-y-2">
            <Label>Email</Label>
            <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div className="space-y-2">
            <Label>Password</Label>
            <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>
          <Button type="submit" className="w-full py-2.5">Log in</Button>
          <p className="text-center text-xs text-slate-400">Demo build — use any credentials.</p>
        </form>
      </div>
    </div>
  );
};

/* ---------------------------- Dashboard -------------------------------- */

const Dashboard = ({ tasks }) => {
  const today = new Date().toISOString().slice(0, 10);
  const tasksToday = tasks.filter((t) => t.date === today).length;
  const totalHours = tasks.reduce((s, t) => s + t.hours, 0);
  const upcoming = tasks.filter((t) => !t.completed && t.date >= today).length;

  const stats = [
    { label: "Total Employees", value: employees.length },
    { label: "Tasks Assigned Today", value: tasksToday },
    { label: "Total Hours Scheduled", value: `${totalHours}h` },
    { label: "Upcoming Deadlines", value: upcoming },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((s) => (
        <Card key={s.label} className="p-6">
          <p className="text-3xl font-bold">{s.value}</p>
          <p className="mt-1 text-sm text-slate-500">{s.label}</p>
        </Card>
      ))}
    </div>
  );
};

/* ---------------------------- Employees -------------------------------- */

const Employees = () => (
  <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
    {employees.map((e) => (
      <Card key={e.id} className="p-6">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <Avatar emp={e} size={12} />
            <div>
              <p className="text-lg font-bold leading-tight">{e.name}</p>
              <p className="text-sm text-slate-500">{e.position}</p>
            </div>
          </div>
          <span
            className={`rounded-full px-2.5 py-1 text-xs font-medium ${
              e.status === "Available" ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"
            }`}
          >
            {e.status}
          </span>
        </div>
        <div className="mt-5 space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-500">Weekly hours</span>
            <span className="font-semibold">{e.weeklyHours} / {e.capacity}h</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-slate-100">
            <div className="h-full rounded-full bg-teal-500" style={{ width: `${(e.weeklyHours / e.capacity) * 100}%` }} />
          </div>
        </div>
      </Card>
    ))}
  </div>
);

/* ---------------------------- Scheduler -------------------------------- */

const Scheduler = ({ tasks, addTask, updateTask, removeTask }) => {
  const [editingId, setEditingId] = useState(null);
  const [employeeId, setEmployeeId] = useState("");
  const [name, setName] = useState("");
  const [date, setDate] = useState(WEEK[0]);
  const [hours, setHours] = useState("2");

  const resetForm = () => {
    setEditingId(null);
    setEmployeeId("");
    setName("");
    setDate(WEEK[0]);
    setHours("2");
  };

  const startEdit = (t) => {
    setEditingId(t.id);
    setEmployeeId(t.employeeId);
    setName(t.name);
    setDate(t.date);
    setHours(String(t.hours));
  };

  const submit = (e) => {
    e.preventDefault();
    if (!employeeId || !name.trim()) {
      alert("Pick an employee and enter a task name.");
      return;
    }
    const payload = { employeeId, name: name.trim(), date, hours: Number(hours) || 1 };
    if (editingId) updateTask(editingId, payload);
    else addTask(payload);
    resetForm();
  };

  const recent = [...tasks].reverse();

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card className="p-6">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-bold">{editingId ? "Edit Task" : "Assign Task"}</h3>
          {editingId && <Button variant="ghost" onClick={resetForm}>Cancel</Button>}
        </div>
        <form onSubmit={submit} className="space-y-5">
          <div className="space-y-2">
            <Label>Employee</Label>
            <Select value={employeeId} onChange={(e) => setEmployeeId(e.target.value)}>
              <option value="">Select an employee</option>
              {employees.map((e) => (
                <option key={e.id} value={e.id}>{e.name} — {e.position}</option>
              ))}
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Task name</Label>
            <Input placeholder="e.g. Conduct interview" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Date</Label>
              <Select value={date} onChange={(e) => setDate(e.target.value)}>
                {WEEK.map((d) => (
                  <option key={d} value={d}>{formatDay(d)}</option>
                ))}
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Hours required</Label>
              <Input type="number" min={1} max={12} value={hours} onChange={(e) => setHours(e.target.value)} />
            </div>
          </div>
          <Button type="submit" className="w-full py-2.5">{editingId ? "Save Changes" : "Assign Task"}</Button>
        </form>
      </Card>

      <Card className="p-6">
        <h3 className="mb-4 text-lg font-bold">Assigned Tasks</h3>
        <ul className="max-h-[28rem] space-y-3 overflow-y-auto">
          {recent.length === 0 && <li className="text-sm text-slate-500">No tasks yet.</li>}
          {recent.map((t) => {
            const emp = employeeById(t.employeeId);
            return (
              <li key={t.id} className="flex items-center gap-3 rounded-lg border border-slate-200 p-3">
                <Avatar emp={emp} />
                <div className="min-w-0 flex-1">
                  <p className="flex items-center gap-1.5 truncate font-medium">
                    {t.name}
                    {t.completed && <span className="text-xs text-emerald-600">✓</span>}
                  </p>
                  <p className="text-xs text-slate-500">{emp?.name} • {formatDay(t.date)} • {t.hours}h</p>
                </div>
                <Button variant="ghost" className="px-2" onClick={() => startEdit(t)}>Edit</Button>
                <Button variant="ghost" className="px-2 text-rose-600" onClick={() => {
                  if (confirm("Delete this task?")) {
                    removeTask(t.id);
                    if (editingId === t.id) resetForm();
                  }
                }}>Delete</Button>
              </li>
            );
          })}
        </ul>
      </Card>
    </div>
  );
};

/* ----------------------------- Calendar -------------------------------- */

const Calendar = ({ tasks }) => {
  const today = new Date().toISOString().slice(0, 10);
  return (
    <>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-7">
        {WEEK.map((day, i) => {
          const dayTasks = tasks.filter((t) => t.date === day);
          const isToday = day === today;
          return (
            <Card key={day} className={`min-h-44 p-3 ${isToday ? "ring-2 ring-teal-500" : ""}`}>
              <div className="mb-2">
                <p className="text-xs font-semibold uppercase text-slate-400">{WEEKDAY_LABELS[i]}</p>
                <p className="text-sm font-bold">{formatDay(day)}</p>
              </div>
              <div className="space-y-2">
                {dayTasks.map((t) => {
                  const emp = employeeById(t.employeeId);
                  return (
                    <div key={t.id} className="rounded-md p-2 text-xs text-white" style={{ background: emp?.color }}>
                      <p className="font-semibold leading-tight">{t.name}</p>
                      <p className="opacity-85">{emp?.initials} • {t.hours}h</p>
                    </div>
                  );
                })}
                {dayTasks.length === 0 && <p className="text-xs text-slate-300">—</p>}
              </div>
            </Card>
          );
        })}
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        {employees.map((e) => (
          <span key={e.id} className="flex items-center gap-1.5 text-xs text-slate-500">
            <span className="size-3 rounded-full" style={{ background: e.color }} /> {e.name}
          </span>
        ))}
      </div>
    </>
  );
};

/* -------------------------- Hours Tracking ----------------------------- */

const Hours = ({ tasks }) => {
  const rows = employees.map((e) => {
    const empTasks = tasks.filter((t) => t.employeeId === e.id);
    const completed = empTasks.filter((t) => t.completed);
    const hoursUsed = empTasks.reduce((s, t) => s + t.hours, 0);
    return {
      ...e,
      tasksCompleted: completed.length,
      tasksTotal: empTasks.length,
      hoursUsed,
      remaining: Math.max(e.capacity - hoursUsed, 0),
    };
  });

  return (
    <Card className="overflow-hidden">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-slate-200 text-left text-slate-500">
            <th className="p-4">Employee</th>
            <th className="p-4 text-center">Tasks Completed</th>
            <th className="p-4 text-center">Hours Used</th>
            <th className="p-4 text-center">Remaining Hours</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id} className="border-b border-slate-100 last:border-0">
              <td className="p-4">
                <div className="flex items-center gap-3">
                  <Avatar emp={r} size={8} />
                  <div>
                    <p className="font-medium">{r.name}</p>
                    <p className="text-xs text-slate-500">{r.position}</p>
                  </div>
                </div>
              </td>
              <td className="p-4 text-center">{r.tasksCompleted} / {r.tasksTotal}</td>
              <td className="p-4 text-center font-medium">{r.hoursUsed}h</td>
              <td className="p-4 text-center">
                <span className={`font-medium ${r.remaining < 8 ? "text-amber-600" : "text-emerald-600"}`}>{r.remaining}h</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
};

/* ------------------------------ Reports -------------------------------- */

const Reports = ({ tasks }) => {
  const data = employees.map((e) => {
    const empTasks = tasks.filter((t) => t.employeeId === e.id);
    return { ...e, hours: empTasks.reduce((s, t) => s + t.hours, 0) };
  });
  const maxHours = Math.max(...data.map((d) => d.hours), 1);

  const totalTasks = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const completionRate = totalTasks ? Math.round((completed / totalTasks) * 100) : 0;

  const stats = [
    { label: "Total Tasks", value: totalTasks },
    { label: "Completed", value: completed },
    { label: "Completion Rate", value: `${completionRate}%` },
  ];

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map((s) => (
          <Card key={s.label} className="p-5">
            <p className="text-3xl font-bold">{s.value}</p>
            <p className="text-sm text-slate-500">{s.label}</p>
          </Card>
        ))}
      </div>

      <Card className="mt-6 p-6">
        <h3 className="mb-6 text-lg font-bold">Hours Worked by Employee</h3>
        <div className="flex h-64 items-end gap-4">
          {data.map((d) => (
            <div key={d.id} className="flex flex-1 flex-col items-center gap-2">
              <div className="flex w-full flex-1 items-end">
                <div
                  className="w-full rounded-t-md"
                  style={{ height: `${(d.hours / maxHours) * 100}%`, background: d.color }}
                  title={`${d.hours}h`}
                />
              </div>
              <span className="text-xs font-medium text-slate-600">{d.initials}</span>
              <span className="text-xs text-slate-400">{d.hours}h</span>
            </div>
          ))}
        </div>
      </Card>

      <Card className="mt-6 p-6">
        <h3 className="mb-4 text-lg font-bold">Task Completion Statistics</h3>
        <div className="space-y-4">
          {employees.map((e) => {
            const empTasks = tasks.filter((t) => t.employeeId === e.id);
            const done = empTasks.filter((t) => t.completed).length;
            const pct = empTasks.length ? Math.round((done / empTasks.length) * 100) : 0;
            return (
              <div key={e.id}>
                <div className="mb-1 flex items-center justify-between text-sm">
                  <span className="font-medium">{e.name}</span>
                  <span className="text-slate-500">{done}/{empTasks.length} • {pct}%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                  <div className="h-full rounded-full" style={{ width: `${pct}%`, background: e.color }} />
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </>
  );
};

/* ------------------------------- App ----------------------------------- */

const PAGE_META = {
  dashboard: { title: "HR Dashboard", subtitle: "Your team at a glance." },
  employees: { title: "Employees", subtitle: "Your HR team and current workloads." },
  scheduler: { title: "Task Scheduler", subtitle: "Assign work and balance your team's week." },
  calendar: { title: "Schedule Calendar", subtitle: "This week's assignments, color-coded by employee." },
  hours: { title: "Hours Tracking", subtitle: "Usage against weekly capacity." },
  reports: { title: "Reports", subtitle: "Hours worked and task completion insights." },
};

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [page, setPage] = useState("dashboard");
  const [tasks, setTasks] = useState(initialTasks);

  const addTask = (task) =>
    setTasks((prev) => [...prev, { ...task, id: `t${Date.now()}`, completed: false }]);
  const updateTask = (id, patch) =>
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...patch } : t)));
  const removeTask = (id) => setTasks((prev) => prev.filter((t) => t.id !== id));

  if (!loggedIn) return <Login onLogin={() => setLoggedIn(true)} />;

  const meta = PAGE_META[page];

  return (
    <AppLayout
      page={page}
      setPage={setPage}
      onLogout={() => setLoggedIn(false)}
      title={meta.title}
      subtitle={meta.subtitle}
    >
      {page === "dashboard" && <Dashboard tasks={tasks} />}
      {page === "employees" && <Employees />}
      {page === "scheduler" && (
        <Scheduler tasks={tasks} addTask={addTask} updateTask={updateTask} removeTask={removeTask} />
      )}
      {page === "calendar" && <Calendar tasks={tasks} />}
      {page === "hours" && <Hours tasks={tasks} />}
      {page === "reports" && <Reports tasks={tasks} />}
    </AppLayout>
  );
}
