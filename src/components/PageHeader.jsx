import { Menu } from 'lucide-react'

const PageHeader = ({ title, subtitle, menuOpen, onMenuToggle }) => {
  return (
    <div className="mb-6 border-b border-gray-100 pb-4">
      <div className="flex items-start gap-3">
        <button
          type="button"
          onClick={onMenuToggle}
          className={`md:hidden shrink-0 p-2 rounded-lg bg-blue-950 text-white ${menuOpen ? 'invisible' : ''}`}
          aria-label="Open menu"
          tabIndex={menuOpen ? -1 : 0}
        >
          <Menu size={22} />
        </button>
        <div className="min-w-0">
          <h1 className="text-2xl sm:text-3xl font-bold">{title}</h1>
          {subtitle && (
            <p className="text-sm sm:text-base text-gray-500">{subtitle}</p>
          )}
        </div>
      </div>
    </div>
  )
}

export default PageHeader
