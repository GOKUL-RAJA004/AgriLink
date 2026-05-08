import { useState, useMemo } from 'react'
import { useApp } from '../context/AppContext'
import { crops, marketPrices } from '../data/mockData'
import { Search, TrendingUp, TrendingDown, Phone, PlusCircle, CheckCircle, MapPin, Star, ArrowUpDown, Sparkles, Wheat, ShoppingCart, Clock, Package, Award, Leaf } from 'lucide-react'

const LazyImg = ({ src, alt, className }: { src: string; alt: string; className?: string }) => (
  <img src={src} alt={alt} className={className} loading="lazy" onLoad={e => (e.target as HTMLElement).classList.add('loaded')} />
)

type SortKey = 'price' | 'quantity' | 'quality' | 'recent'

export default function CropSelling() {
  const { t } = useApp()
  const [tab, setTab] = useState<'browse' | 'sell'>('browse')
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState<SortKey>('recent')
  const [locationFilter, setLocationFilter] = useState('all')
  const [cropFilter, setCropFilter] = useState('all')
  const [cropName, setCropName] = useState('')
  const [qty, setQty] = useState('')
  const [price, setPrice] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const locs = ['all', 'Salem', 'Erode', 'Namakkal', 'Coimbatore', 'Trichy', 'Karur']
  const cropNames = ['all', 'Paddy', 'Tomato', 'Onion', 'Coconut', 'Banana', 'Sugarcane', 'Turmeric', 'Maize', 'Groundnut']

  const bestDeal = useMemo(() =>
    crops.filter(c => c.expectedPrice <= c.marketPrice).sort((a, b) => (b.marketPrice - b.expectedPrice) - (a.marketPrice - a.expectedPrice))[0]
  , [])

  const filtered = useMemo(() => {
    let result = crops.filter(c =>
      (locationFilter === 'all' || c.location === locationFilter) &&
      (cropFilter === 'all' || c.name.toLowerCase().includes(cropFilter.toLowerCase())) &&
      (!search || c.name.toLowerCase().includes(search.toLowerCase()) || c.farmerName.toLowerCase().includes(search.toLowerCase()))
    )
    if (sort === 'price') result.sort((a, b) => a.expectedPrice - b.expectedPrice)
    else if (sort === 'quantity') result.sort((a, b) => b.quantity - a.quantity)
    else if (sort === 'quality') result.sort((a, b) => a.quality.localeCompare(b.quality))
    else if (sort === 'recent') result.sort((a, b) => b.postedDate.localeCompare(a.postedDate))
    return result
  }, [locationFilter, cropFilter, search, sort])

  const handleSubmit = () => {
    if (!cropName || !qty) return
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <div className="page">
      <div className="header" style={{ borderBottom: 'none', paddingBottom: 0 }}>
        <h1 style={{ display: 'flex', alignItems: 'center', gap: 8 }}><Wheat size={24} /> {t('sellCrops')}</h1>
      </div>

      <div style={{ display: 'flex', gap: 16, marginBottom: 32, flexWrap: 'wrap' }}>
        <button 
          onClick={() => setTab('sell')}
          style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '12px 24px', background: tab === 'sell' ? 'var(--primary)' : 'var(--white)', color: tab === 'sell' ? 'var(--white)' : 'var(--primary)', border: '2px solid var(--primary)', borderRadius: 30, fontWeight: 700, flex: 1, justifyContent: 'center', transition: 'all 0.2s', boxShadow: tab === 'sell' ? '0 4px 15px rgba(0, 105, 29, 0.2)' : 'none' }}
        >
          <PlusCircle size={20} /> {t('addCrop')}
        </button>
        <button 
          onClick={() => setTab('browse')}
          style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '12px 24px', background: tab === 'browse' ? 'var(--primary)' : 'var(--white)', color: tab === 'browse' ? 'var(--white)' : 'var(--primary)', border: '2px solid var(--primary)', borderRadius: 30, fontWeight: 700, flex: 1, justifyContent: 'center', transition: 'all 0.2s', boxShadow: tab === 'browse' ? '0 4px 15px rgba(0, 105, 29, 0.2)' : 'none' }}
        >
          <Search size={20} /> Browse
        </button>
      </div>

      {tab === 'browse' ? (
        <>
          {/* Smart Suggestion */}
          {bestDeal && (
            <div style={{ background: 'var(--white)', border: '2px solid var(--primary)', borderRadius: 16, padding: 24, marginBottom: 32, boxShadow: '0 8px 30px rgba(0, 105, 29, 0.1)', position: 'relative', overflow: 'hidden' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--secondary)', fontWeight: 800, fontSize: '1.2rem', marginBottom: 16 }}>
                <Sparkles size={24} /> Best Deal
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h3 style={{ fontSize: '1.4rem', fontWeight: 700, margin: '0 0 4px 0' }}>{bestDeal.name}</h3>
                  <p style={{ color: 'var(--text-secondary)', margin: 0 }}><MapPin size={14} style={{ display: 'inline', verticalAlign: 'middle' }} /> {bestDeal.farmerName}</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--primary)' }}>₹{bestDeal.expectedPrice}<small style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', fontWeight: 600 }}>/{bestDeal.unit}</small></div>
                  <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Market Price: <span style={{ textDecoration: 'line-through' }}>₹{bestDeal.marketPrice}</span></div>
                </div>
              </div>
            </div>
          )}

          <div className="section-title"><h2><TrendingUp size={24} /> {t('marketPrices')}</h2></div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 32 }}>
            {marketPrices.map((p, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', background: 'var(--white)', borderRadius: 12, border: '1px solid var(--border)', boxShadow: '0 2px 10px rgba(0,0,0,0.02)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  <div style={{ width: 48, height: 48, background: 'var(--primary-light)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)' }}>
                    <TrendingUp size={20} />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1.1rem', fontWeight: 700, margin: 0, color: 'var(--text-dark)' }}>{p.crop}</h4>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Live Market Rate</span>
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-dark)' }}>₹{p.price.toLocaleString()}<span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>/{p.unit}</span></div>
                  <span className={`price-change ${p.change >= 0 ? 'up' : 'down'}`} style={{ 
                    display: 'inline-flex', alignItems: 'center', gap: 4, padding: '4px 10px', borderRadius: 20, fontSize: '0.8rem', fontWeight: 700, marginTop: 4,
                    background: p.change >= 0 ? '#DCFCE7' : '#FEE2E2',
                    color: p.change >= 0 ? '#166534' : '#991B1B'
                  }}>
                    {p.change >= 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />} {Math.abs(p.change)}%
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="section-title"><h2><ShoppingCart size={18} /> Listed Crops</h2></div>

          <div className="search-bar">
            <Search size={20} color="var(--primary)" />
            <input placeholder="Search crops, farmers..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>

          <div className="sort-row">
            <span className="sort-label"><ArrowUpDown size={16} /> {t('sortBy')}:</span>
            {([['recent', 'Recent'], ['price', 'Price'], ['quantity', 'Qty'], ['quality', 'Grade']] as [SortKey, string][]).map(([key, label]) => (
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
            {cropNames.map(c => (
              <button key={c} className={`filter-chip ${cropFilter === c ? 'active' : ''}`} onClick={() => setCropFilter(c)}>
                {c === 'all' ? <><Leaf size={16} /> All Crops</> : c}
              </button>
            ))}
          </div>

          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: 16, fontWeight: 600 }}>{t('showing')} {filtered.length} {t('results')}</p>

          {filtered.length === 0 && (
            <div className="empty-state"><div className="icon"><Search size={32} color="var(--text-secondary)" /></div><p>{t('noResults')}</p></div>
          )}

          <div className="machines-grid" style={{ marginTop: 24 }}>
            {filtered.map((c, i) => (
              <div key={c.id} className="machine-card" style={{ animationDelay: `${Math.min(i, 10) * 0.03}s` }}>
                <div className="machine-card-img">
                  <LazyImg src={c.image} alt={`${c.name} from ${c.location}`} />
                  <span className={`availability-badge available`} style={{ background: c.quality === 'A' ? '#10B981' : c.quality === 'B' ? '#F59E0B' : '#EF4444' }}>
                    <Star size={10} style={{ display: 'inline', marginRight: 2 }} /> Grade {c.quality}
                  </span>
                </div>
                <div className="machine-card-body">
                  <h3>{c.name}</h3>
                  <div className="machine-meta">
                    <span style={{ fontSize: '1.2rem', color: 'var(--primary)' }}>₹{c.expectedPrice}<small style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>/{c.unit}</small></span>
                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Qty: {c.quantity} {c.unit}</span>
                  </div>
                  <div className="machine-info">
                    <span><MapPin size={14} />{c.location}</span>
                    <span style={{ color: 'var(--text-secondary)' }}>{c.farmerName}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: 12 }}>
                    <span>Market: ₹{c.marketPrice}/{c.unit}</span>
                    <span>{c.postedDate}</span>
                  </div>
                  <button className="btn-book" style={{ display: 'flex', justifyContent: 'center', gap: 8 }}>
                    <Phone size={16} /> {t('contact')}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="add-form">
          {submitted ? (
            <div className="payment-success">
              <div className="payment-check"><CheckCircle size={40} color="var(--primary)" /></div>
              <h2 style={{ fontWeight: 800, marginBottom: 8 }}>Crop Listed Successfully!</h2>
              <p style={{ color: 'var(--text-secondary)' }}>Buyers will contact you soon.</p>
            </div>
          ) : (
            <>
              <div className="input-group"><label>{t('cropName')}</label><input className="input-field" placeholder="e.g. Paddy, Tomato, Coconut" value={cropName} onChange={e => setCropName(e.target.value)} /></div>
              <div className="input-group"><label>{t('quantity')} (kg)</label><input type="number" className="input-field" placeholder="e.g. 500" value={qty} onChange={e => setQty(e.target.value)} /></div>
              <div className="input-group"><label>{t('expectedPrice')} (₹/kg)</label><input type="number" className="input-field" placeholder="e.g. 28" value={price} onChange={e => setPrice(e.target.value)} /></div>
              <div className="input-group"><label>{t('quality')}</label><select className="input-field"><option>Grade A</option><option>Grade B</option><option>Grade C</option></select></div>
              <button className="btn btn-primary btn-full" onClick={handleSubmit}><CheckCircle size={16} /> {t('sell')}</button>
            </>
          )}
        </div>
      )}
    </div>
  )
}
