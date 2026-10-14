import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '../../index.css';
import BusinessProfileVariations from '../BusinessProfileVariations.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BusinessProfileVariations />
  </StrictMode>,
);
