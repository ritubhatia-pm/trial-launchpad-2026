import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@zendeskgarden/css-bedrock/dist/index.css'
import '../../../../index.css'
import App from '../../../App.jsx'
import PrototypeTools from '../../../../prototype/PrototypeToolsGate.jsx'
import { getEngagementVariant } from '../../variants.js'

const variant = getEngagementVariant('b2')

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App
      mode="flow"
      highlightVariant={variant.highlightVariant}
      label="B2 · Full flow"
      summary="Sample ticket → drop-in → mask highlight on Ask AI."
      backHref="../../"
      changes={variant.changes}
    />
    <PrototypeTools />
  </StrictMode>,
)
