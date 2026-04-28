import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { images } from '../data/images'
import { Rocket } from 'lucide-react'

const LazyImg = ({ src, alt, className }: { src: string; alt: string; className?: string }) => (
  <img src={src} alt={alt} className={className} loading="lazy" onLoad={e => (e.target as HTMLElement).classList.add('loaded')} />
)

export default function Login() {
  const { login } = useApp()
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [role, setRole] = useState<'farmer' | 'machine-owner' | 'worker' | 'buyer'>('farmer')

  const roles = [
    { key: 'farmer' as const, img: images.farmer1, label: 'Farmer' },
    { key: 'machine-owner' as const, img: images.tractor1, label: 'Machine Owner' },
    { key: 'worker' as const, img: images.farmer3, label: 'Worker' },
    { key: 'buyer' as const, img: images.paddy, label: 'Buyer' },
  ]

  const handleLogin = () => {
    if (!name.trim()) return
    login({ id: 'u1', name: name || 'Farmer', role, phone: phone || '+91 98765 43210', location: 'Coimbatore, Tamil Nadu', avatar: images.profileDefault, language: 'en' })
  }

  return (
    <div className="login-page">
      <LazyImg src={images.heroBanner} alt="Beautiful green farmland" className="login-hero-img" />
      <h1 className="login-title">AgriLink</h1>
      <p className="login-subtitle">New Tech for All Farmers</p>
      <div className="login-form">
        <div className="input-group">
          <label>Your Name</label>
          <input className="input-field" placeholder="Enter your name" value={name} onChange={e => setName(e.target.value)} />
        </div>
        <div className="input-group">
          <label>Phone Number</label>
          <input className="input-field" placeholder="+91 98765 43210" value={phone} onChange={e => setPhone(e.target.value)} />
        </div>
        <div className="input-group">
          <label>I am a...</label>
          <div className="role-selector">
            {roles.map(r => (
              <button key={r.key} className={`role-option ${role === r.key ? 'selected' : ''}`} onClick={() => setRole(r.key)}>
                <img src={r.img} alt={r.label} style={{ width: 40, height: 40, borderRadius: 10, objectFit: 'cover', margin: '0 auto 6px' }} />
                <div className="role-label">{r.label}</div>
              </button>
            ))}
          </div>
        </div>
        <button className="btn btn-primary btn-full" onClick={handleLogin} style={{ padding: '14px', fontSize: '1.1rem' }}>
          <Rocket size={18} /> Get Started
        </button>
      </div>
    </div>
  )
}
