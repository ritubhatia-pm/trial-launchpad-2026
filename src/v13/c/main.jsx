import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@zendeskgarden/css-bedrock/dist/index.css'
import '../../index.css'
import App from '../App.jsx'
import PrototypeTools from '../../prototype/PrototypeToolsGate.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App
      highlightVariant="pulse"
      label="V13 · Pulse"
      summary="Reply + Solved → checked-task drop-in → pulse on remaining essentials."
    />
    <PrototypeTools />
  </StrictMode>,
)
