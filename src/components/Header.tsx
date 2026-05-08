import { useState } from 'react'
import { useLocation, useNavigate, Link } from 'react-router-dom'
import { useApp, LANG_MAP } from '../context/AppContext'
import type { Language } from '../types'
import { Globe, Check, X, Mic, Menu, ChevronDown } from 'lucide-react'
import logo from '../assets/logo.png'

const navLinks = [
  { path: '/', label: 'home' },
  { path: '/services', label: 'services' },
  { path: '/machines', label: 'machines' },
  { path: '/workers', label: 'workers' },
  { path: '/crops', label: 'crops' },
  { path: '/bookings', label: 'myBookings' },
  { path: '/learn', label: 'learn' },
  { path: '/about', label: 'about' },
  { path: '/contact', label: 'contact' },
]

export default function Header() {
  const location = useLocation()
  const navigate = useNavigate()
  const { t, language, setLanguage, toggleVoice } = useApp()
  const [showLang, setShowLang] = useState(false)
  const [mobileMenu, setMobileMenu] = useState(false)

  return (
    <>
      <header className="site-header">
        <div className="header-container">
          <Link to="/" className="header-logo">
            <img src={logo} alt="AgriLink Logo" className="logo-img" />
            <div className="logo-text">
              <span className="logo-name">AgriLink</span>
              <span className="logo-tagline">New Tech for All Farmers</span>
            </div>
          </Link>

          <nav className="header-nav desktop-only">
            {navLinks.map(link => (
              <Link
                key={link.path}
                to={link.path}
                className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
              >
                {t(link.label)}
              </Link>
            ))}
          </nav>

          <div className="header-actions">
            <button className="lang-btn" onClick={() => setShowLang(true)} aria-label="Language">
              <Globe size={18} />
              <span className="desktop-only">{LANG_MAP[language].label}</span>
              <ChevronDown size={14} className="desktop-only" />
            </button>

            <button className="voice-btn-header" onClick={toggleVoice} aria-label="Voice Assistant">
              <Mic size={18} />
            </button>

            <button className="mobile-menu-btn mobile-only" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Menu">
              <Menu size={24} />
            </button>
          </div>
        </div>

        {mobileMenu && (
          <div className="mobile-nav">
            {navLinks.map(link => (
              <Link
                key={link.path}
                to={link.path}
                className={`mobile-nav-link ${location.pathname === link.path ? 'active' : ''}`}
                onClick={() => setMobileMenu(false)}
              >
                {t(link.label)}
              </Link>
            ))}
          </div>
        )}
      </header>

      {showLang && (
        <div className="modal-overlay" onClick={e => { if (e.target === e.currentTarget) setShowLang(false) }}>
          <div className="lang-modal">
            <div className="lang-modal-header">
              <h2><Globe size={20} color="var(--primary)" /> {t('language')}</h2>
              <button onClick={() => setShowLang(false)}><X size={22} /></button>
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
    </>
  )
}
