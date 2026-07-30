import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../index.css'
import V4App from './V4App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <V4App />
  </StrictMode>,
)
