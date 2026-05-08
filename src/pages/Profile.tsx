import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { images } from '../data/images'
import { MessageSquare, MapPin, BookOpen, HelpCircle, LogOut, Calendar, Clock, IndianRupee, ChevronRight, ClipboardList, Tractor, Users, Loader2, CheckCircle2, CircleDot, PackageCheck, User, Eye } from 'lucide-react'

const LazyImg = ({ src, alt, className }: { src: string; alt: string; className?: string }) => (
  <img src={src} alt={alt} className={className} loading="lazy" onLoad={e => (e.target as HTMLElement).classList.add('loaded')} />
)

const statusIcon = (s: string) => {
  if (s === 'pending') return <Loader2 size={14} />
  if (s === 'confirmed') return <CheckCircle2 size={14} />
  if (s === 'in-progress') return <CircleDot size={14} />
  return <PackageCheck size={14} />
}
const statusLabel2 = (s: string, t: (k:string)=>string) => t(s === 'in-progress' ? 'inProgress' : s)
const slotLabel = (s: string) => {
  if (s === 'morning') return '6 AM - 12 PM'
  if (s === 'afternoon') return '12 PM - 6 PM'
  if (s === 'fullday') return 'Full Day'
  return 'Custom'
}

export default function Profile() {
  const { user, t, bookings, updateBookingStatus, logout } = useApp()
  const navigate = useNavigate()

  const pending = bookings.filter(b => b.status === 'pending').length
  const confirmed = bookings.filter(b => b.status === 'confirmed').length
  const inProgress = bookings.filter(b => b.status === 'in-progress').length
  const completed = bookings.filter(b => b.status === 'completed').length

  const menuItems = [
    { icon: <MessageSquare size={20} color="var(--primary)" />, label: t('chat'), action: () => navigate('/chat') },
    { icon: <MapPin size={20} color="var(--primary)" />, label: t('map'), action: () => navigate('/map') },
    { icon: <BookOpen size={20} color="var(--primary)" />, label: t('learn'), action: () => navigate('/learn') },
    { icon: <HelpCircle size={20} color="var(--primary)" />, label: t('support'), action: () => navigate('/chat') },
  ]

  return (
    <div className="page">
      <div className="profile-header">
        <LazyImg src={images.profileDefault} alt={`${user?.name} profile photo`} className="profile-avatar-img" />
        <div className="profile-name">{user?.name}</div>
        <div className="profile-role">{user?.role}</div>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
          <MapPin size={14} /> {user?.location}
        </p>
      </div>



      {/* ═══ FULL MY BOOKINGS SECTION ═══ */}
      <div className="section-title"><h2><ClipboardList size={20} /> {t('myBookings')} ({bookings.length})</h2></div>

      {/* Status summary */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8, marginBottom: 16 }}>
        {[
          { label: 'Pending', count: pending, color: '#E65100', bg: '#FFF3E0' },
          { label: 'Confirmed', count: confirmed, color: 'var(--primary)', bg: '#E8F5E9' },
          { label: 'Active', count: inProgress, color: '#1565C0', bg: '#E3F2FD' },
          { label: 'Done', count: completed, color: '#7B1FA2', bg: '#F3E5F5' },
        ].map((s, i) => (
          <div key={i} style={{ background: s.bg, borderRadius: 10, padding: '10px 8px', textAlign: 'center' }}>
            <div style={{ fontSize: '1.2rem', fontWeight: 800, color: s.color }}>{s.count}</div>
            <div style={{ fontSize: '0.7rem', fontWeight: 600, color: s.color }}>{s.label}</div>
          </div>
        ))}
      </div>

      {bookings.length === 0 && (
        <div className="empty-state"><p>No bookings yet</p></div>
      )}

      {bookings.map(b => (
        <div key={b.id} className="booking-card" style={{ marginBottom: 10 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <h3 style={{ fontSize: '0.95rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 6 }}>
              {b.type === 'machine' ? <Tractor size={16} color="var(--primary)" /> : <Users size={16} color="var(--primary)" />}
              {b.itemName}
            </h3>
            <span className={`status status-${b.status}`} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              {statusIcon(b.status)} {statusLabel2(b.status, t)}
            </span>
          </div>

          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px 12px', marginBottom: 8 }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 3 }}><Calendar size={12} /> {b.date}</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 3 }}><Clock size={12} /> {slotLabel(b.timeSlot)}</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 3 }}><MapPin size={12} /> {b.location}</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 3 }}><User size={12} /> {b.provider}</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 3 }}><IndianRupee size={12} /> {b.totalPrice}</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 3 }}><Eye size={12} /> {b.duration} {b.durationUnit}</span>
          </div>

          {/* Status update buttons */}
          {b.status !== 'completed' && (
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {b.status === 'pending' && (
                <button className="btn btn-primary btn-sm" style={{ fontSize: '0.75rem', padding: '4px 10px' }} onClick={() => updateBookingStatus(b.id, 'confirmed')}>
                  <CheckCircle2 size={12} /> Confirm
                </button>
              )}
              {b.status === 'confirmed' && (
                <button className="btn btn-sm" style={{ fontSize: '0.75rem', padding: '4px 10px', background: '#1565C0', color: '#fff' }} onClick={() => updateBookingStatus(b.id, 'in-progress')}>
                  <CircleDot size={12} /> Start
                </button>
              )}
              {b.status === 'in-progress' && (
                <button className="btn btn-sm" style={{ fontSize: '0.75rem', padding: '4px 10px', background: '#7B1FA2', color: '#fff' }} onClick={() => updateBookingStatus(b.id, 'completed')}>
                  <PackageCheck size={12} /> Complete
                </button>
              )}
            </div>
          )}
        </div>
      ))}

      {/* Menu */}
      <div className="section-title" style={{ marginTop: 24 }}><h2>{t('menu')}</h2></div>
      <div className="profile-menu">
        {menuItems.map((item, i) => (
          <button key={i} className="profile-menu-item" onClick={item.action}>
            {item.icon}
            <span style={{ flex: 1, textAlign: 'left' }}>{item.label}</span>
            <ChevronRight size={18} color="var(--text-secondary)" />
          </button>
        ))}
      </div>

      <button className="btn btn-danger btn-full" style={{ marginTop: 24 }} onClick={logout}>
        <LogOut size={18} /> {t('logout')}
      </button>
    </div>
  )
}
