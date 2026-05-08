import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { images } from '../data/images'
import { machines, workers, videos, marketPrices } from '../data/mockData'
import {
  Tractor, Users, Wheat, BookOpen, TrendingUp, TrendingDown, Mic, ArrowRight,
  ChevronRight, Star, MapPin, IndianRupee, Play, Sparkles, BarChart3,
  Cloud, Droplets, Wind, Thermometer, Calendar, Clock, Zap, Shield, Award
} from 'lucide-react'

const LazyImg = ({ src, alt, className, style }: { src: string; alt: string; className?: string; style?: React.CSSProperties }) => (
  <img src={src} alt={alt} className={className} style={style} loading="lazy" onLoad={e => (e.target as HTMLElement).classList.add('loaded')} />
)

export default function Home() {
  const { t, language, bookings, toggleVoice } = useApp()
  const nav = useNavigate()

  const featuredMachines = machines.filter(m => m.available).slice(0, 3)
  const featuredWorkers = workers.filter(w => w.available).slice(0, 3)
  const recentBookings = bookings.slice(0, 2)

  const quickActions = [
    { icon: <Tractor size={28} />, title: t('rentMachine'), desc: t('rentMachineDesc'), path: '/machines' },
    { icon: <Users size={28} />, title: t('hireWorkers'), desc: t('hireWorkersDesc'), path: '/workers' },
    { icon: <Wheat size={28} />, title: t('sellCrops'), desc: t('sellCropsDesc'), path: '/crops' },
    { icon: <BookOpen size={28} />, title: t('learn'), desc: t('learnDesc'), path: '/learn' },
    { icon: <BarChart3 size={28} />, title: t('marketPrices'), desc: t('marketPricesDesc'), path: '/crops' },
    { icon: <Mic size={28} />, title: t('aiAssistant'), desc: t('aiAssistantDesc'), onClick: toggleVoice },
  ]

  const testimonials = [
    { name: 'Murugan K.', role: t('farmerCoimbatore'), text: t('testimonial1'), avatar: images.farmer1 },
    { name: 'Lakshmi S.', role: t('farmerSalem'), text: t('testimonial2'), avatar: images.farmer2 },
    { name: 'Ravi P.', role: t('farmerErode'), text: t('testimonial3'), avatar: images.farmer3 },
  ]

  return (
    <div className="home-page">

      {/* ===== HERO SECTION ===== */}
      <section className="hero-premium">
        <div className="hero-bg">
          <img src={images.heroBanner} alt="Farming landscape" />
        </div>
        <div className="hero-gradient" />
        <div className="hero-inner">
          <div className="hero-text">
            <div className="hero-badge">
              <Sparkles size={14} /> {t('heroBadge')}
            </div>
            <h1>{t('heroTitle')} <span className="highlight">{t('heroHighlight')}</span></h1>
            <p className="hero-sub">{t('heroSubtitle')}</p>
            <div className="hero-btns">
              <button className="btn-glow" onClick={() => nav('/services')}>
                {t('bookService')} <ArrowRight size={18} />
              </button>
              <button className="btn-outline-hero" onClick={() => nav('/learn')}>
                <BookOpen size={18} /> {t('exploreLearning')}
              </button>
            </div>
            <div className="hero-stats">
              <div className="hero-stat-card">
                <div className="stat-num">2,500+</div>
                <div className="stat-label">{t('farmers')}</div>
              </div>
              <div className="hero-stat-card">
                <div className="stat-num">500+</div>
                <div className="stat-label">{t('machines')}</div>
              </div>
              <div className="hero-stat-card">
                <div className="stat-num">24/7</div>
                <div className="stat-label">{t('support')}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== QUICK ACTIONS ===== */}
      <section className="quick-section">
        <div className="container">
          <div className="section-label">
            <h2>{t('quickActions')}</h2>
            <p>{t('quickActionsDesc')}</p>
          </div>
          <div className="qa-grid">
            {quickActions.map((a, i) => (
              <div key={i} className="qa-card animate-fade-up" style={{ animationDelay: `${i * 0.08}s` }}
                onClick={() => a.onClick ? a.onClick() : nav(a.path!)}>
                <div className="qa-icon">{a.icon}</div>
                <h3>{a.title}</h3>
                <p>{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== MARKET PRICES ===== */}
      <section className="market-section">
        <div className="container">
          <div className="section-head">
            <h2><TrendingUp size={24} color="var(--primary)" /> {t('marketPrices')}</h2>
            <button className="view-all" onClick={() => nav('/crops')}>{t('viewAll')} <ChevronRight size={16} /></button>
          </div>
          <div className="market-scroll">
            {marketPrices.map((p, i) => (
              <div key={i} className="market-card">
                <div className="mc-top">
                  <div className="mc-icon"><img src={images.paddy} alt={p.crop} /></div>
                  <div>
                    <div className="mc-name">{p.crop}</div>
                    <div className="mc-market">{t('liveMarketRate')}</div>
                  </div>
                </div>
                <div className="mc-price"><IndianRupee size={16} />{p.price.toLocaleString()}<span style={{fontSize:'0.8rem',color:'var(--text-secondary)',fontWeight:500}}>/{p.unit}</span></div>
                <span className={`mc-change ${p.change >= 0 ? 'up' : 'down'}`}>
                  {p.change >= 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />} {Math.abs(p.change)}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== WEATHER STRIP ===== */}
      <section style={{padding:'24px 0',background:'var(--bg)'}}>
        <div className="container">
          <div className="weather-strip">
            <div className="weather-chip">
              <div className="wc-icon"><Thermometer size={20} color="#EF4444" /></div>
              <div className="wc-info"><div className="wc-temp">32°C</div><div className="wc-label">Coimbatore</div></div>
            </div>
            <div className="weather-chip">
              <div className="wc-icon"><Cloud size={20} color="#3B82F6" /></div>
              <div className="wc-info"><div className="wc-temp">{t('partlyCloudy')}</div><div className="wc-label">{t('weather')}</div></div>
            </div>
            <div className="weather-chip">
              <div className="wc-icon"><Droplets size={20} color="#06B6D4" /></div>
              <div className="wc-info"><div className="wc-temp">72%</div><div className="wc-label">{t('humidity')}</div></div>
            </div>
            <div className="weather-chip">
              <div className="wc-icon"><Wind size={20} color="#8B5CF6" /></div>
              <div className="wc-info"><div className="wc-temp">12 km/h</div><div className="wc-label">{t('wind')}</div></div>
            </div>
            <div className="weather-chip" style={{background:'#FEF3C7',borderColor:'#F59E0B'}}>
              <div className="wc-icon"><Zap size={20} color="#D97706" /></div>
              <div className="wc-info"><div className="wc-temp" style={{color:'#92400E'}}>{t('farmTip')}</div><div className="wc-label" style={{color:'#B45309'}}>{t('farmTipText')}</div></div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FEATURED MACHINES ===== */}
      <section style={{padding:'64px 0',background:'var(--white)'}}>
        <div className="container">
          <div className="section-head">
            <h2>{t('featuredMachines')}</h2>
            <button className="view-all" onClick={() => nav('/machines')}>{t('viewAll')} <ChevronRight size={16} /></button>
          </div>
          <div className="machines-grid">
            {featuredMachines.map((m, i) => (
              <div key={m.id} className="machine-card animate-fade-up" style={{animationDelay:`${i*0.1}s`}}>
                <div className="machine-card-img">
                  <LazyImg src={m.image} alt={m.name} />
                  <span className="availability-badge available">{t('available')}</span>
                </div>
                <div className="machine-card-body">
                  <h3 style={{display:'flex',alignItems:'center',gap:6}}>
                    {m.name} {m.rating >= 4.8 && <Award size={14} color="#D4A017" />}
                  </h3>
                  <div className="machine-meta">
                    <span><IndianRupee size={14} />{m.pricePerHour}{t('perHour')}</span>
                    <span><IndianRupee size={14} />{m.pricePerDay}{t('perDay')}</span>
                  </div>
                  <div className="machine-info">
                    <span><MapPin size={14} />{m.distance} {t('km')}</span>
                    <span><Star size={14} fill="#f59e0b" color="#f59e0b" />{m.rating}</span>
                  </div>
                  <button className="btn-book" onClick={() => nav('/machines')}>{t('book')}</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== WORKERS ===== */}
      <section style={{padding:'64px 0',background:'var(--bg)'}}>
        <div className="container">
          <div className="section-head">
            <h2>{t('hireWorkers')}</h2>
            <button className="view-all" onClick={() => nav('/workers')}>{t('viewAll')} <ChevronRight size={16} /></button>
          </div>
          <div className="workers-grid">
            {featuredWorkers.map((w, i) => (
              <div key={w.id} className="worker-card animate-fade-up" style={{animationDelay:`${i*0.1}s`}}>
                <LazyImg src={w.avatar} alt={w.name} className="worker-avatar" />
                <div className="worker-info">
                  <h3>{w.name}</h3>
                  <p className="worker-skill">{w.skills[0]}</p>
                  <div className="worker-meta">
                    <span><IndianRupee size={14} />{w.dailyWage}{t('perDay')}</span>
                    <span><MapPin size={14} />{w.location}</span>
                  </div>
                  <div className="worker-rating"><Star size={14} fill="#f59e0b" color="#f59e0b" />{w.rating}</div>
                  <button className="btn-hire" onClick={() => nav('/workers')}>{t('hire')}</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== LEARNING PREVIEW ===== */}
      <section style={{padding:'64px 0',background:'var(--white)'}}>
        <div className="container">
          <div className="section-head">
            <h2><BookOpen size={24} color="var(--primary)" /> {t('learn')}</h2>
            <button className="view-all" onClick={() => nav('/learn')}>{t('viewAll')} <ChevronRight size={16} /></button>
          </div>
          <div className="learning-grid">
            {videos.slice(0, 3).map((v, i) => (
              <div key={v.id} className="video-card card animate-fade-up" style={{animationDelay:`${i*0.1}s`,cursor:'pointer'}} onClick={() => nav('/learn')}>
                <div style={{overflow:'hidden',borderRadius:'12px 12px 0 0',position:'relative'}}>
                  <LazyImg src={v.thumbnail} alt={v.title} style={{width:'100%',height:'180px',objectFit:'cover'}} />
                  <div style={{position:'absolute',top:0,left:0,right:0,bottom:0,background:'rgba(0,0,0,0.25)'}} />
                  <div style={{position:'absolute',top:'50%',left:'50%',transform:'translate(-50%,-50%)',background:'rgba(255,255,255,0.9)',borderRadius:'50%',padding:'14px',boxShadow:'0 4px 12px rgba(0,0,0,0.2)'}}>
                    <Play size={24} fill="var(--primary)" color="var(--primary)" />
                  </div>
                  <span style={{position:'absolute',bottom:8,right:8,background:'rgba(0,0,0,0.8)',color:'#fff',padding:'2px 10px',borderRadius:4,fontSize:'0.75rem',fontWeight:600}}>{v.duration}</span>
                </div>
                <div style={{padding:'16px'}}>
                  <h3 style={{fontSize:'1rem',fontWeight:700,marginBottom:4,display:'-webkit-box',WebkitLineClamp:2,WebkitBoxOrient:'vertical',overflow:'hidden'}}>{v.title}</h3>
                  <p style={{fontSize:'0.8rem',color:'var(--text-secondary)'}}>{v.views.toLocaleString()} {t('views')}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== AI ASSISTANT SECTION ===== */}
      <section className="ai-section">
        <div className="ai-inner">
          <div className="ai-text">
            <h2>{t('aiAssistant')} <Sparkles size={24} color="#D4A017" /></h2>
            <p>{t('aiDescription')}</p>
            <div className="ai-prompts">
              <div className="ai-prompt" onClick={toggleVoice}><Mic size={18} color="#D4A017" /> "{t('aiPrompt1')}"</div>
              <div className="ai-prompt" onClick={toggleVoice}><Mic size={18} color="#D4A017" /> "{t('aiPrompt2')}"</div>
              <div className="ai-prompt" onClick={toggleVoice}><Mic size={18} color="#D4A017" /> "{t('aiPrompt3')}"</div>
            </div>
            <button className="btn-glow" onClick={toggleVoice}><Mic size={18} /> {t('startVoiceAssistant')}</button>
          </div>
          <div className="ai-visual">
            <div className="ai-mic-big" onClick={toggleVoice}><Mic size={48} color="#fff" /></div>
          </div>
        </div>
      </section>

      {/* ===== BOOKINGS PREVIEW ===== */}
      {recentBookings.length > 0 && (
        <section style={{padding:'64px 0',background:'var(--bg)'}}>
          <div className="container">
            <div className="section-head">
              <h2>{t('myBookings')}</h2>
              <button className="view-all" onClick={() => nav('/bookings')}>{t('viewAll')} <ChevronRight size={16} /></button>
            </div>
            <div style={{display:'flex',flexDirection:'column',gap:12}}>
              {recentBookings.map(b => (
                <div key={b.id} className="booking-preview">
                  <div className={`bp-icon ${b.type}`}>
                    {b.type === 'machine' ? <Tractor size={22} /> : <Users size={22} />}
                  </div>
                  <div className="bp-info">
                    <h4>{b.itemName}</h4>
                    <p><Calendar size={12} style={{display:'inline',verticalAlign:'middle'}} /> {b.date} &bull; <Clock size={12} style={{display:'inline',verticalAlign:'middle'}} /> {b.timeSlot}</p>
                  </div>
                  <span className="bp-status" style={{
                    background: b.status === 'confirmed' ? '#DCFCE7' : b.status === 'pending' ? '#FEF3C7' : b.status === 'completed' ? '#F3E8FF' : '#DBEAFE',
                    color: b.status === 'confirmed' ? '#166534' : b.status === 'pending' ? '#92400E' : b.status === 'completed' ? '#6B21A8' : '#1E40AF'
                  }}>{t(b.status === 'in-progress' ? 'inProgress' : b.status)}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ===== TESTIMONIALS ===== */}
      <section className="testimonials-section">
        <div className="container">
          <div className="section-label" style={{textAlign:'center',marginBottom:48}}>
            <h2 style={{fontSize:'2rem',fontWeight:800,color:'var(--text-dark)',marginBottom:8}}>{t('farmerStories')}</h2>
            <p style={{color:'var(--text-secondary)'}}>{t('farmerStoriesDesc')}</p>
          </div>
          <div className="testimonial-grid">
            {testimonials.map((tm, i) => (
              <div key={i} className="testimonial-card animate-fade-up" style={{animationDelay:`${i*0.1}s`}}>
                <p className="tc-text">{tm.text}</p>
                <div className="tc-author">
                  <LazyImg src={tm.avatar} alt={tm.name} className="tc-avatar" />
                  <div>
                    <div className="tc-name">{tm.name}</div>
                    <div className="tc-role">{tm.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA BANNER ===== */}
      <section className="cta-section">
        <div className="cta-bg">
          <img src={images.fieldSunrise} alt="Farm field" className="cta-bg-img" />
          <div className="cta-overlay" />
        </div>
        <div className="cta-content">
          <h2>{t('ctaTitle')}</h2>
          <p>{t('ctaSubtitle')}</p>
          <button className="btn-glow" style={{fontSize:'1.1rem',padding:'16px 36px'}} onClick={() => nav('/services')}>{t('getStarted')} <ArrowRight size={20} /></button>
        </div>
      </section>
    </div>
  )
}