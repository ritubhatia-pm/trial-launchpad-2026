import { useState } from 'react';
import { createPortal } from 'react-dom';
import styled from 'styled-components';
import { PALETTE } from '@zendeskgarden/react-theming';
import ChevronDownIcon from '@zendeskgarden/svg-icons/src/16/chevron-down-stroke.svg?react';
import ChevronUpIcon from '@zendeskgarden/svg-icons/src/16/chevron-up-stroke.svg?react';
import RefreshIcon from '@zendeskgarden/svg-icons/src/16/reload-stroke.svg?react';

const palette = PALETTE;

const tokens = {
  surface: palette.white,
  border: '#dcdcda', // border/🟢 default
  labelFg: '#646864', // fg/🌸 subtle
  itemFg: '#2f3130', // button emphasis
  activeBg: '#2f3130', // emphasis surface
  activeFg: palette.white,
  hoverBg: 'rgba(100, 104, 100, 0.08)',
};

// Portaled to <body> and layered ABOVE the modal/scrim layer (modals + the
// welcome scrim use z-index 1000) so the prototype controls stay usable even
// while a full-screen scrim is obscuring the app.
const Panel = styled.div`
  position: fixed;
  bottom: 24px;
  right: 24px;
  z-index: 1100;
  display: flex;
  flex-direction: column;
  width: 220px;
  padding: 10px;
  box-sizing: border-box;
  background: ${tokens.surface};
  border: 1px solid ${tokens.border};
  border-radius: 14px;
  box-shadow: 0 12px 28px rgba(10, 13, 14, 0.18);
  font-family: inherit;

  @media (max-width: 480px) {
    width: auto;
    left: 16px;
    right: 16px;
    bottom: 16px;
  }
`;

const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 2px 4px 8px;
`;

const HeaderLabel = styled.span`
  font-size: 11px;
  line-height: 16px;
  font-weight: 700;
  letter-spacing: 0.6px;
  text-transform: uppercase;
  color: ${tokens.labelFg};
`;

const ToggleButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border: none;
  border-radius: 8px;
  background: transparent;
  color: ${tokens.labelFg};
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: ${tokens.hoverBg};
  }

  svg {
    width: 16px;
    height: 16px;
  }
`;

const OptionList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const OptionButton = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 10px 12px;
  border: none;
  border-radius: 10px;
  background: ${({ $active }) => ($active ? tokens.activeBg : 'transparent')};
  color: ${({ $active }) => ($active ? tokens.activeFg : tokens.itemFg)};
  font-family: inherit;
  font-size: 13px;
  line-height: 18px;
  font-weight: 600;
  letter-spacing: -0.1px;
  text-align: left;
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease;

  &:hover {
    background: ${({ $active }) => ($active ? tokens.activeBg : tokens.hoverBg)};
  }

  svg {
    width: 14px;
    height: 14px;
    flex-shrink: 0;
    opacity: ${({ $active }) => ($active ? 1 : 0)};
    transition: opacity 0.15s ease;
  }
`;

const OptionLabel = styled.span`
  flex: 1;
  min-width: 0;
`;

const Divider = styled.div`
  height: 1px;
  margin: 6px 4px;
  background: ${tokens.border};
`;

const VersionLink = styled.a`
  display: flex;
  align-items: center;
  width: 100%;
  padding: 8px 12px;
  border-radius: 10px;
  background: ${({ $active }) => ($active ? tokens.hoverBg : 'transparent')};
  color: ${tokens.itemFg};
  font-family: inherit;
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
  letter-spacing: -0.1px;
  text-decoration: none;
  box-sizing: border-box;
  transition: background-color 0.15s ease;

  &:hover {
    background: ${tokens.hoverBg};
  }
`;

const OPTIONS = [
  { id: 'welcome', label: 'Trial Welcome' },
  { id: 'launchpad', label: 'Trial launchpad' },
  { id: 'post-trial', label: 'Post-onboarding launchpad' },
];

const VERSIONS = [
  { id: 'main', label: 'V1', href: '/' },
  { id: 'v2', label: 'V2', href: '/v2/' },
  { id: 'v3', label: 'V3', href: '/v3/' },
  { id: 'v4', label: 'V4', href: '/v4/' },
  { id: 'v5', label: 'V5', href: '/v5/' },
  { id: 'v6', label: 'V6', href: '/v6/' },
  { id: 'v7', label: 'V7', href: '/v7/' },
  { id: 'v6-mobile', label: 'Mobile v6', href: '/v6-mobile/' },
];

function getCurrentVersion() {
  if (typeof window === 'undefined') return 'main';
  const path = window.location.pathname;
  if (path.startsWith('/v7')) return 'v7';
  if (path.startsWith('/v6-mobile')) return 'v6-mobile';
  if (path.startsWith('/v6')) return 'v6';
  if (path.startsWith('/v5')) return 'v5';
  if (path.startsWith('/v4')) return 'v4';
  if (path.startsWith('/v3')) return 'v3';
  if (path.startsWith('/v2')) return 'v2';
  return 'main';
}

export function PrototypeNav({ current, onSelect }) {
  const [expanded, setExpanded] = useState(true);
  const currentVersion = getCurrentVersion();

  return createPortal(
    <Panel role="navigation" aria-label="Prototype navigation">
      <Header>
        <HeaderLabel>Prototype</HeaderLabel>
        <ToggleButton
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          aria-label={expanded ? 'Collapse prototype navigation' : 'Expand prototype navigation'}
        >
          {expanded ? <ChevronDownIcon /> : <ChevronUpIcon />}
        </ToggleButton>
      </Header>

      {expanded && (
        <OptionList>
          {OPTIONS.map((option) => {
            const isActive = current === option.id;
            return (
              <OptionButton
                key={option.id}
                type="button"
                $active={isActive}
                aria-current={isActive ? 'page' : undefined}
                onClick={() => onSelect(option.id)}
              >
                <OptionLabel>{option.label}</OptionLabel>
                <RefreshIcon aria-hidden="true" />
              </OptionButton>
            );
          })}

          <Divider aria-hidden="true" />

          {VERSIONS.map((version) => {
            const isActive = currentVersion === version.id;
            return (
              <VersionLink
                key={version.id}
                href={version.href}
                $active={isActive}
                aria-current={isActive ? 'page' : undefined}
              >
                {version.label}
              </VersionLink>
            );
          })}
        </OptionList>
      )}
    </Panel>,
    document.body,
  );
}

export default PrototypeNav;
