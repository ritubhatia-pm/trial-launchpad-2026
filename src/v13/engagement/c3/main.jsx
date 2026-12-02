import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@zendeskgarden/css-bedrock/dist/index.css'
import '../../../index.css'
import App from '../../App.jsx'
import PrototypeTools from '../../../prototype/PrototypeToolsGate.jsx'
import { getEngagementVariant } from '../variants.js'

const variant = getEngagementVariant('c3')

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App
      mode="launchpad"
      highlightVariant={variant.highlightVariant}
      label="C3 · Launchpad"
      summary="Card + CTA breathe — launchpad-only review."
      backHref="../"
      changes={variant.changes}
    />
    <PrototypeTools />
  </StrictMode>,
)
