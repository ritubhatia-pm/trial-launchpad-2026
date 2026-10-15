import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../index.css'
import { setLoadPace } from '../retail-labs/loadPace'
import RetailLabsApp from '../retail-labs/RetailLabsApp.jsx'
import PrototypeTools from '../prototype/PrototypeToolsGate.jsx'

setLoadPace(0.5)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RetailLabsApp initialScreen="launchpad" />
    <PrototypeTools />
  </StrictMode>,
)
