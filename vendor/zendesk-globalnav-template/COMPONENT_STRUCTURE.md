# GlobalNav Template Component Structure

This document explains the component architecture of the zendesk-globalnav-template package and guides you on which files to modify when building features.

## 🎯 Quick Guide: What to Modify

### ✅ SAFE TO MODIFY - Main Content Components

These files are **designed to be customized** for your product features:

```
src/components/mainContent/
├── SupportMainContent.jsx          ✅ Customize for Support features
├── KnowledgeMainContent.jsx        ✅ Customize for Knowledge features
├── AIAgentsMainContent.jsx         ✅ Customize for AI Agents features
├── ChatMainContent.jsx             ✅ Customize for Chat features
├── VoiceMainContent.jsx            ✅ Customize for Voice features
├── AnalyticsMainContent.jsx        ✅ Customize for Analytics features
├── WorkforceManagementMainContent.jsx  ✅ Customize for WFM features
├── QualityAssuranceMainContent.jsx ✅ Customize for QA features
├── CommunityMainContent.jsx        ✅ Customize for Community features
├── SalesMainContent.jsx            ✅ Customize for Sales features
└── AdminCenterMainContent.jsx      ✅ Customize for Admin Center features
```

**Import these from:** `zendesk-globalnav-template/mainContent`

### ⚠️ PROTECTED - Chrome Components

These files should **NOT be modified** unless user explicitly requests chrome updates:

```
src/components/chrome/
├── GlobalNavPageTemplate.jsx   ⚠️ DO NOT MODIFY (page structure)
├── TopBar.jsx                  ⚠️ DO NOT MODIFY (top navigation)
├── MainNav.jsx                 ⚠️ DO NOT MODIFY (left navigation)
├── KnowledgeSubnav.jsx         ⚠️ DO NOT MODIFY (Knowledge subnav)
├── AIAgentsSubnav.jsx          ⚠️ DO NOT MODIFY (AI Agents subnav)
└── ProductTrayDropdown.jsx     ⚠️ DO NOT MODIFY (product switcher)
```

**Import these from:** `zendesk-globalnav-template/chrome`

---

## 📦 Package Export Structure

The package uses multiple entry points to separate concerns:

### 1. Main Content Bundle (`/mainContent`)

```javascript
import {
  SupportMainContent,
  KnowledgeMainContent,
  AIAgentsMainContent,
  // ... all 11 MainContent components
} from 'zendesk-globalnav-template/mainContent'
```

**Purpose:** Provides ONLY the main content components. This prevents accidental imports of chrome components.

### 2. Chrome Bundle (`/chrome`)

```javascript
import {
  GlobalNavPageTemplate,
  TopBar,
  MainNav,
  KnowledgeSubnav,
  AIAgentsSubnav,
  ProductTrayDropdown,
  products
} from 'zendesk-globalnav-template/chrome'
```

**Purpose:** Provides navigation chrome components. Only use when explicitly updating chrome.

### 3. Default Export (combines both)

```javascript
import { GlobalNavPageTemplate } from 'zendesk-globalnav-template'
```

**Purpose:** Convenient access to the full template for initial setup.

### 4. Icons Bundle (`/icons`)

```javascript
import { HomeIcon, InboxIcon, SettingsIcon } from 'zendesk-globalnav-template/icons'
```

**Purpose:** All 37 icons used in the template.

---

## 🏗️ Component Architecture

### Page Structure

```
GlobalNavPageTemplate (root)
├── ThemeProvider (Garden)
├── TopBar (chrome - product switcher, search, notifications)
├── MainContainer
│   ├── NavAndSubnav
│   │   ├── MainNav (chrome - left navigation with 56px width)
│   │   └── Subnav (chrome - optional 240px expandable subnav)
│   │       ├── KnowledgeSubnav (for Knowledge product)
│   │       └── AIAgentsSubnav (for AI Agents product)
│   └── MainContent (white content area)
│       └── *MainContent Component (✅ THIS IS WHERE YOU BUILD)
│           └── ContentArea (wrapper with padding, overflow)
│               └── Your custom UI here
```

