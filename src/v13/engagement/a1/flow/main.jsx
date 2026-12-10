import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@zendeskgarden/css-bedrock/dist/index.css'
import '../../../../index.css'
import App from '../../../App.jsx'
import PrototypeTools from '../../../../prototype/PrototypeToolsGate.jsx'
import { getEngagementVariant } from '../../variants.js'

const variant = getEngagementVariant('a1')

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App
      mode="flow"
      highlightVariant={variant.highlightVariant}
      guidanceAppearance={variant.guidanceAppearance}
      label={`${variant.badge} · Full flow`}
      summary={`${variant.title} — sample ticket → drop-in → tip + CTA pulse.`}
      backHref="../../"
      changes={variant.changes}
      showGuidanceSpec
    />
    <PrototypeTools />
  </StrictMode>,
)
