import { useState } from "react";
import { useNavigate, Link } from "react-router-dom"
import {CalendarCheck,Mail,Lock} from "lucide-react"


const Login = () => {
    const navigate =useNavigate();
    const [email,setEmail] = useState("hr@shiftflow.com");
    const [password, setPassword] = useState("demo123");
    const submit = (e) => {
    e.preventDefault();
    navigate("/dashboard");
};

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      <div className="hidden lg:flex flex-col justify-between p-12 text-white bg-blue-950">
        <div className="flex items-center gap-2.5">
          <div className="size-10 rounded-xl bg-primary-foreground/15 grid place-items-center">
            <CalendarCheck className="size-5" />
          </div>
          <span className="font-display text-xl font-bold">ShiftFlow</span>
        </div>
        <div className="space-y-4 max-w-md">
          <h1 className="font-display text-4xl font-bold leading-tight">
            Schedule smarter. Track every hour.
          </h1>
          <p className="text-primary-foreground/80 text-lg">
            One workspace to assign tasks, balance workloads and keep your HR team perfectly in sync.
          </p>
        </div>
        <p className="text-sm text-primary-foreground/70">© {new Date().getFullYear()} ShiftFlow HR Suite</p>
      </div>

      <div className="flex items-center text-blue-950 justify-center p-6 md:p-12">
        <form onSubmit={submit} className="w-full max-w-sm space-y-6">
          <div className="space-y-1.5">
            <h2 className="text-2xl font-bold">Welcome back</h2>
            <p className="text-sm text-muted-foreground">Sign in to your HR dashboard.</p>
          </div>

          <div className="space-y-2">
            <label htmlFor="email" >Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="pl-9 border border-gray-200 rounded-lg shadow-sm p-2 w-full" required />
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="password">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="pl-9 border border-gray-200 rounded-lg shadow-sm p-2 w-full" required />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-950 text-white rounded-lg p-2 hover:text-blue-950 hover:bg-gray-300 transition"
           > Log in
           </button>
          <p className="text-center text-xs text-muted-foreground">
            Demo build — use any credentials. <Link to="/dashboard" className="text-primary font-medium">Skip to dashboard</Link>
          </p>
        </form>
      </div>
    </div>
  )
}

export default Login