### Layout Dimensions

- **TopBar height:** 48px
- **MainNav width:** 56px (fixed)
- **Subnav width:** 240px (when expanded)
- **MainContent:** Fills remaining space (flex: 1)
- **ContentArea padding:** 24px
- **ContentArea overflow:** auto (scrollable)

---

## 🛠️ Building Features: Best Practices

### 1. Always Use MainContent Components

When building a feature for a specific product:

```javascript
// ✅ CORRECT - Import from /mainContent
import { SupportMainContent } from 'zendesk-globalnav-template/mainContent'

// ❌ WRONG - Don't import chrome
import { TopBar } from 'zendesk-globalnav-template/chrome'
```

### 2. Preserve the ContentArea Wrapper

Each MainContent component has a `ContentArea` wrapper. Keep it:

```jsx
const ContentArea = styled.div`
  flex: 1;           // ⚠️ Required - fills available space
  width: 100%;       // ⚠️ Required - full width
  padding: 24px;     // ⚠️ Required - consistent spacing
  overflow: auto;    // ⚠️ Required - enables scrolling
`;

export const SupportMainContent = () => {
  return (
    <ContentArea>
      {/* Your UI here */}
    </ContentArea>
  );
};
```

### 3. Use Garden Components

The template includes these Garden packages as peer dependencies:

```javascript
import { Button } from '@zendeskgarden/react-buttons'
import { Field, Label, Input } from '@zendeskgarden/react-forms'
import { XL, LG, MD, SM } from '@zendeskgarden/react-typography'
import { Tabs, TabList, Tab, TabPanel } from '@zendeskgarden/react-tabs'
```

**Typography hierarchy:**
- `<XL>` - Page titles (h1)
- `<LG>` - Section headings (h2)
- `<MD>` - Body text, form labels
- `<SM>` - Secondary text, captions

### 4. Follow the Pattern

```jsx
import React from 'react';
import styled from 'styled-components';
import { XL, MD } from '@zendeskgarden/react-typography';
import { Button } from '@zendeskgarden/react-buttons';

const ContentArea = styled.div`
  flex: 1;
  width: 100%;
  padding: 24px;
  overflow: auto;
`;

// Your custom styled components
const FeatureContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

export const SupportMainContent = () => {
  return (
    <ContentArea>
      <FeatureContainer>
        <XL tag="h1" style={{ marginBottom: '16px' }}>
          Support Dashboard
        </XL>
        <MD>Your content here</MD>
        <Button isPrimary>Action</Button>
      </FeatureContainer>
    </ContentArea>
  );
};

export default SupportMainContent;
```

---

## 📐 Implementing Figma Designs

### Workflow

When a user provides a Figma URL:

1. **Ask about scope FIRST (mandatory):**
   ```
   I'll implement this design in the [Product] main content area. Should I also update:
   - The top bar? (Yes/No)
   - The left navigation? (Yes/No)

   If not specified, I'll only modify the main content component.
   ```

2. **Default behavior:** Only modify the MainContent component

3. **Extract content area from Figma:**
   - Remove top bar from design (unless authorized)
   - Remove left navigation from design (unless authorized)
   - Extract only the main content area

4. **Adapt to ContentArea:**
   - Remove full-page containers from Figma code
   - Remove nested `ThemeProvider` (already at root)
   - Fit content inside existing `ContentArea` wrapper
   - Use Garden components where possible

### Example: Wrong vs Right

❌ **WRONG** - Replacing the entire template:
```jsx
// Don't do this - replaces GlobalNavPageTemplate
export const GlobalNavPageTemplate = () => {
  return (
    <ThemeProvider>
      <FigmaFullPageLayout>
        {/* Figma nav + content */}
      </FigmaFullPageLayout>
    </ThemeProvider>
  );
};
```

