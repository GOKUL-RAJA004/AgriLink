import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { weatherData, marketPrices, machines } from '../data/mockData'
import { images } from '../data/images'
import { Tractor, Users, Wheat, Bot, MapPin, Cloud, Droplets, Wind, TrendingUp, TrendingDown, Calendar, Clock, IndianRupee, ChevronRight, Sparkles, UsersRound, Star, ShoppingCart, Handshake, ClipboardList, CircleDot, CheckCircle2, Loader2, PackageCheck } from 'lucide-react'

const LazyImg = ({ src, alt, className }: { src: string; alt: string; className?: string }) => (
  <img src={src} alt={alt} className={className} loading="lazy" onLoad={e => (e.target as HTMLElement).classList.add('loaded')} />
)

const statusIcon = (s: string) => {
  if (s === 'pending') return <Loader2 size={14} className="icon-spin" />
  if (s === 'confirmed') return <CheckCircle2 size={14} />
  if (s === 'in-progress') return <CircleDot size={14} />
  return <PackageCheck size={14} />
}

// statusLabel uses t() inside component instead

const slotLabel = (s: string) => {
  if (s === 'morning') return '6 AM - 12 PM'
  if (s === 'afternoon') return '12 PM - 6 PM'
  if (s === 'fullday') return 'Full Day'
  return 'Custom'
}

