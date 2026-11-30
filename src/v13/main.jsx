import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@zendeskgarden/css-bedrock/dist/index.css'
import '../index.css'
import PickerApp from './PickerApp.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PickerApp />
  </StrictMode>,
)
