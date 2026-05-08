import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Services from './pages/Services'
import MachineRental from './pages/MachineRental'
import LaborHiring from './pages/LaborHiring'
import CropSelling from './pages/CropSelling'
import Bookings from './pages/Bookings'
import About from './pages/About'
import Contact from './pages/Contact'
import Learning from './pages/Learning'
import Profile from './pages/Profile'

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/machines" element={<MachineRental />} />
        <Route path="/workers" element={<LaborHiring />} />
        <Route path="/crops" element={<CropSelling />} />
        <Route path="/bookings" element={<Bookings />} />
        <Route path="/learn" element={<Learning />} />
        <Route path="/learning" element={<Learning />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  )
}