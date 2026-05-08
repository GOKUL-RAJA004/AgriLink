import Header from './Header'
import Footer from './Footer'
import VoiceAssistant from './VoiceAssistant'
import BottomNav from './BottomNav'

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="site-wrapper">
      <Header />
      <main className="site-main">{children}</main>
      <Footer />
      <BottomNav />
      <VoiceAssistant />
    </div>
  )
}
