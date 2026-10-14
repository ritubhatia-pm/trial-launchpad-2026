import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../index.css'
import V6App from './V6App.jsx'
import PrototypeTools from '../prototype/PrototypeToolsGate.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <V6App />
    <PrototypeTools />
  </StrictMode>,
)
