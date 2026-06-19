import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from '../components/Sidebar'

const DashboardLayout = () => {
  const [open, setOpen] = useState(false)

  return (
    <div className="flex min-h-screen overflow-x-hidden">
      {open && (
        <div
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />
      )}

      <Sidebar open={open} setOpen={setOpen} />

      <main className={`flex-1 min-w-0 w-full ${open ? 'max-md:overflow-hidden' : ''}`}>
        <Outlet context={{ menuOpen: open, onMenuToggle: () => setOpen((prev) => !prev) }} />
      </main>
      
    </div>
  )
}

export default DashboardLayout
