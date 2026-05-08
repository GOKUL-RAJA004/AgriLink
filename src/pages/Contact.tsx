import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { images } from '../data/images'
import { Phone, Mail, MapPin, MessageCircle, Send, CheckCircle2 } from 'lucide-react'

export default function Contact() {
  const { t } = useApp()
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
    setTimeout(() => setSent(false), 4000)
    setForm({ name: '', phone: '', email: '', message: '' })
  }

  return (
    <div className="page-content">
      <div className="page-banner short">
        <img src={images.fieldSunrise} alt="Contact" className="page-banner-img" />
        <div className="page-banner-overlay" />
        <div className="page-banner-text"><h1>{t('contact')}</h1></div>
      </div>
      <div className="container section">
        <div className="contact-grid">
          <div className="contact-info">
            <h2>Get in Touch</h2>
            <p>Have questions about our services? We are here to help farmers succeed.</p>
            <div className="contact-details">
              <div className="contact-item"><Phone size={20} /><div><h4>Phone</h4><p>+91 98765 43210</p></div></div>
              <div className="contact-item"><Mail size={20} /><div><h4>Email</h4><p>support@agrilink.in</p></div></div>
              <div className="contact-item"><MapPin size={20} /><div><h4>Address</h4><p>Coimbatore, Tamil Nadu, India</p></div></div>
            </div>
            <a href="https://wa.me/919876543210" className="whatsapp-contact-btn" target="_blank" rel="noopener noreferrer">
              <MessageCircle size={20} /> Chat on WhatsApp
            </a>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            {sent && <div className="success-alert"><CheckCircle2 size={20} /> Message sent successfully!</div>}
            <div className="form-group">
              <label>Name</label>
              <input type="text" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required placeholder="Your name" />
            </div>
            <div className="form-group">
              <label>Phone</label>
              <input type="tel" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} required placeholder="+91 98765 43210" />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="email@example.com" />
            </div>
            <div className="form-group">
              <label>Message</label>
              <textarea value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} required rows={5} placeholder="How can we help you?" />
            </div>
            <button type="submit" className="btn-submit"><Send size={18} /> Send Message</button>
          </form>
        </div>
      </div>
    </div>
  )
}