export default function Home() {
  const { user, t, language, bookings } = useApp()
  const navigate = useNavigate()
  const nearbyMachines = machines.filter(m => m.available).sort((a, b) => a.distance - b.distance).slice(0, 3)
  const activeBookings = bookings.filter(b => b.status !== 'completed').slice(0, 3)

  return (
    <div className="page">
      {/* Header */}
      <div className="header">
        <div>
          <h1 style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Wheat size={24} color="var(--primary)" /> {t('welcome')}
          </h1>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: 4 }}>
            <MapPin size={14} /> {user?.location}
          </p>
        </div>
      </div>

      {/* Banner with background image */}
      <div className="banner-with-img">
        <LazyImg src={images.heroBanner} alt="Lush green farmland at sunrise" className="banner-bg-img" />
        <div className="banner-overlay" />
        <div className="banner-content">
          <h3><Sparkles size={18} style={{ display: 'inline', verticalAlign: 'middle' }} /> {t('offers')}</h3>
          <p>{language === 'ta' ? 'குழு முன்பதிவில் 20% தள்ளுபடி!' : language === 'hi' ? 'ग्रुप बुकिंग पर 20% छूट!' : '20% off on group bookings this week!'}</p>
          <button className="btn btn-sm" style={{ background: '#fff', color: 'var(--primary)', marginTop: 10, fontWeight: 700 }} onClick={() => navigate('/machines')}>
            {t('book')} <ChevronRight size={16} />
          </button>
        </div>
      </div>

      {/* ═══ SELL/BUY & RENT/HIRE TABS ═══ */}
      <div className="section-title"><h2><Handshake size={20} /> {t('services')}</h2></div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 16 }}>
        {/* Sell / Buy */}
        <div className="card" style={{ textAlign: 'center', cursor: 'pointer', border: '2px solid var(--secondary)' }} onClick={() => navigate('/crops')}>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginBottom: 8 }}>
            <ShoppingCart size={22} color="var(--primary)" />
            <Wheat size={22} color="var(--secondary)" />
          </div>
          <h3 style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--primary)' }}>{t('sellBuy')}</h3>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: 4 }}>{t('sellCrops')}</p>
        </div>
        {/* Rent / Hire */}
        <div className="card" style={{ textAlign: 'center', cursor: 'pointer', border: '2px solid var(--primary)' }} onClick={() => navigate('/machines')}>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginBottom: 8 }}>
            <Tractor size={22} color="var(--primary)" />
            <Users size={22} color="var(--secondary)" />
          </div>
          <h3 style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--primary)' }}>{t('rentHire')}</h3>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: 4 }}>{t('rentMachine')}</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="section-title"><h2><Sparkles size={18} /> {t('quickActions')}</h2></div>
      <div className="quick-actions">
        {[
          { icon: <Tractor size={24} color="var(--primary)" />, label: t('rentMachine'), bg: '#E8F5E9', path: '/machines' },
          { icon: <Users size={24} color="#1565C0" />, label: t('hireWorkers'), bg: '#E3F2FD', path: '/workers' },
          { icon: <Wheat size={24} color="#E65100" />, label: t('sellCrops'), bg: '#FFF3E0', path: '/crops' },
          { icon: <Bot size={24} color="#7B1FA2" />, label: t('aiAssistant'), bg: '#F3E5F5', path: '' },
        ].map((a, i) => (
          <button key={i} className="quick-action-btn" onClick={() => a.path ? navigate(a.path) : document.querySelector<HTMLButtonElement>('.voice-fab')?.click()} style={{ animationDelay: `${i * 0.05}s` }}>
            <div className="icon" style={{ background: a.bg }}>{a.icon}</div>
            {a.label}
          </button>
        ))}
      </div>

      {/* ═══ MY BOOKINGS SHORTCUT ═══ */}
      {activeBookings.length > 0 && (
        <>
          <div className="section-title">
            <h2><ClipboardList size={20} /> {t('myBookings')}</h2>
            <button onClick={() => navigate('/profile')} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>{t('viewAll')} <ChevronRight size={14} /></button>
          </div>
          {activeBookings.map(b => (
            <div key={b.id} className="booking-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <h3 style={{ fontSize: '0.95rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 6 }}>
                  {b.type === 'machine' ? <Tractor size={16} /> : <Users size={16} />}
                  {b.itemName}
                </h3>
                <span className={`status status-${b.status}`} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  {statusIcon(b.status)} {t(b.status === 'in-progress' ? 'inProgress' : b.status)}
                </span>
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 3 }}><Calendar size={13} /> {b.date}</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 3 }}><Clock size={13} /> {slotLabel(b.timeSlot)}</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 3 }}><MapPin size={13} /> {b.location}</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 3 }}><IndianRupee size={13} /> {b.totalPrice}</span>
              </div>
            </div>
          ))}
        </>
      )}

      {/* Smart suggestion */}
      <div className="suggestion-card">
        <Sparkles size={24} color="#E65100" />
        <div className="text">
          <strong>{t('smartSuggestion')}:</strong> {language === 'ta' ? 'உங்கள் பகுதியில் ₹800/மணி டிராக்டர் கிடைக்கிறது' : 'Tractor available at best price near you!'}
        </div>
      </div>

      {/* Weather */}
      <div className="section-title"><h2><Cloud size={20} /> {t('weather')}</h2></div>
      <div className="weather-card-img">
        <LazyImg src={weatherData.icon} alt="Weather conditions over farmland" className="weather-bg-img" />
        <div className="weather-overlay" />
        <div className="weather-main">
          <div>
            <div className="weather-temp">{weatherData.temp}°C</div>
            <div style={{ fontSize: '0.9rem', opacity: 0.9 }}>{weatherData.condition}</div>
          </div>
        </div>
        <div className="weather-details">
          <span><Droplets size={14} /> {weatherData.humidity}%</span>
          <span><Wind size={14} /> {weatherData.windSpeed} km/h</span>
          <span><MapPin size={14} /> Coimbatore</span>
        </div>
        <div className="weather-forecast">
          {weatherData.forecast.map((f, i) => (
            <div key={i} className="forecast-day">
              <LazyImg src={f.icon} alt={`${f.day} forecast`} className="forecast-icon-img" />
              <div className="temp">{f.temp}°</div>
              <div>{f.day}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Market Prices */}
      <div className="section-title">
        <h2><TrendingUp size={20} /> {t('marketPrices')}</h2>
        <button onClick={() => navigate('/crops')}>{t('viewAll')} <ChevronRight size={14} style={{ display: 'inline', verticalAlign: 'middle' }} /></button>
      </div>
      <div className="price-list">
        {marketPrices.slice(0, 5).map((p, i) => (
          <div key={i} className="price-item">
            <span className="crop">{p.crop}</span>
            <span className="price"><IndianRupee size={14} style={{ display: 'inline', verticalAlign: 'middle' }} />{p.price.toLocaleString()}{p.unit}</span>
            <span className={`price-change ${p.change >= 0 ? 'up' : 'down'}`}>
              {p.change >= 0 ? <TrendingUp size={14} /> : <TrendingDown size={14} />} {Math.abs(p.change)}%
            </span>
          </div>
        ))}
      </div>

      {/* Nearby Services */}
      <div className="section-title">
        <h2><MapPin size={20} /> {t('nearbyServices')}</h2>
        <button onClick={() => navigate('/map')}>{t('map')} <ChevronRight size={14} style={{ display: 'inline', verticalAlign: 'middle' }} /></button>
      </div>
      {nearbyMachines.map(m => (
        <div key={m.id} className="list-card" onClick={() => navigate('/machines')} style={{ cursor: 'pointer' }}>
          <div className="img-hover-zoom">
            <LazyImg src={m.image} alt={m.name} className="card-img" />
          </div>
          <div className="info">
            <h3>{m.name}</h3>
            <div className="meta">
              <span><MapPin size={12} /> {m.distance} {t('km')}</span>
              <span className="stars"><Star size={12} fill="#FFC107" /> {m.rating}</span>
            </div>
            <div className="price-tag"><IndianRupee size={14} style={{ display: 'inline', verticalAlign: 'middle' }} />{m.pricePerHour}{t('perHour')}</div>
          </div>
          <div className="actions"><span className="tag tag-green">{t('available')}</span></div>
        </div>
      ))}

      {/* Group Booking */}
      <div className="group-banner">
        <h3><UsersRound size={20} style={{ display: 'inline', verticalAlign: 'middle' }} /> {t('groupBooking')}</h3>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: 4 }}>{t('saveMore')}</p>
        <button className="btn btn-primary btn-sm" style={{ marginTop: 10 }} onClick={() => navigate('/machines')}>
          {language === 'ta' ? 'இப்போது சேரவும்' : 'Join Now'} <ChevronRight size={14} />
        </button>
      </div>
    </div>
  )
}
