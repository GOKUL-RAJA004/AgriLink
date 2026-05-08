import { useState, useMemo } from 'react'
import { useApp } from '../context/AppContext'
import { machines } from '../data/mockData'
import type { Machine } from '../types'
import { Search, MapPin, Star, Calendar, Clock, CheckCircle, X, Filter, ArrowUpDown, Sparkles, Trophy, AlertTriangle, Tractor, Info, IndianRupee } from 'lucide-react'

const LazyImg = ({ src, alt, className }: { src: string; alt: string; className?: string }) => (
  <img src={src} alt={alt} className={className} loading="lazy" onLoad={e => (e.target as HTMLElement).classList.add('loaded')} />
)

type SortKey = 'distance' | 'price' | 'rating'
type TimeSlot = 'morning' | 'afternoon' | 'fullday' | 'custom'

const MIN_HOURS = 2

export default function MachineRental() {
  const { t, addBooking } = useApp()
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState<SortKey>('distance')
  const [locationFilter, setLocationFilter] = useState('all')
  const [selected, setSelected] = useState<Machine | null>(null)
  const [bookDate, setBookDate] = useState('')
  const [timeSlot, setTimeSlot] = useState<TimeSlot>('morning')
  const [customTime, setCustomTime] = useState('')
  const [hours, setHours] = useState(MIN_HOURS)
  const [showSuccess, setShowSuccess] = useState(false)

  const types = [
    { key: 'all', label: 'All', icon: <Filter size={14} /> },
    { key: 'tractor', label: 'Tractor' }, { key: 'drone', label: 'Drone' },
    { key: 'harvester', label: 'Harvester' }, { key: 'plough', label: 'Plough' },
    { key: 'sprayer', label: 'Sprayer' }, { key: 'seeder', label: 'Seeder' },
  ]
  const locs = ['all', 'Salem', 'Erode', 'Namakkal', 'Coimbatore', 'Trichy', 'Karur']

  const nearest = useMemo(() => machines.filter(m => m.available).sort((a, b) => a.distance - b.distance)[0], [])

  const filtered = useMemo(() => {
    let result = machines.filter(m =>
      (filter === 'all' || m.type === filter) &&
      (locationFilter === 'all' || m.location === locationFilter) &&
      (!search || m.name.toLowerCase().includes(search.toLowerCase()) || m.location.toLowerCase().includes(search.toLowerCase()))
    )
    if (sort === 'distance') result.sort((a, b) => a.distance - b.distance)
    else if (sort === 'price') result.sort((a, b) => a.pricePerDay - b.pricePerDay)
    else if (sort === 'rating') result.sort((a, b) => b.rating - a.rating)
    return result
  }, [filter, locationFilter, search, sort])

  const calcTotal = () => {
    if (!selected) return 0
    if (timeSlot === 'fullday') return selected.pricePerDay
    return selected.pricePerHour * Math.max(hours, MIN_HOURS)
  }

  const getDuration = () => timeSlot === 'fullday' ? 8 : Math.max(hours, MIN_HOURS)

  const handleBook = () => {
    if (!selected || !bookDate) return
    addBooking({
      id: `b${Date.now()}`, type: 'machine', itemId: selected.id, itemName: selected.name,
      provider: selected.owner, date: bookDate, timeSlot, customTime: timeSlot === 'custom' ? customTime : undefined,
      duration: getDuration(), durationUnit: timeSlot === 'fullday' ? 'days' : 'hours',
      totalPrice: calcTotal(), status: 'confirmed', location: selected.location,
      bookedAt: new Date().toISOString()
    })
    setShowSuccess(true)
    setTimeout(() => { setShowSuccess(false); setSelected(null); setHours(MIN_HOURS) }, 2500)
  }

  return (
    <div className="page">
      <div className="header"><h1 style={{ display: 'flex', alignItems: 'center', gap: 8 }}><Tractor size={24} /> {t('rentMachine')}</h1></div>

      {nearest && (
        <div className="suggestion-card">
          <Sparkles size={22} color="#E65100" />
          <div className="text"><strong>{t('smartSuggestion')}:</strong> {nearest.name} — {nearest.distance} km, ₹{nearest.pricePerHour}/hr</div>
          <button className="btn btn-primary btn-sm" onClick={() => setSelected(nearest)}>{t('book')}</button>
        </div>
      )}

      <div className="search-bar">
        <Search size={20} color="var(--primary)" />
        <input placeholder="Search machines, tools..." value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      <div className="sort-row">
        <span className="sort-label"><ArrowUpDown size={16} /> {t('sortBy')}:</span>
        {([['distance', t('nearest')], ['price', t('cheapest')], ['rating', t('topRated')]] as [SortKey, string][]).map(([key, label]) => (
          <button key={key} className={`filter-chip ${sort === key ? 'active' : ''}`} onClick={() => setSort(key)}>
            {label}
          </button>
        ))}
      </div>

      <div className="filter-row">
        {locs.map(l => (
          <button key={l} className={`filter-chip ${locationFilter === l ? 'active' : ''}`} onClick={() => setLocationFilter(l)}>
            {l === 'all' ? <><MapPin size={16} /> All Locations</> : l}
          </button>
        ))}
      </div>

      <div className="filter-row">
        {types.map(tp => (
          <button key={tp.key} className={`filter-chip ${filter === tp.key ? 'active' : ''}`} onClick={() => setFilter(tp.key)}>
            {tp.key === 'all' ? <><Filter size={16} /> All Machines</> : tp.label}
          </button>
        ))}
      </div>

      <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: 16, fontWeight: 600 }}>{t('showing')} {filtered.length} {t('results')}</p>

      {filtered.length === 0 && <div className="empty-state"><p>{t('noResults')}</p></div>}

      <div className="machines-grid" style={{ marginTop: 24 }}>
        {filtered.map((m, i) => (
          <div key={m.id} className="machine-card" style={{ animationDelay: `${Math.min(i, 10) * 0.03}s` }}>
            <div className="machine-card-img">
              <LazyImg src={m.image} alt={m.name} />
              <span className={`availability-badge ${m.available ? 'available' : ''}`} style={m.available ? {} : { background: '#EF4444' }}>
                {m.available ? t('available') : t('unavailable')}
              </span>
            </div>
            <div className="machine-card-body">
              <h3 style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                {m.name} {m.rating >= 4.8 && <Trophy size={14} color="#E65100" />}
              </h3>
              <div className="machine-meta" style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span><IndianRupee size={14} />{m.pricePerHour}{t('perHour')}</span>
                  <span><IndianRupee size={14} />{m.pricePerDay}{t('perDay')}</span>
                </div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                  Buy: <IndianRupee size={12} />{m.buyPrice?.toLocaleString()}
                </div>
              </div>
              <div className="machine-info">
                <span><MapPin size={14} />{m.distance} {t('km')} · {m.location}</span>
                <span><Star size={14} fill="#f59e0b" color="#f59e0b" />{m.rating}</span>
              </div>
              <button 
                className="btn-book" 
                disabled={!m.available}
                style={!m.available ? { background: '#f3f4f6', color: '#9ca3af', cursor: 'not-allowed' } : {}}
                onClick={() => setSelected(m)}
              >
                {t('book')}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* ═══ BOOKING MODAL WITH TIME SLOTS ═══ */}
      {selected && !showSuccess && (
        <div className="modal-overlay" onClick={e => { if (e.target === e.currentTarget) setSelected(null) }}>
          <div className="modal-content">
            <div className="modal-handle" />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <h2 style={{ fontSize: '1.2rem', fontWeight: 800 }}>{t('book')}</h2>
              <button onClick={() => setSelected(null)} style={{ background: 'none' }}><X size={22} /></button>
            </div>
            <LazyImg src={selected.image} alt={selected.name} className="card-img-lg" />
            <h3 style={{ fontWeight: 700, marginBottom: 2 }}>{selected.name}</h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: 4 }}>{selected.description}</p>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: 16 }}>
              <MapPin size={12} style={{ display: 'inline', verticalAlign: 'middle' }} /> {selected.location} · Owner: {selected.owner}
            </p>

            <div className="input-group">
              <label><Calendar size={14} style={{ display: 'inline', verticalAlign: 'middle' }} /> {t('selectDate')}</label>
              <input type="date" className="input-field" value={bookDate} onChange={e => setBookDate(e.target.value)} />
            </div>

            {/* Time Slot Selection */}
            <div className="input-group">
              <label><Clock size={14} style={{ display: 'inline', verticalAlign: 'middle' }} /> Select Time Slot</label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                {([
                  { key: 'morning' as TimeSlot, label: 'Morning', sub: '6 AM - 12 PM' },
                  { key: 'afternoon' as TimeSlot, label: 'Afternoon', sub: '12 PM - 6 PM' },
                  { key: 'fullday' as TimeSlot, label: 'Full Day', sub: '6 AM - 6 PM' },
                  { key: 'custom' as TimeSlot, label: 'Custom', sub: 'Pick time' },
                ]).map(s => (
                  <button key={s.key} className={`role-option ${timeSlot === s.key ? 'selected' : ''}`} onClick={() => setTimeSlot(s.key)} style={{ padding: 10 }}>
                    <div style={{ fontWeight: 700, fontSize: '0.85rem' }}>{s.label}</div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>{s.sub}</div>
                  </button>
                ))}
              </div>
            </div>

            {timeSlot === 'custom' && (
              <div className="input-group">
                <label>Custom Start Time</label>
                <input type="time" className="input-field" value={customTime} onChange={e => setCustomTime(e.target.value)} />
              </div>
            )}

            {timeSlot !== 'fullday' && (
              <div className="input-group">
                <label>Duration (hours) — Min {MIN_HOURS} hrs</label>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, justifyContent: 'center' }}>
                  <button className="btn btn-outline btn-sm" onClick={() => setHours(Math.max(MIN_HOURS, hours - 1))} disabled={hours <= MIN_HOURS}>-</button>
                  <span style={{ fontSize: '1.3rem', fontWeight: 800, minWidth: 40, textAlign: 'center' }}>{hours}h</span>
                  <button className="btn btn-outline btn-sm" onClick={() => setHours(hours + 1)}>+</button>
                </div>
              </div>
            )}

            {/* Minimum duration notice */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 12px', background: '#FFF3E0', borderRadius: 8, marginBottom: 12, fontSize: '0.8rem' }}>
              <Info size={16} color="#E65100" />
              <span>Minimum booking: <strong>{MIN_HOURS} hours</strong> or half-day</span>
            </div>

            <div style={{ background: 'var(--bg)', padding: 14, borderRadius: 12, marginBottom: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4, fontSize: '0.9rem' }}>
                <span>{timeSlot === 'fullday' ? '1 day' : `${getDuration()} hrs`} × ₹{timeSlot === 'fullday' ? selected.pricePerDay : selected.pricePerHour}</span>
                <strong>₹{calcTotal()}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: '1.1rem', color: 'var(--primary)' }}>
                <span>{t('totalAmount')}</span><span>₹{calcTotal()}</span>
              </div>
            </div>
            <button className="btn btn-primary btn-full" onClick={handleBook} disabled={!bookDate}>
              <CheckCircle size={18} /> {t('confirm')} & {t('payNow')}
            </button>
            <button className="btn btn-outline btn-full" style={{ marginTop: 8 }} onClick={() => setSelected(null)}>{t('cancel')}</button>
          </div>
        </div>
      )}

      {showSuccess && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="payment-success">
              <div className="payment-check"><CheckCircle size={40} color="var(--primary)" /></div>
              <h2 style={{ fontWeight: 800, marginBottom: 8 }}>{t('bookingConfirmed')}</h2>
              <p style={{ color: 'var(--text-secondary)' }}>{t('upiPayment')} — ₹{selected ? calcTotal() : 0}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
