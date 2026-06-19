import { BrowserRouter, Route, Routes } from "react-router-dom"

import Login from "./pages/Login"
import DashboardLayout from "./pages/DashboardLayot"
import Dashboard from "./pages/Dashboard"
import Employees from "./pages/Employees"
import Tasks from "./pages/Tasks"
import Schedule from "./pages/Schedule"
import Hours from "./pages/Hours"
import Reports from "./pages/Reports"


const App = () => {
  return (
    <div>
      
      <BrowserRouter>
       

       <Routes>
        <Route path="/" element={<Login/>}/>
        <Route element={<DashboardLayout/>}>
          <Route path="/dashboard" element={<Dashboard/>}/>
          <Route path="/employee" element={<Employees/>}/>
          <Route path="/tasks" element={<Tasks/>}/>
          <Route path="/schedule" element={<Schedule/>}/>
          <Route path="/hours" element={<Hours/>}/>
          <Route path="/reports" element={<Reports/>}/>
        </Route>
       </Routes>
      
      </BrowserRouter>
      
    </div>
  )
}

export default App
