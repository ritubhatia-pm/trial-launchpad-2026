import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../../index.css'
import PickerApp from './PickerApp.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PickerApp />
  </StrictMode>,
)
