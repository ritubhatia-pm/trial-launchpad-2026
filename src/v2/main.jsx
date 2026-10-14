import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../index.css'
import V2App from './V2App.jsx'
import PrototypeTools from '../prototype/PrototypeToolsGate.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <V2App />
    <PrototypeTools />
  </StrictMode>,
)
