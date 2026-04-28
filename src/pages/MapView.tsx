import { useApp } from '../context/AppContext'
import { images } from '../data/images'
import { MapPin, Tractor, Users } from 'lucide-react'

const LazyImg = ({ src, alt, className }: { src: string; alt: string; className?: string }) => (
  <img src={src} alt={alt} className={className} loading="lazy" onLoad={e => (e.target as HTMLElement).classList.add('loaded')} />
)

export default function MapView() {
  const { t } = useApp()
  const pins = [
    { img: images.tractor1, label: 'Tractor', top: '30%', left: '25%' },
    { img: images.drone1, label: 'Drone', top: '45%', left: '60%' },
    { img: images.farmer1, label: 'Worker', top: '55%', left: '35%' },
    { img: images.tiller, label: 'Tiller', top: '25%', left: '70%' },
    { img: images.farmer2, label: 'Worker', top: '65%', left: '50%' },
  ]

  return (
    <div className="page">
      <div className="header"><h1><MapPin size={22} style={{ display: 'inline', verticalAlign: 'middle' }} /> {t('map')}</h1></div>
      <div className="map-container" style={{ height: 380 }}>
        <LazyImg src={images.mapBg} alt="Satellite view of agricultural region" className="map-bg-img" />
        <div className="map-overlay" />
        {pins.map((p, i) => (
          <div key={i} className="map-pin" style={{ top: p.top, left: p.left, animationDelay: `${i * 0.3}s`, textAlign: 'center' }}>
            <img src={p.img} alt={p.label} style={{ width: 36, height: 36, borderRadius: '50%', border: '2px solid #fff', objectFit: 'cover', boxShadow: '0 2px 8px rgba(0,0,0,0.2)' }} />
            <div style={{ fontSize: '0.6rem', fontWeight: 700, background: '#fff', padding: '1px 6px', borderRadius: 4, marginTop: 2, boxShadow: '0 1px 4px rgba(0,0,0,0.15)' }}>{p.label}</div>
          </div>
        ))}
        {/* You marker */}
        <div className="map-pin" style={{ top: '50%', left: '45%', textAlign: 'center' }}>
          <div style={{ width: 14, height: 14, borderRadius: '50%', background: 'var(--primary)', border: '3px solid #fff', boxShadow: '0 0 0 4px rgba(0,105,29,0.2)' }} />
          <div style={{ fontSize: '0.6rem', fontWeight: 700, background: 'var(--primary)', color: '#fff', padding: '1px 6px', borderRadius: 4, marginTop: 2 }}>You</div>
        </div>
      </div>

      <div className="section-title"><h2>📋 Nearby Availability</h2></div>
      {[
        { icon: <Tractor size={24} />, img: images.tractor1, name: 'Tractors', count: 3, dist: '1-5 km' },
        { icon: <Tractor size={24} />, img: images.drone1, name: 'Drones', count: 2, dist: '5-15 km' },
        { icon: <Users size={24} />, img: images.farmer3, name: 'Workers', count: 8, dist: '1-7 km' },
      ].map((s, i) => (
        <div key={i} className="list-card">
          <div className="img-hover-zoom">
            <LazyImg src={s.img} alt={s.name} className="card-img" />
          </div>
          <div className="info">
            <h3>{s.name}</h3>
            <div className="meta"><span><MapPin size={12} /> {s.dist}</span></div>
          </div>
          <div className="actions"><span className="tag tag-green">{s.count} {t('available')}</span></div>
        </div>
      ))}
    </div>
  )
}
