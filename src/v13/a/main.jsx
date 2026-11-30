import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@zendeskgarden/css-bedrock/dist/index.css'
import '../../index.css'
import App from '../App.jsx'
import PrototypeTools from '../../prototype/PrototypeToolsGate.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App
      highlightVariant="spotlight-strong"
      label="V13 · A Spotlight strong"
      summary="Full journey → sample ticket modal → stronger spotlight on unfinished essentials."
    />
    <PrototypeTools />
  </StrictMode>,
)
