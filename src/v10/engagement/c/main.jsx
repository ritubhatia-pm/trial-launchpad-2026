import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../../../index.css'
import EngagementApp from '../EngagementApp.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <EngagementApp
      variant="pulse"
      label="Variant C · Pulse"
      summary="Pulse rings on the four unfinished cards after the first checkmark lands."
    />
  </StrictMode>,
)
