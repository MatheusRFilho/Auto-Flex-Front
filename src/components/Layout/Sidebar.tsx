import { NavLink } from 'react-router-dom'

const navLinks = [
  { to: '/products', label: 'Produtos', icon: '📦' },
  { to: '/raw-materials', label: 'Matérias-Primas', icon: '🪵' },
  { to: '/production', label: 'Sugestão de Produção', icon: '🏭' },
]

export default function Sidebar() {
  return (
    <aside className="flex flex-col bg-gray-900 text-white w-64 min-h-screen shrink-0">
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
            <span>{link.icon}</span>
            <span>{link.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
