import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@zendeskgarden/css-bedrock/dist/index.css'
import '../../../../index.css'
import App from '../../../App.jsx'
import PrototypeTools from '../../../../prototype/PrototypeToolsGate.jsx'
import { getEngagementVariant } from '../../variants.js'

const variant = getEngagementVariant('c3')

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App
      mode="flow"
      highlightVariant={variant.highlightVariant}
      label="C3 · Full flow"
      summary="Sample ticket → drop-in → card + CTA breathe on Ask AI."
      backHref="../../"
      changes={variant.changes}
    />
    <PrototypeTools />
  </StrictMode>,
)
