
import {Link} from "react-router-dom"


const Navbar = () => {
  return (
    <nav className="bg-blue-600 text-white p-4">
        <div className="flex gap-6">
            
            <Link to="/">Dashboard</Link>
            <Link to="/employee">Employees</Link>
            <Link to="/scheduler">Scheduler</Link>
            <Link to="/hours">Hours</Link>




        </div>
      
    </nav>
  )
}

export default Navbar
