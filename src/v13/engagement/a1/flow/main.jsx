import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@zendeskgarden/css-bedrock/dist/index.css'
import '../../../../index.css'
import App from '../../../App.jsx'
import PrototypeTools from '../../../../prototype/PrototypeToolsGate.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App
      mode="flow"
      highlightVariant="pulse"
      label="A1 · Full flow"
      summary="Sample ticket → drop-in → CTA breathe on Ask AI."
      backHref="../../"
    />
    <PrototypeTools />
  </StrictMode>,
)
