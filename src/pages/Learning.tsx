import { useState, useMemo } from 'react'
import { useApp } from '../context/AppContext'
import { videos } from '../data/mockData'
import { Play, Eye, Globe, Download, Filter, Bookmark, X, BookOpen } from 'lucide-react'
import type { Video } from '../types'

const LazyImg = ({ src, alt, className, style }: { src: string; alt: string; className?: string; style?: React.CSSProperties }) => (
  <img src={src} alt={alt} className={className} style={style} loading="lazy" onLoad={e => (e.target as HTMLElement).classList.add('loaded')} />
)

export default function Learning() {
  const { t, language } = useApp()
  const [cat, setCat] = useState('all')
  const [playingVideo, setPlayingVideo] = useState<Video | null>(null)

  const cats = [
    { key: 'all', label: t('cat_all'), icon: <Filter size={14} /> },
    { key: 'Crop Cultivation', label: t('cat_Crop_Cultivation') },
    { key: 'Organic Farming', label: t('cat_Organic_Farming') },
    { key: 'Drone Spraying', label: t('cat_Drone_Spraying') },
    { key: 'Machinery Usage', label: t('cat_Machinery_Usage') },
    { key: 'Pest Control', label: t('cat_Pest_Control') },
    { key: 'Irrigation Methods', label: t('cat_Irrigation_Methods') },
    { key: 'Fertilizer Management', label: t('cat_Fertilizer_Management') },
    { key: 'Government Schemes', label: t('cat_Government_Schemes') },
    { key: 'Market Price Awareness', label: t('cat_Market_Price_Awareness') },
  ]

  const filtered = useMemo(() => {
    let list = videos;
    // First prioritize current language
    list.sort((a, b) => {
      if (a.language === language && b.language !== language) return -1;
      if (b.language === language && a.language !== language) return 1;
      return 0;
    });

    if (cat !== 'all') {
      list = list.filter(v => v.category === cat);
    }
    return list;
  }, [cat, language]);

  const relatedVideos = useMemo(() => {
    if (!playingVideo) return [];
    return videos
      .filter(v => v.id !== playingVideo.id && (v.category === playingVideo.category || v.language === playingVideo.language))
      .slice(0, 4);
  }, [playingVideo]);

  return (
    <div className="page" style={{ paddingBottom: '80px' }}>
      <div className="header" style={{ marginBottom: '16px' }}>
        <h1 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--primary)' }}>
          <BookOpen size={28} /> {t('learn')}
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '4px' }}>
          Learn modern agriculture techniques
        </p>
      </div>

      <div className="filter-row" style={{ paddingBottom: '8px', marginBottom: '16px' }}>
        {cats.map(c => (
          <button key={c.key} className={`filter-chip ${cat === c.key ? 'active' : ''}`} onClick={() => setCat(c.key)}>
            {c.icon} {c.label}
          </button>
        ))}
      </div>

      <div className="learning-grid">
        {filtered.map((v, i) => (
          <div key={v.id} className="video-card card" style={{ animationDelay: `${(i % 10) * 0.05}s` }}>
            <div className="video-thumb" style={{ overflow: 'hidden', borderRadius: '12px 12px 0 0', position: 'relative' }} onClick={() => setPlayingVideo(v)}>
              <LazyImg src={v.thumbnail} alt={v.title} className="video-thumb-img" style={{ width: '100%', height: '180px', objectFit: 'cover' }} />
              <div className="video-thumb-overlay" style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.3)' }} />
              <div className="play-btn" style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', background: 'rgba(255,255,255,0.9)', borderRadius: '50%', padding: '12px' }}>
                <Play size={24} fill="var(--primary)" color="var(--primary)" />
              </div>
              <span className="duration" style={{ position: 'absolute', bottom: '8px', right: '8px', background: 'rgba(0,0,0,0.8)', color: '#fff', padding: '2px 8px', borderRadius: '4px', fontSize: '0.75rem' }}>{v.duration}</span>
            </div>
            <div className="video-info" style={{ padding: '16px' }}>
              <h3 style={{ fontSize: '1.1rem', marginBottom: '8px', lineHeight: '1.4' }}>{v.title}</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '12px', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{v.description}</p>
              
              <div className="meta" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Eye size={14} /> {v.views.toLocaleString()}</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Globe size={14} /> {v.language.toUpperCase()}</span>
                </div>
                <span className="tag tag-green" style={{ fontSize: '0.7rem' }}>{t(`cat_${v.category.replace(/ /g, '_')}`)}</span>
              </div>

              <div style={{ display: 'flex', gap: '8px' }}>
                <button className="btn btn-primary" style={{ flex: 1, padding: '8px', fontSize: '0.9rem', gap: '6px' }} onClick={() => setPlayingVideo(v)}>
                  <Play size={16} fill="currentColor" /> {t('watch')}
                </button>
                <button className="btn btn-outline" style={{ padding: '8px', fontSize: '0.9rem', gap: '6px' }}>
                  <Bookmark size={16} /> {t('saveForLater')}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* VIDEO PLAYER MODAL */}
      {playingVideo && (
        <div className="modal-overlay" style={{ zIndex: 1000 }} onClick={e => { if (e.target === e.currentTarget) setPlayingVideo(null) }}>
          <div className="video-player-modal" style={{ background: 'var(--surface)', width: '100%', maxWidth: '800px', borderRadius: '16px', overflow: 'hidden', display: 'flex', flexDirection: 'column', maxHeight: '90vh' }}>
            <div className="video-player-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', background: '#000', color: '#fff' }}>
              <h3 style={{ margin: 0, fontSize: '1.1rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{playingVideo.title}</h3>
              <button onClick={() => setPlayingVideo(null)} style={{ background: 'transparent', color: '#fff', border: 'none', cursor: 'pointer', padding: '4px' }}><X size={24} /></button>
            </div>
            
            <div className="video-container" style={{ position: 'relative', paddingBottom: '56.25%', height: 0, background: '#000' }}>
              <iframe 
                src={`${playingVideo.youtubeUrl}?autoplay=1`}
                style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 'none' }}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
                title={playingVideo.title}
              />
            </div>

            <div className="video-player-content" style={{ padding: '20px', overflowY: 'auto' }}>
              <h2 style={{ fontSize: '1.3rem', marginBottom: '8px' }}>{playingVideo.title}</h2>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Eye size={16} /> {playingVideo.views.toLocaleString()} views</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Globe size={16} /> {playingVideo.language.toUpperCase()}</span>
                <span className="tag tag-green">{t(`cat_${playingVideo.category.replace(/ /g, '_')}`)}</span>
              </div>
              
              <div style={{ background: 'var(--background)', padding: '16px', borderRadius: '8px', marginBottom: '24px' }}>
                <p style={{ fontSize: '0.95rem', lineHeight: '1.6' }}>{playingVideo.description}</p>
              </div>

              <h4 style={{ fontSize: '1.1rem', marginBottom: '16px' }}>Related Videos</h4>
              <div className="related-videos" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {relatedVideos.map(rv => (
                  <div key={rv.id} className="related-video-card" style={{ display: 'flex', gap: '12px', cursor: 'pointer', padding: '8px', borderRadius: '8px', background: 'var(--background)' }} onClick={() => setPlayingVideo(rv)}>
                    <img src={rv.thumbnail} alt={rv.title} style={{ width: '120px', height: '68px', objectFit: 'cover', borderRadius: '6px' }} />
                    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                      <h5 style={{ fontSize: '0.9rem', marginBottom: '4px', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{rv.title}</h5>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{rv.duration} • {rv.views.toLocaleString()} views</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
