import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../index.css'
import V5App from './V5App.jsx'
import PrototypeTools from '../prototype/PrototypeToolsGate.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <V5App />
    <PrototypeTools />
  </StrictMode>,
)
