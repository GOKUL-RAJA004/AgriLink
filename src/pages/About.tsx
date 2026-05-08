import { useApp } from '../context/AppContext'
import { images } from '../data/images'
import { Shield, Users, Cpu, Leaf, Target, Award, Tractor } from 'lucide-react'
import logo from '../assets/logo.png'

const features = [
  { icon: <Tractor size={36} />, title: 'Machine Rental', desc: 'Access 500+ farming machines across Tamil Nadu' },
  { icon: <Users size={36} />, title: 'Labor Network', desc: '1000+ verified agricultural workers ready to work' },
  { icon: <Cpu size={36} />, title: 'Smart Technology', desc: 'AI-powered recommendations and voice assistance' },
  { icon: <Leaf size={36} />, title: 'Crop Market', desc: 'Direct farmer-to-buyer crop selling platform' },
  { icon: <Target size={36} />, title: 'Precision Farming', desc: 'Drone services for crop monitoring and spraying' },
  { icon: <Award size={36} />, title: 'Quality Assurance', desc: 'Verified providers with ratings and reviews' },
]

export default function About() {
  const { t } = useApp()
  return (
    <div className="page-content">
      <div className="page-banner">
        <img src={images.greenField} alt="About AgriLink" className="page-banner-img" />
        <div className="page-banner-overlay" />
        <div className="page-banner-text"><h1>{t('about')} AgriLink</h1></div>
      </div>
      <div className="container section">
        <div className="about-hero">
          <img src={logo} alt="AgriLink Logo" className="about-logo" />
          <h2>AgriLink – New Tech for All Farmers</h2>
          <p>AgriLink is a smart agriculture platform that connects local farmers with modern farming services. Our mission is to make technology accessible to every farmer, regardless of location or language.</p>
        </div>
        <div className="about-features-grid">
          {features.map((f, i) => (
            <div key={i} className="about-feature-card">
              <div className="about-feature-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
        <div className="about-stats">
          <div className="stat"><h3>500+</h3><p>Machines Available</p></div>
          <div className="stat"><h3>1000+</h3><p>Workers Registered</p></div>
          <div className="stat"><h3>50+</h3><p>Service Areas</p></div>
          <div className="stat"><h3>6</h3><p>Languages Supported</p></div>
        </div>
      </div>
    </div>
  )
}
