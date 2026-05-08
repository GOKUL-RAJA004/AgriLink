import { Routes, Route, Navigate } from 'react-router-dom'
import { SpeedInsights } from '@vercel/speed-insights/react'
import { useApp } from './context/AppContext'
import Layout from './components/Layout'
import Home from './pages/Home'
import MachineRental from './pages/MachineRental'
import LaborHiring from './pages/LaborHiring'
import CropSelling from './pages/CropSelling'
import Learning from './pages/Learning'
import Chat from './pages/Chat'
import Profile from './pages/Profile'
import Login from './pages/Login'
import MapView from './pages/MapView'

export default function App() {
  const { isLoggedIn } = useApp()

  if (!isLoggedIn) {
    return (
      <>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
        <SpeedInsights />
      </>
    )
  }

  return (
    <>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/machines" element={<MachineRental />} />
          <Route path="/workers" element={<LaborHiring />} />
          <Route path="/crops" element={<CropSelling />} />
          <Route path="/learn" element={<Learning />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/chat/:id" element={<Chat />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/map" element={<MapView />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
      <SpeedInsights />
    </>
  )
}
