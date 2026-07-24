/**
 * Workforce Management Main Content Component
 *
 * ✅ SAFE TO MODIFY - This file is designed to be customized for your features.
 *
 * This component renders the main content area for the Workforce Management product.
 * Modify this file to add your Workforce Management-specific features, UI, and functionality.
 *
 * IMPORTANT:
 * - Keep the ContentArea wrapper with its styling (flex: 1, padding: 24px)
 * - Use Garden components from @zendeskgarden/react-* packages
 * - Use Garden typography (XL, LG, MD, SM) for consistent text styling
 * - Import from 'zendesk-globalnav-template/mainContent' (NOT '/chrome')
 *
 * DO NOT modify chrome components unless explicitly requested:
 * - TopBar.jsx
 * - MainNav.jsx
 * - GlobalNavPageTemplate.jsx
 * - Any Subnav components
 */

import React from 'react';
import styled from 'styled-components';
import { XL } from '@zendeskgarden/react-typography';

const ContentArea = styled.div`
  flex: 1;
  width: 100%;
  padding: 24px;
  overflow: auto;
`;

export const WorkforceManagementMainContent = () => {
  return (
    <ContentArea>
      <XL tag="h1" style={{ marginBottom: '16px' }}>Workforce management's main content area</XL>
      <p>This is where your Workforce management page content will be displayed.</p>
    </ContentArea>
  );
};

export default WorkforceManagementMainContent;