✅ **RIGHT** - Only updating MainContent:
```jsx
// Do this - only modifies the main content area
export const SupportMainContent = () => {
  return (
    <ContentArea>
      {/* Figma content adapted here */}
      <FigmaDashboard>
        <XL tag="h1">Dashboard</XL>
        {/* Figma UI components */}
      </FigmaDashboard>
    </ContentArea>
  );
};
```

---

## 🚫 Common Mistakes to Avoid

| Mistake | Impact | Solution |
|---------|--------|----------|
| Modifying `GlobalNavPageTemplate.jsx` | Navigation disappears | Only modify `*MainContent.jsx` files |
| Importing from `/chrome` bundle | Can accidentally modify chrome | Import from `/mainContent` bundle |
| Removing `ContentArea` wrapper | Layout breaks | Always keep the wrapper |
| Adding nested `ThemeProvider` | Styling conflicts | Use the root provider |
| Not asking about scope (Figma) | Chrome gets overwritten | Always ask first |
| Hard-coding page dimensions | Responsive breaks | Use flex layout |

---

## 📋 Pre-Implementation Checklist

Before building any feature:

- [ ] Confirmed this is a GlobalNav project (`zendesk-globalnav-template` in package.json)
- [ ] Identified which product MainContent component to modify
- [ ] Asked about chrome updates if implementing Figma design
- [ ] Imported from `/mainContent` bundle (not `/chrome`)
- [ ] Read the current MainContent component file

After implementation:

- [ ] Modified ONLY the specific `*MainContent.jsx` file
- [ ] Used Garden components and typography
- [ ] Kept the ContentArea wrapper intact
- [ ] Did NOT modify chrome components (unless authorized)
- [ ] Tested that TopBar and MainNav are unchanged

---

## 🔍 File System at a Glance

```
src/
├── components/
│   ├── mainContent/           ✅ MODIFY THESE for features
│   │   ├── SupportMainContent.jsx
│   │   ├── KnowledgeMainContent.jsx
│   │   └── ... (9 more)
│   │
│   └── chrome/                ⚠️ PROTECTED - Don't modify
│       ├── GlobalNavPageTemplate.jsx
│       ├── TopBar.jsx
│       ├── MainNav.jsx
│       ├── KnowledgeSubnav.jsx
│       ├── AIAgentsSubnav.jsx
│       └── ProductTrayDropdown.jsx
│
├── lib/                       📦 Export configuration
│   ├── mainContent.js         → exports /mainContent bundle
│   ├── chrome.js              → exports /chrome bundle
│   ├── icons.js               → exports /icons bundle
│   └── index.js               → exports default bundle
│
└── icons/
    └── GlobalNavIcons.jsx     🎨 All 37 icons
```

---

## 💡 When to Modify Chrome Components

Chrome components should **only** be modified when:

1. User explicitly asks to update the TopBar
2. User explicitly asks to update the left navigation
3. User explicitly asks to add/modify subnav items
4. User confirms chrome updates when asked during Figma implementation
5. User wants to change the product switcher behavior

**Always confirm with the user before modifying chrome components.**

---

## 🎓 Skills Available

Two Claude skills help with this template:

### 1. `/globalnav-start`
Sets up a new project with the GlobalNav template package

### 2. `/build-main-content`
**Use this skill EVERY TIME** when building features on a GlobalNav project
- Auto-detects GlobalNav projects
- Guides proper component selection
- Protects chrome from accidental modification
- Handles Figma design implementation

---

## 📚 Additional Resources

- [Garden Component Library](https://garden.zendesk.com)
- [Package Repository](https://github.com/nicaelar/zendesk-globalnav-template)
- [Zendesk Design System](https://design.zendesk.com)

---

## 📝 Summary

**Golden Rule:** When building features, always modify `*MainContent.jsx` files and import from `/mainContent`. Never touch chrome components unless explicitly requested.

This separation ensures your features integrate seamlessly with the navigation chrome, and accidental modifications to the core template structure are prevented.
