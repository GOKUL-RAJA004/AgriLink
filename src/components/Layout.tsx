import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useApp, LANG_MAP } from '../context/AppContext'
import type { Language } from '../types'
import VoiceAssistant from './VoiceAssistant'
import { Home, Tractor, Wheat, BookOpen, User, Globe, Check, X } from 'lucide-react'

const navItems = [
  { path: '/', icon: <Home size={22} />, labelKey: 'home' },
  { path: '/machines', icon: <Tractor size={22} />, labelKey: 'machines' },
  { path: '/crops', icon: <Wheat size={22} />, labelKey: 'crops' },
  { path: '/learn', icon: <BookOpen size={22} />, labelKey: 'learn' },
  { path: '/profile', icon: <User size={22} />, labelKey: 'profile' },
]

export default function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation()
  const navigate = useNavigate()
  const { t, language, setLanguage } = useApp()
  const [showLang, setShowLang] = useState(false)

  return (
    <>
      {/* Global Language Button — top-right, visible on all pages */}
      <button className="lang-fab" onClick={() => setShowLang(true)} aria-label="Language">
        <Globe size={16} />
        <span className="lang-fab-text">{t('language')}</span>
      </button>

      <main>{children}</main>
      <VoiceAssistant />

      {/* Language Bottom Sheet Modal */}
      {showLang && (
        <div className="modal-overlay" onClick={e => { if (e.target === e.currentTarget) setShowLang(false) }}>
          <div className="lang-sheet">
            <div className="modal-handle" />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <h2 style={{ fontSize: '1.15rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: 8 }}>
                <Globe size={20} color="var(--primary)" /> {t('language')}
              </h2>
              <button onClick={() => setShowLang(false)} style={{ background: 'none', padding: 4 }}><X size={22} /></button>
            </div>
            <div className="lang-grid">
              {(Object.keys(LANG_MAP) as Language[]).map(l => (
                <button
                  key={l}
                  className={`lang-option ${language === l ? 'selected' : ''}`}
                  onClick={() => { setLanguage(l); setShowLang(false) }}
                >
                  <span className="lang-label">{LANG_MAP[l].label}</span>
                  {language === l && <Check size={18} color="var(--primary)" />}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Bottom Navigation */}
      <nav className="bottom-nav">
        {navItems.map(item => (
          <button
            key={item.path}
            className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
            onClick={() => navigate(item.path)}
          >
            {item.icon}
            <span>{t(item.labelKey)}</span>
          </button>
        ))}
      </nav>
    </>
  )
}
