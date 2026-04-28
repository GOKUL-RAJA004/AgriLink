import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { videos } from '../data/mockData'
import { Play, Eye, Globe, Download, Filter } from 'lucide-react'

const LazyImg = ({ src, alt, className }: { src: string; alt: string; className?: string }) => (
  <img src={src} alt={alt} className={className} loading="lazy" onLoad={e => (e.target as HTMLElement).classList.add('loaded')} />
)

export default function Learning() {
  const { t } = useApp()
  const [cat, setCat] = useState('all')
  const cats = [
    { key: 'all', label: 'All', icon: <Filter size={14} /> },
    { key: 'machine-usage', label: 'Machines' },
    { key: 'crop-tips', label: 'Crop Tips' },
  ]
  const filtered = videos.filter(v => cat === 'all' || v.category === cat)

  return (
    <div className="page">
      <div className="header"><h1>📹 {t('learn')}</h1></div>
      <div className="filter-row">
        {cats.map(c => (
          <button key={c.key} className={`filter-chip ${cat === c.key ? 'active' : ''}`} onClick={() => setCat(c.key)}>
            {c.icon} {c.label}
          </button>
        ))}
      </div>
      {filtered.map((v, i) => (
        <div key={v.id} className="video-card" style={{ animationDelay: `${i * 0.05}s` }}>
          <div className="video-thumb" style={{ overflow: 'hidden' }}>
            <LazyImg src={v.thumbnail} alt={v.title} className="video-thumb-img" />
            <div className="video-thumb-overlay" />
            <div className="play-btn"><Play size={22} fill="var(--primary)" color="var(--primary)" /></div>
            <span className="duration">{v.duration}</span>
          </div>
          <div className="video-info">
            <h3>{v.title}</h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: 6 }}>{v.description}</p>
            <div className="meta" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Eye size={14} /> {v.views.toLocaleString()}</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Globe size={14} /> {v.language}</span>
              <span className="tag tag-green" style={{ fontSize: '0.7rem', display: 'flex', alignItems: 'center', gap: 3 }}><Download size={10} /> {t('offlineReady')}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
