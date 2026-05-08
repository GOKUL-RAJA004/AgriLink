import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { images } from '../data/images'
import { Tractor, Users, Wheat, Plane, BookOpen, ShoppingCart, ArrowRight } from 'lucide-react'

const services = [
  { icon: <Tractor size={40} />, key: 'rentMachine', img: images.tractor1, path: '/machines', desc: 'Access a wide range of farming machinery including tractors, tillers, and harvesters on hourly or daily rental basis.' },
  { icon: <ShoppingCart size={40} />, key: 'buyMachines', img: images.harvester, path: '/machines', desc: 'Purchase quality farm equipment directly from verified sellers with warranty and support.' },
  { icon: <Users size={40} />, key: 'hireWorkers', img: images.farmer3, path: '/workers', desc: 'Find experienced agricultural workers for harvesting, planting, spraying, and other farm operations.' },
  { icon: <Wheat size={40} />, key: 'sellCrops', img: images.paddy, path: '/crops', desc: 'List your crops and connect with buyers directly. Get the best market prices for your produce.' },
  { icon: <Plane size={40} />, key: 'droneServices', img: images.drone1, path: '/machines', desc: 'Modern drone-based crop spraying and field monitoring services for precision agriculture.' },
  { icon: <BookOpen size={40} />, key: 'farmAdvisory', img: images.farmer1, path: '/about', desc: 'Expert guidance on crop selection, soil management, pest control, and modern farming techniques.' },
]

export default function Services() {
  const { t } = useApp()
  const nav = useNavigate()
  return (
    <div className="page-content">
      <div className="page-banner">
        <img src={images.fieldSunrise} alt="Services" className="page-banner-img" />
        <div className="page-banner-overlay" />
        <div className="page-banner-text">
          <h1>{t('ourServices')}</h1>
          <p>Complete agriculture solutions for modern farmers</p>
        </div>
      </div>
      <div className="container section">
        <div className="services-grid">
          {services.map((s, i) => (
            <div key={i} className="service-card" onClick={() => nav(s.path)}>
              <div className="service-card-img">
                <img src={s.img} alt={t(s.key)} loading="lazy" />
                <div className="service-card-overlay" />
              </div>
              <div className="service-card-body">
                <div className="service-icon">{s.icon}</div>
                <h3>{t(s.key)}</h3>
                <p>{s.desc}</p>
                <div style={{ marginTop: 16, display: 'flex', alignItems: 'center', gap: 4, fontWeight: 600, color: 'var(--primary)' }}>
                  {t('exploreServices')} <ArrowRight size={16} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
