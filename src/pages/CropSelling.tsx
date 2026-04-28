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
      <div className="header"><h1 style={{ display: 'flex', alignItems: 'center', gap: 8 }}><Wheat size={24} /> {t('sellCrops')}</h1></div>
      <div className="tabs">
        <button className={`tab ${tab === 'browse' ? 'active' : ''}`} onClick={() => setTab('browse')}><Search size={14} /> Browse</button>
        <button className={`tab ${tab === 'sell' ? 'active' : ''}`} onClick={() => setTab('sell')}><PlusCircle size={14} /> {t('addCrop')}</button>
      </div>

      {tab === 'browse' ? (
        <>
          {/* Smart Suggestion */}
          {bestDeal && (
            <div className="suggestion-card">
              <Sparkles size={22} color="#E65100" />
              <div className="text">
                <strong>Best Deal:</strong> {bestDeal.name} by {bestDeal.farmerName} — ₹{bestDeal.expectedPrice}/{bestDeal.unit} (Market: ₹{bestDeal.marketPrice})
              </div>
            </div>
          )}

          <div className="section-title"><h2><TrendingUp size={18} /> {t('marketPrices')}</h2></div>
          <div className="price-list" style={{ marginBottom: 20 }}>
            {marketPrices.map((p, i) => (
              <div key={i} className="price-item">
                <span className="crop">{p.crop}</span>
                <span className="price">₹{p.price.toLocaleString()}{p.unit}</span>
                <span className={`price-change ${p.change >= 0 ? 'up' : 'down'}`}>
                  {p.change >= 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />} {Math.abs(p.change)}%
                </span>
              </div>
            ))}
          </div>

          <div className="section-title"><h2><ShoppingCart size={18} /> Listed Crops</h2></div>

          <div className="search-bar">
            <Search size={18} color="var(--text-secondary)" />
            <input placeholder="Search crops, farmers..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>

          {/* Sort */}
          <div style={{ display: 'flex', gap: 6, marginBottom: 8, alignItems: 'center', flexWrap: 'wrap' }}>
            <ArrowUpDown size={14} color="var(--text-secondary)" />
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{t('sortBy')}:</span>
            {([['recent', 'Recent'], ['price', 'Price'], ['quantity', 'Qty'], ['quality', 'Grade']] as [SortKey, string][]).map(([key, label]) => (
              <button key={key} className={`filter-chip ${sort === key ? 'active' : ''}`} style={{ padding: '4px 10px', fontSize: '0.75rem' }} onClick={() => setSort(key)}>{label}</button>
            ))}
          </div>

          {/* Crop type filter */}
          <div className="filter-row">
            {cropNames.map(c => (
              <button key={c} className={`filter-chip ${cropFilter === c ? 'active' : ''}`} onClick={() => setCropFilter(c)}>
                {c === 'all' ? <><Leaf size={12} /> All</> : c}
              </button>
            ))}
          </div>

          {/* Location filter */}
          <div className="filter-row">
            {locs.map(l => (
              <button key={l} className={`filter-chip ${locationFilter === l ? 'active' : ''}`} onClick={() => setLocationFilter(l)}>
                {l === 'all' ? <><MapPin size={12} /> All</> : l}
              </button>
            ))}
          </div>

          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: 8 }}>{t('showing')} {filtered.length} {t('results')}</p>

          {filtered.length === 0 && (
            <div className="empty-state"><div className="icon"><Search size={32} color="var(--text-secondary)" /></div><p>{t('noResults')}</p></div>
          )}

          {filtered.map((c, i) => (
            <div key={c.id} className="crop-card" style={{ animationDelay: `${Math.min(i, 10) * 0.03}s` }}>
              <div className="crop-header">
                <LazyImg src={c.image} alt={`${c.name} from ${c.location}`} className="crop-img" />
                <div className="info" style={{ flex: 1 }}>
                  <h3>{c.name}</h3>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: 4 }}>
                    <MapPin size={12} /> {c.location} · {c.farmerName}
                  </p>
                </div>
                <span className={`tag ${c.quality === 'A' ? 'tag-green' : c.quality === 'B' ? 'tag-orange' : 'tag-red'}`}>
                  <Star size={10} /> Grade {c.quality}
                </span>
              </div>
              <div className="crop-details">
                <div className="crop-detail"><div className="label">{t('quantity')}</div><div className="value">{c.quantity} {c.unit}</div></div>
                <div className="crop-detail"><div className="label">{t('expectedPrice')}</div><div className="value">₹{c.expectedPrice}/{c.unit}</div></div>
                <div className="crop-detail"><div className="label">{t('marketPriceLabel')}</div><div className="value" style={{ color: 'var(--primary)' }}>₹{c.marketPrice}/{c.unit}</div></div>
                <div className="crop-detail"><div className="label">Posted</div><div className="value">{c.postedDate}</div></div>
              </div>
              <button className="btn btn-primary btn-full btn-sm"><Phone size={14} /> {t('contact')}</button>
            </div>
          ))}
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
