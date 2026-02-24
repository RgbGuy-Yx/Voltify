import { createRoot } from 'react-dom/client'
import './global.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import LenisScroll from './components/lenis-scroll'
import { AuthProvider } from './context/AuthContext'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <AuthProvider>
      <LenisScroll />
      <App />
    </AuthProvider>
  </BrowserRouter>,
)
