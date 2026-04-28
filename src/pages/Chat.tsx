import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { chatThreads } from '../data/mockData'
import { ArrowLeft, Send } from 'lucide-react'

const LazyImg = ({ src, alt, className }: { src: string; alt: string; className?: string }) => (
  <img src={src} alt={alt} className={className} loading="lazy" onLoad={e => (e.target as HTMLElement).classList.add('loaded')} />
)

export default function Chat() {
  const { t } = useApp()
  const { id } = useParams()
  const navigate = useNavigate()
  const [input, setInput] = useState('')
  const [threads, setThreads] = useState(chatThreads)

  const activeThread = id ? threads.find(th => th.id === id) : null

  const sendMessage = () => {
    if (!input.trim() || !activeThread) return
    const newMsg = { id: `msg${Date.now()}`, senderId: 'me', text: input, timestamp: 'Now', type: 'sent' as const }
    setThreads(prev => prev.map(th =>
      th.id === activeThread.id ? { ...th, messages: [...th.messages, newMsg], lastMessage: input } : th
    ))
    setInput('')
    setTimeout(() => {
      const reply = { id: `msg${Date.now() + 1}`, senderId: 'other', text: 'Thanks! I will get back to you shortly.', timestamp: 'Now', type: 'received' as const }
      setThreads(prev => prev.map(th =>
        th.id === activeThread.id ? { ...th, messages: [...th.messages, reply], lastMessage: reply.text } : th
      ))
    }, 1500)
  }

  if (activeThread) {
    return (
      <div className="page" style={{ display: 'flex', flexDirection: 'column', paddingBottom: 'calc(var(--nav-height) + 8px)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
          <button onClick={() => navigate('/chat')} style={{ background: 'none' }}><ArrowLeft size={22} /></button>
          <LazyImg src={activeThread.avatar} alt={activeThread.name} className="avatar-img-sm" />
          <h2 style={{ fontWeight: 700, fontSize: '1rem' }}>{activeThread.name}</h2>
        </div>
        <div className="message-list">
          {activeThread.messages.map(m => (
            <div key={m.id} className={`message ${m.type}`}>
              <div>{m.text}</div>
              <div className="time">{m.timestamp}</div>
            </div>
          ))}
        </div>
        <div className="chat-input-bar">
          <input placeholder="Type a message..." value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && sendMessage()} />
          <button onClick={sendMessage}><Send size={18} /></button>
        </div>
      </div>
    )
  }

  return (
    <div className="page">
      <div className="header"><h1>💬 {t('chat')}</h1></div>
      <div className="chat-list">
        {threads.map(th => (
          <div key={th.id} className="chat-item" onClick={() => navigate(`/chat/${th.id}`)} style={{ cursor: 'pointer' }}>
            <LazyImg src={th.avatar} alt={th.name} className="chat-avatar-img" />
            <div className="chat-info">
              <h3>{th.name}</h3>
              <p>{th.lastMessage}</p>
            </div>
            <div className="chat-meta">
              <span className="time">{th.timestamp}</span>
              {th.unread > 0 && <span className="badge" style={{ position: 'static' }}>{th.unread}</span>}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
