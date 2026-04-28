import { useState, useMemo } from 'react'
import { useApp } from '../context/AppContext'
import { workers } from '../data/mockData'
import type { Worker } from '../types'
import { Search, MapPin, Star, CheckCircle, X, Minus, Plus, Briefcase, IndianRupee, ArrowUpDown, Sparkles, Trophy, Users, Info, Calendar, Clock } from 'lucide-react'

const LazyImg = ({ src, alt, className }: { src: string; alt: string; className?: string }) => (
  <img src={src} alt={alt} className={className} loading="lazy" onLoad={e => (e.target as HTMLElement).classList.add('loaded')} />
)

type SortKey = 'distance' | 'wage' | 'rating' | 'experience'
type TimeSlot = 'morning' | 'afternoon' | 'fullday'

const MIN_DAYS = 1

export default function LaborHiring() {
  const { t, addBooking } = useApp()
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState<SortKey>('distance')
  const [locationFilter, setLocationFilter] = useState('all')
  const [skillFilter, setSkillFilter] = useState('all')
  const [selected, setSelected] = useState<Worker | null>(null)
  const [days, setDays] = useState(MIN_DAYS)
  const [bookDate, setBookDate] = useState('')
  const [timeSlot, setTimeSlot] = useState<TimeSlot>('fullday')
  const [showSuccess, setShowSuccess] = useState(false)

  const locs = ['all', 'Salem', 'Erode', 'Namakkal', 'Coimbatore', 'Trichy', 'Karur']
  const skills = ['all', 'Harvesting', 'Planting', 'Tractor Driving', 'Spraying', 'Irrigation', 'Weeding']

  const topWorker = useMemo(() => workers.filter(w => w.available).sort((a, b) => b.rating - a.rating)[0], [])

  const filtered = useMemo(() => {
    let result = workers.filter(w =>
      (locationFilter === 'all' || w.location === locationFilter) &&
      (skillFilter === 'all' || w.skills.includes(skillFilter)) &&
      (!search || w.name.toLowerCase().includes(search.toLowerCase()) || w.skills.some(s => s.toLowerCase().includes(search.toLowerCase())))
    )
    if (sort === 'distance') result.sort((a, b) => a.distance - b.distance)
    else if (sort === 'wage') result.sort((a, b) => a.dailyWage - b.dailyWage)
    else if (sort === 'rating') result.sort((a, b) => b.rating - a.rating)
    else if (sort === 'experience') result.sort((a, b) => b.experience - a.experience)
    return result
  }, [locationFilter, skillFilter, search, sort])

  const calcTotal = () => selected ? selected.dailyWage * Math.max(days, MIN_DAYS) * (timeSlot === 'fullday' ? 1 : 0.6) : 0

  const handleHire = () => {
    if (!selected || !bookDate) return
    addBooking({
      id: `b${Date.now()}`, type: 'worker', itemId: selected.id, itemName: selected.name,
      provider: selected.name, date: bookDate, timeSlot, duration: Math.max(days, MIN_DAYS),
      durationUnit: 'days', totalPrice: Math.round(calcTotal()), status: 'confirmed',
      location: selected.location, bookedAt: new Date().toISOString()
    })
    setShowSuccess(true)
    setTimeout(() => { setShowSuccess(false); setSelected(null); setDays(MIN_DAYS) }, 2500)
  }

  return (
    <div className="page">
      <div className="header"><h1 style={{ display: 'flex', alignItems: 'center', gap: 8 }}><Users size={24} /> {t('hireWorkers')}</h1></div>

      {topWorker && (
        <div className="suggestion-card">
          <Sparkles size={22} color="#E65100" />
          <div className="text"><strong>{t('smartSuggestion')}:</strong> {topWorker.name} (★{topWorker.rating}) — {topWorker.distance} km, ₹{topWorker.dailyWage}/day</div>
          <button className="btn btn-primary btn-sm" onClick={() => setSelected(topWorker)}>Hire</button>
        </div>
      )}

      <div className="search-bar">
        <Search size={18} color="var(--text-secondary)" />
        <input placeholder={t('search')} value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      <div style={{ display: 'flex', gap: 6, marginBottom: 8, alignItems: 'center', flexWrap: 'wrap' }}>
        <ArrowUpDown size={14} color="var(--text-secondary)" />
        <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{t('sortBy')}:</span>
        {([['distance', t('nearest')], ['wage', t('cheapest')], ['rating', t('topRated')], ['experience', 'Exp']] as [SortKey, string][]).map(([key, label]) => (
          <button key={key} className={`filter-chip ${sort === key ? 'active' : ''}`} style={{ padding: '4px 10px', fontSize: '0.75rem' }} onClick={() => setSort(key)}>{label}</button>
        ))}
      </div>

      <div className="filter-row">
        {locs.map(l => (
          <button key={l} className={`filter-chip ${locationFilter === l ? 'active' : ''}`} onClick={() => setLocationFilter(l)}>
            {l === 'all' ? <><MapPin size={12} /> All</> : l}
          </button>
        ))}
      </div>
      <div className="filter-row">
        {skills.map(s => (
          <button key={s} className={`filter-chip ${skillFilter === s ? 'active' : ''}`} onClick={() => setSkillFilter(s)}>
            {s === 'all' ? <><Briefcase size={12} /> All Skills</> : s}
          </button>
        ))}
      </div>

      <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: 8 }}>{t('showing')} {filtered.length} {t('results')}</p>

      {filtered.length === 0 && <div className="empty-state"><p>{t('noResults')}</p></div>}

      {filtered.map((w, i) => (
        <div key={w.id} className="list-card" style={{ animationDelay: `${Math.min(i, 10) * 0.03}s` }}>
          <LazyImg src={w.avatar} alt={`${w.name} - worker`} className="avatar-img" />
          <div className="info">
            <h3 style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              {w.name} {w.rating >= 4.8 && <Trophy size={14} color="#E65100" />}
            </h3>
            <div className="meta">
              <span style={{ display: 'flex', alignItems: 'center', gap: 3 }}><MapPin size={12} /> {w.distance} {t('km')} · {w.location}</span>
              <span className="stars" style={{ display: 'flex', alignItems: 'center', gap: 3 }}><Star size={12} fill="#FFC107" /> {w.rating}</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 3 }}><Briefcase size={12} /> {w.completedJobs}</span>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, margin: '4px 0' }}>
              {w.skills.slice(0, 3).map(s => <span key={s} className="tag tag-green" style={{ fontSize: '0.65rem' }}>{s}</span>)}
            </div>
            <div className="price-tag">₹{w.dailyWage}/day · {w.experience} {t('experience')}</div>
          </div>
          <div className="actions">
            <span className={`tag ${w.available ? 'tag-green' : 'tag-red'}`}>{w.available ? t('available') : t('unavailable')}</span>
            {w.available && <button className="btn btn-primary btn-sm" style={{ marginTop: 8 }} onClick={() => setSelected(w)}>{t('hire')}</button>}
          </div>
        </div>
      ))}

      {/* ═══ HIRE MODAL WITH TIME SLOTS ═══ */}
      {selected && !showSuccess && (
        <div className="modal-overlay" onClick={e => { if (e.target === e.currentTarget) setSelected(null) }}>
          <div className="modal-content">
            <div className="modal-handle" />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <h2 style={{ fontSize: '1.2rem', fontWeight: 800 }}>{t('hire')}</h2>
              <button onClick={() => setSelected(null)} style={{ background: 'none' }}><X size={22} /></button>
            </div>
            <div style={{ textAlign: 'center', marginBottom: 16 }}>
              <img src={selected.avatar} alt={selected.name} className="avatar-img-lg" loading="lazy" style={{ margin: '0 auto 12px' }} onLoad={e => (e.target as HTMLElement).classList.add('loaded')} />
              <h2 style={{ fontWeight: 800 }}>{selected.name}</h2>
              <p style={{ color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, fontSize: '0.85rem' }}>
                <Star size={14} fill="#FFC107" color="#FFC107" /> {selected.rating} · {selected.experience} yrs · {selected.completedJobs} jobs
              </p>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}><MapPin size={12} style={{ display: 'inline', verticalAlign: 'middle' }} /> {selected.location} · {selected.distance} km</p>
            </div>

            <div className="input-group">
              <label><Calendar size={14} style={{ display: 'inline', verticalAlign: 'middle' }} /> Start Date</label>
              <input type="date" className="input-field" value={bookDate} onChange={e => setBookDate(e.target.value)} />
            </div>

            <div className="input-group">
              <label><Clock size={14} style={{ display: 'inline', verticalAlign: 'middle' }} /> Time Slot</label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
                {([
                  { key: 'morning' as TimeSlot, label: 'Morning', sub: '6AM-12PM' },
                  { key: 'afternoon' as TimeSlot, label: 'Afternoon', sub: '12PM-6PM' },
                  { key: 'fullday' as TimeSlot, label: 'Full Day', sub: '6AM-6PM' },
                ]).map(s => (
                  <button key={s.key} className={`role-option ${timeSlot === s.key ? 'selected' : ''}`} onClick={() => setTimeSlot(s.key)} style={{ padding: 8 }}>
                    <div style={{ fontWeight: 700, fontSize: '0.8rem' }}>{s.label}</div>
                    <div style={{ fontSize: '0.65rem', color: 'var(--text-secondary)' }}>{s.sub}</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="input-group">
              <label>Number of Days — Min {MIN_DAYS} day</label>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16, justifyContent: 'center' }}>
                <button className="btn btn-outline btn-sm" onClick={() => setDays(Math.max(MIN_DAYS, days - 1))} disabled={days <= MIN_DAYS}><Minus size={16} /></button>
                <span style={{ fontSize: '1.5rem', fontWeight: 800, minWidth: 40, textAlign: 'center' }}>{days}</span>
                <button className="btn btn-outline btn-sm" onClick={() => setDays(days + 1)}><Plus size={16} /></button>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 12px', background: '#FFF3E0', borderRadius: 8, marginBottom: 12, fontSize: '0.8rem' }}>
              <Info size={16} color="#E65100" />
              <span>Minimum booking: <strong>{MIN_DAYS} day</strong>. {timeSlot !== 'fullday' ? 'Half-day rate: 60%' : 'Full day rate applied'}</span>
            </div>

            <div style={{ background: 'var(--bg)', padding: 14, borderRadius: 12, marginBottom: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                <span>{days} day(s) × ₹{selected.dailyWage}{timeSlot !== 'fullday' ? ' × 60%' : ''}</span>
                <strong>₹{Math.round(calcTotal())}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: '1.1rem', color: 'var(--primary)' }}>
                <span>{t('totalAmount')}</span><span><IndianRupee size={16} style={{ display: 'inline', verticalAlign: 'middle' }} />{Math.round(calcTotal())}</span>
              </div>
            </div>
            <button className="btn btn-primary btn-full" onClick={handleHire} disabled={!bookDate}><CheckCircle size={18} /> {t('hire')} & {t('payNow')}</button>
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
              <p style={{ color: 'var(--text-secondary)' }}>{t('upiPayment')} — ₹{selected ? Math.round(calcTotal()) : 0}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
