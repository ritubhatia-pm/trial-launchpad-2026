import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '../../index.css';
import App from '../App.jsx';
import PrototypeTools from '../../prototype/PrototypeToolsGate.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App flow="retail" />
    <PrototypeTools />
  </StrictMode>,
);
