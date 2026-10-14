import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../index.css'
import V4App from './V4App.jsx'
import PrototypeTools from '../prototype/PrototypeToolsGate.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <V4App />
    <PrototypeTools />
  </StrictMode>,
)
