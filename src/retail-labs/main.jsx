import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../index.css'
import RetailLabsApp from './RetailLabsApp.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RetailLabsApp />
  </StrictMode>,
)
