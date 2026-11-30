import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../../../index.css'
import EngagementApp from '../EngagementApp.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <EngagementApp
      variant="almost-done"
      label="Variant B · Almost there"
      summary="Banner + Recommended pills on the four remaining essentials."
    />
  </StrictMode>,
)
