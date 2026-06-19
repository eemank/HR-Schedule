import { BarChart, Calendar, CalendarCheck, Clock, LayoutDashboard, LogOut, Users, X } from 'lucide-react'

import { Link, NavLink } from 'react-router-dom';

const Sidebar = ({ open, setOpen }) => {
  const links=[
    {
      name:"Dashboard",
      path:"/dashboard",
      icon:<LayoutDashboard size={18}/>
    },
    {
      name:"Employees",
      path:"/employee",
      icon:<Users size={18}/>
    },
    {
      name:"Task Scheduler",
      path:"/tasks",
      icon:<CalendarCheck size={18}/>
    },
    {
      name:"Schedule",
      path:"/schedule",
      icon:<Calendar size={18}/>
    },
    {
      name:"Hours Tracking",
      path:"/hours",
      icon:<Clock size={18}/>
    },
    {
      name:"Reports",
      path:"/reports",
      icon:<BarChart size={18}/>
    },
    
    
  ];
  return (
    <aside
     className={`
     fixed top-0 left-0
     w-64 min-h-screen shrink-0
     bg-blue-950 text-white
     flex flex-col justify-between
     transition-transform duration-300 ease-in-out
     z-40
     ${open ? "translate-x-0" : "-translate-x-full"}
     md:translate-x-0 md:static md:flex
     `}>
      <div>
        <div className='p-5 flex items-center justify-between gap-3'>
          <div className='flex items-center gap-3 min-w-0'>
            <div className='w-10 h-10 bg-white rounded-full text-blue-900 flex items-center justify-center font-bold shrink-0'>
              HR
            </div>
            <div className='min-w-0'>
              <h2 className='font-semibold'>ShiftFlow</h2>
              <p className='text-xs text-gray-400'>HR Schedulng</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="md:hidden shrink-0 p-1.5 rounded-lg hover:bg-blue-900"
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>
        <nav className='mt-4 px-3'>
          {links.map((item) => (
            <NavLink
             key={item.path}
             to={item.path}
             end
             onClick={() => setOpen(false)}
             className={({ isActive }) =>
               `flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition ${
                 isActive
                   ? 'bg-white text-blue-900 font-medium'
                   : 'hover:bg-white hover:text-blue-900'
               }`
             }>
              {item.icon}
              <span>{item.name}</span>
            </NavLink>

          ))}
        </nav>
      </div>
      <div className='p-4 border-t '>
        <Link
        to="/"
        onClick={() => setOpen(false)}
        className='flex items-center gap-3 text-gray-300 hover:text-white'>
          <LogOut size={18} />
           Logout
        </Link>

      </div>
      
    </aside>
  )
}

export default Sidebar
