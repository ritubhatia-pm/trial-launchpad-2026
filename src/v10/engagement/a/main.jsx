import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../../../index.css'
import EngagementApp from '../EngagementApp.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <EngagementApp
      variant="spotlight"
      label="Variant A · Spotlight"
      summary="Only the first card is done; the other four stay spotlighted."
    />
  </StrictMode>,
)
