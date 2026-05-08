import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { MapPin, Phone, Mail, MessageCircle } from 'lucide-react'
import logo from '../assets/logo.png'

export default function Footer() {
  const { t } = useApp()
  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo">
              <img src={logo} alt="AgriLink" className="footer-logo-img" />
              <div>
                <h3>AgriLink</h3>
                <p className="footer-tagline">New Tech for All Farmers</p>
              </div>
            </div>
            <p className="footer-desc">
              {t('footerDesc')}
            </p>
          </div>

          <div className="footer-links">
            <h4>{t('services')}</h4>
            <Link to="/machines">{t('rentMachine')}</Link>
            <Link to="/workers">{t('hireWorkers')}</Link>
            <Link to="/crops">{t('sellCrops')}</Link>
            <Link to="/bookings">{t('myBookings')}</Link>
          </div>

          <div className="footer-links">
            <h4>{t('about')}</h4>
            <Link to="/about">{t('aboutAgriLink')}</Link>
            <Link to="/services">{t('ourServices')}</Link>
            <Link to="/contact">{t('contactUs')}</Link>
          </div>

          <div className="footer-contact">
            <h4>{t('contact')}</h4>
            <p><Phone size={14} /> +91 98765 43210</p>
            <p><Mail size={14} /> support@agrilink.in</p>
            <p><MapPin size={14} /> Coimbatore, Tamil Nadu</p>
            <a href="https://wa.me/919876543210" className="whatsapp-btn" target="_blank" rel="noopener noreferrer">
              <MessageCircle size={18} /> WhatsApp
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 AgriLink. {t('allRightsReserved')}</p>
          <div className="social-links">
            <a href="#" aria-label="Facebook">FB</a>
            <a href="#" aria-label="Twitter">TW</a>
            <a href="#" aria-label="Instagram">IG</a>
            <a href="#" aria-label="YouTube">YT</a>
          </div>
        </div>
      </div>
    </footer>
  )
}