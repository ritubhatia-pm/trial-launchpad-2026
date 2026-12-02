import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@zendeskgarden/css-bedrock/dist/index.css'
import '../../../index.css'
import App from '../../App.jsx'
import PrototypeTools from '../../../prototype/PrototypeToolsGate.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App
      mode="launchpad"
      highlightVariant="pulse"
      label="A1 · Launchpad"
      summary="CTA breathe on Ask AI — launchpad-only review."
      backHref="../"
    />
    <PrototypeTools />
  </StrictMode>,
)
