import { useLocation, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { Home, Grid, Tractor, Users, Wheat, BookOpen } from 'lucide-react'

export default function BottomNav() {
  const { t } = useApp()
  const location = useLocation()
  const nav = useNavigate()

  const navItems = [
    { path: '/', label: 'home', icon: <Home size={24} /> },
    { path: '/services', label: 'services', icon: <Grid size={24} /> },
    { path: '/machines', label: 'machines', icon: <Tractor size={24} /> },
    { path: '/workers', label: 'workers', icon: <Users size={24} /> },
    { path: '/crops', label: 'crops', icon: <Wheat size={24} /> },
    { path: '/learn', label: 'learn', icon: <BookOpen size={24} /> },
  ]

  return (
    <div className="bottom-nav">
      {navItems.map(item => (
        <button
          key={item.path}
          className={`bottom-nav-item ${location.pathname === item.path ? 'active' : ''}`}
          onClick={() => nav(item.path)}
        >
          <div className="bottom-nav-icon">{item.icon}</div>
          <span className="bottom-nav-label">{t(item.label)}</span>
        </button>
      ))}
    </div>
  )
}
