import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@zendeskgarden/css-bedrock/dist/index.css'
import '../../../index.css'
import App from '../../App.jsx'
import PrototypeTools from '../../../prototype/PrototypeToolsGate.jsx'
import { CONTENT_BASELINE } from '../variants.js'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App
      mode="launchpad"
      highlightVariant={null}
      label={CONTENT_BASELINE.label}
      summary={CONTENT_BASELINE.summary}
      backHref="../"
      changes={CONTENT_BASELINE.changes}
    />
    <PrototypeTools />
  </StrictMode>,
)
