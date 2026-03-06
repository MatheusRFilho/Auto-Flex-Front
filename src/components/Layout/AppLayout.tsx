import { useState, type ReactNode } from 'react'
import { NavLink } from 'react-router-dom'
import ToastContainer from '../Toast/ToastContainer'

const navLinks = [
  { to: '/products', label: 'Produtos' },
  { to: '/raw-materials', label: 'Matérias-Primas' },
  { to: '/production', label: 'Sugestão de Produção' },
]

interface AppLayoutProps {
  children: ReactNode
}

export default function AppLayout({ children }: AppLayoutProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar desktop */}
      <aside className="hidden md:flex flex-col bg-gray-900 text-white w-64 shrink-0 min-h-screen">
        <div className="px-6 py-6 border-b border-gray-700">
          <h1 className="text-xl font-bold tracking-tight">AutoFlex</h1>
          <p className="text-xs text-gray-400 mt-1">Controle de Estoque</p>
        </div>
        <nav className="flex-1 px-3 py-4 flex flex-col gap-1">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors
                ${isActive
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-300 hover:bg-gray-800 hover:text-white'}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </aside>

      {/* Mobile header */}
      <div className="flex flex-col flex-1 min-w-0">
        <header className="md:hidden bg-gray-900 text-white px-4 py-3 flex items-center justify-between">
          <h1 className="font-bold text-lg">AutoFlex</h1>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-gray-300 hover:text-white"
            aria-label="Menu"
          >
            ☰
          </button>
        </header>

        {/* Mobile menu */}
        {menuOpen && (
          <nav className="md:hidden bg-gray-800 text-white px-4 py-2 flex flex-col gap-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-lg text-sm font-medium transition-colors
                  ${isActive ? 'bg-blue-600 text-white' : 'text-gray-300 hover:bg-gray-700'}`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        )}

        <main className="flex-1 p-4 md:p-6 overflow-auto">{children}</main>
      </div>

      <ToastContainer />
    </div>
  )
}
