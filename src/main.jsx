import { createRoot } from 'react-dom/client'
import './global.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import LenisScroll from './components/lenis-scroll'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <LenisScroll />
    <App />
  </BrowserRouter>,
)
