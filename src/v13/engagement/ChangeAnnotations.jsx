import styled, { createGlobalStyle } from 'styled-components';

/** Outlines + labels for exploration change targets when annotations are on. */
export const ChangeAnnotationStyles = createGlobalStyle`
  [data-show-changes='true'] [data-change-target] {
    outline: 2px dashed #9ad12a !important;
    outline-offset: 4px;
    border-radius: 10px;
  }

  [data-show-changes='true'] [data-change-target='cta-breathe'],
  [data-show-changes='true'] [data-change-target='cta-mask'] {
    outline-offset: 6px;
    border-radius: 99px !important;
  }

  [data-show-changes='true'] [data-change-target]::after {
    content: attr(data-change-label);
    position: absolute;
    z-index: 40;
    top: -10px;
    left: 10px;
    transform: translateY(-100%);
    max-width: min(220px, 70vw);
    padding: 3px 8px;
    border-radius: 6px;
    background: #1f272d;
    color: #d1f470;
    font-size: 11px;
    font-weight: 700;
    line-height: 1.3;
    letter-spacing: 0.01em;
    white-space: nowrap;
    pointer-events: none;
    box-shadow: 0 4px 12px rgba(10, 13, 14, 0.22);
  }

  [data-show-changes='true'] [data-change-target='cta-breathe']::after,
  [data-show-changes='true'] [data-change-target='cta-mask']::after {
    top: -6px;
    left: 50%;
    transform: translate(-50%, -100%);
  }
`;

const Panel = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const ToggleRow = styled.label`
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  user-select: none;
  font-weight: 600;
  color: #fff;

  input {
    margin: 0;
    accent-color: #d1f470;
  }
`;

const BackLink = styled.a`
  color: #d1f470;
  text-decoration: none;
  font-weight: 600;

  &:hover {
    text-decoration: underline;
  }
`;

/**
 * Minimal floating controls: highlight toggle + back.
 */
export function ChangesTogglePanel({
  changes = [],
  showChanges,
  onToggle,
  backHref = '../',
}) {
  if (!changes.length) {
    return (
      <Panel>
        <BackLink href={backHref}>Back</BackLink>
      </Panel>
    );
  }

  return (
    <Panel>
      <ToggleRow>
        <input
          type="checkbox"
          checked={showChanges}
          onChange={(event) => onToggle(event.target.checked)}
        />
        Highlight changes
      </ToggleRow>
      <BackLink href={backHref}>Back</BackLink>
    </Panel>
  );
}
