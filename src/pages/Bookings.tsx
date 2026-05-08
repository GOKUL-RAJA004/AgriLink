import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { machines, workers } from '../data/mockData'
import { Calendar, Clock, MapPin, IndianRupee, Tractor, Users, CheckCircle2, Loader2, CircleDot, PackageCheck, ChevronDown } from 'lucide-react'

const timeSlots = [
  { id: 'morning', label: 'Morning (6 AM - 12 PM)' },
  { id: 'afternoon', label: 'Afternoon (12 PM - 6 PM)' },
  { id: 'fullday', label: 'Full Day' },
  { id: 'custom', label: 'Custom Time' },
]

const statusIcon = (s: string) => {
  if (s === 'pending') return <Loader2 size={16} className="icon-spin" />
  if (s === 'confirmed') return <CheckCircle2 size={16} />
  if (s === 'in-progress') return <CircleDot size={16} />
  return <PackageCheck size={16} />
}

export default function Bookings() {
  const { t, bookings, addBooking } = useApp()
  const [tab, setTab] = useState<'book' | 'my'>('book')
  const [bookType, setBookType] = useState<'machine' | 'worker'>('machine')
  const [selectedItem, setSelectedItem] = useState('')
  const [date, setDate] = useState('')
  const [timeSlot, setTimeSlot] = useState('morning')
  const [duration, setDuration] = useState(2)
  const [showSuccess, setShowSuccess] = useState(false)
  const [statusFilter, setStatusFilter] = useState('all')

  const items = bookType === 'machine'
    ? machines.filter(m => m.available).slice(0, 20)
    : workers.filter(w => w.available).slice(0, 20)

  const handleBook = () => {
    if (!selectedItem || !date) return
    const item = bookType === 'machine'
      ? machines.find(m => m.id === selectedItem)
      : workers.find(w => w.id === selectedItem)
    if (!item) return
    const price = bookType === 'machine'
      ? (item as any).pricePerHour * duration
      : (item as any).dailyWage * duration
    addBooking({
      id: `b-${Date.now()}`, type: bookType, itemId: selectedItem,
      itemName: item.name, provider: bookType === 'machine' ? (item as any).owner : item.name,
      date, timeSlot: timeSlot as any, duration,
      durationUnit: bookType === 'machine' ? 'hours' : 'days',
      totalPrice: price, status: 'pending',
      location: item.location, bookedAt: new Date().toISOString(),
    })
    setShowSuccess(true)
    setTimeout(() => setShowSuccess(false), 3000)
    setSelectedItem(''); setDate(''); setDuration(2)
  }

  const filteredBookings = statusFilter === 'all'
    ? bookings
    : bookings.filter(b => b.status === statusFilter)

  return (
    <div className="page-content">
      <div className="page-banner short">
        <div className="page-banner-overlay" />
        <div className="page-banner-text"><h1>{t('myBookings')}</h1></div>
      </div>
      <div className="container section">
        <div className="booking-tabs">
          <button className={`booking-tab ${tab === 'book' ? 'active' : ''}`} onClick={() => setTab('book')}>
            {t('bookService')}
          </button>
          <button className={`booking-tab ${tab === 'my' ? 'active' : ''}`} onClick={() => setTab('my')}>
            {t('myBookings')}
          </button>
        </div>

        {tab === 'book' ? (
          <div className="booking-form-container">
            {showSuccess && (
              <div className="success-alert"><CheckCircle2 size={20} /> {t('bookingConfirmed')}</div>
            )}
            <div className="booking-form">
              <div className="form-group">
                <label>{t('services')}</label>
                <div className="type-toggle">
                  <button className={bookType === 'machine' ? 'active' : ''} onClick={() => { setBookType('machine'); setSelectedItem('') }}>
                    <Tractor size={18} /> {t('machines')}
                  </button>
                  <button className={bookType === 'worker' ? 'active' : ''} onClick={() => { setBookType('worker'); setSelectedItem('') }}>
                    <Users size={18} /> {t('workers')}
                  </button>
                </div>
              </div>

              <div className="form-group">
                <label>{bookType === 'machine' ? t('machines') : t('workers')}</label>
                <div className="select-wrapper">
                  <select value={selectedItem} onChange={e => setSelectedItem(e.target.value)}>
                    <option value="">Select...</option>
                    {items.map(item => (
                      <option key={item.id} value={item.id}>{item.name} - {item.location}</option>
                    ))}
                  </select>
                  <ChevronDown size={16} className="select-icon" />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label><Calendar size={16} /> {t('selectDate')}</label>
                  <input type="date" value={date} onChange={e => setDate(e.target.value)} min={new Date().toISOString().split('T')[0]} />
                </div>
                <div className="form-group">
                  <label><Clock size={16} /> {t('selectTime')}</label>
                  <div className="select-wrapper">
                    <select value={timeSlot} onChange={e => setTimeSlot(e.target.value)}>
                      {timeSlots.map(s => <option key={s.id} value={s.id}>{s.label}</option>)}
                    </select>
                    <ChevronDown size={16} className="select-icon" />
                  </div>
                </div>
              </div>

              <div className="form-group">
                <label>Duration ({bookType === 'machine' ? t('hours') + ' (min 2)' : t('days') + ' (min 1)'})</label>
                <input type="number" value={duration} min={bookType === 'machine' ? 2 : 1} onChange={e => setDuration(Number(e.target.value))} />
              </div>

              <button className="btn-book-full" onClick={handleBook} disabled={!selectedItem || !date}>
                {t('confirm')} {t('book')}
              </button>
            </div>
          </div>
        ) : (
          <div className="my-bookings">
            <div className="status-filters">
              {['all', 'pending', 'confirmed', 'in-progress', 'completed'].map(s => (
                <button key={s} className={`status-filter ${statusFilter === s ? 'active' : ''}`} onClick={() => setStatusFilter(s)}>
                  {s === 'all' ? 'All' : t(s === 'in-progress' ? 'inProgress' : s)}
                </button>
              ))}
            </div>
            {filteredBookings.length === 0 ? (
              <div className="empty-state"><p>{t('noResults')}</p></div>
            ) : (
              <div className="bookings-list">
                {filteredBookings.map(b => (
                  <div key={b.id} className="booking-item">
                    <div className="booking-item-header">
                      <div className="booking-item-name">
                        {b.type === 'machine' ? <Tractor size={18} /> : <Users size={18} />}
                        <h3>{b.itemName}</h3>
                      </div>
                      <span className={`status-badge status-${b.status}`}>
                        {statusIcon(b.status)} {t(b.status === 'in-progress' ? 'inProgress' : b.status)}
                      </span>
                    </div>
                    <div className="booking-item-details">
                      <span><Calendar size={14} /> {b.date}</span>
                      <span><Clock size={14} /> {b.timeSlot === 'morning' ? '6AM-12PM' : b.timeSlot === 'afternoon' ? '12PM-6PM' : b.timeSlot === 'fullday' ? 'Full Day' : 'Custom'}</span>
                      <span>{b.duration} {t(b.durationUnit === 'hours' ? 'hours' : 'days')}</span>
                      <span><MapPin size={14} /> {b.location}</span>
                      <span className="booking-cost"><IndianRupee size={14} />{b.totalPrice}</span>
                    </div>
                    <div className="booking-provider">Provider: {b.provider}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
