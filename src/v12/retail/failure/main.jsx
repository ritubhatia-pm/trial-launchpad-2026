import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@zendeskgarden/css-bedrock/dist/index.css';
import '../../../index.css';
import { ThemeProvider } from '@zendesk-ui/react-components';
import FailureGallery from '../../FailureGallery.jsx';
import PrototypeTools from '../../../prototype/PrototypeToolsGate.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <FailureGallery flow="retail" />
    </ThemeProvider>
    <PrototypeTools />
  </StrictMode>,
);
