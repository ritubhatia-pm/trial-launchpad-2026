import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../index.css'
import V3App from './V3App.jsx'
import PrototypeTools from '../prototype/PrototypeToolsGate.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <V3App />
    <PrototypeTools />
  </StrictMode>,
)
