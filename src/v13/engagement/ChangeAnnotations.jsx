import styled, { createGlobalStyle } from 'styled-components';

/** Outlines + labels for exploration change targets when annotations are on. */
export const ChangeAnnotationStyles = createGlobalStyle`
  [data-show-changes='true'] [data-change-target] {
    outline: 2px dashed #9ad12a !important;
    outline-offset: 4px;
    border-radius: 10px;
  }

  [data-show-changes='true'] [data-change-target='cta-breathe'] {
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

  [data-show-changes='true'] [data-change-target='cta-breathe']::after {
    top: -6px;
    left: 50%;
    transform: translate(-50%, -100%);
  }
`;

const Panel = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 4px;
  padding-top: 8px;
  border-top: 1px solid rgba(255, 255, 255, 0.18);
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

const ChangeList = styled.ul`
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const ChangeItem = styled.li`
  color: rgba(255, 255, 255, 0.88);
  font-size: 11px;
  line-height: 1.35;

  strong {
    color: #d1f470;
    font-weight: 700;
  }
`;

/**
 * Floating chip controls for highlighting exploration deltas in the live UI.
 */
export function ChangesTogglePanel({ changes = [], showChanges, onToggle }) {
  if (!changes.length) return null;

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
      {showChanges ? (
        <ChangeList>
          {changes.map((change) => (
            <ChangeItem key={change.id}>
              <strong>{change.title}</strong>
              {' — '}
              {change.detail}
            </ChangeItem>
          ))}
        </ChangeList>
      ) : null}
    </Panel>
  );
}
