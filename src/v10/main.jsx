import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../index.css'
import V7App from './V7App.jsx'
import PrototypeTools from '../prototype/PrototypeToolsGate.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <V7App />
    <PrototypeTools />
  </StrictMode>,
)
