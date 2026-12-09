import { useEffect, useId } from 'react';
import styled from 'styled-components';
import { Tooltip } from '@zendeskgarden/react-tooltips';
import { PALETTE } from '@zendeskgarden/react-theming';
import XIcon from '@zendeskgarden/svg-icons/src/16/x-stroke.svg?react';

const TipLayout = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 8px;
  max-width: 280px;
`;

const TipCopy = styled.div`
  flex: 1;
  min-width: 0;
`;

const DismissButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 28px;
  height: 28px;
  margin: -4px -6px -4px 0;
  padding: 0;
  border: none;
  border-radius: 4px;
  background: transparent;
  color: inherit;
  cursor: pointer;

  svg {
    width: 12px;
    height: 12px;
  }

  &:hover {
    background: ${({ $dark }) =>
      $dark ? 'rgba(255, 255, 255, 0.12)' : 'rgba(47, 57, 65, 0.08)'};
  }

  &:focus-visible {
    outline: 2px solid ${PALETTE.blue[600]};
    outline-offset: 1px;
  }
`;

const TriggerWrap = styled.span`
  display: inline-flex;
  max-width: 100%;
`;

/**
 * Persistent, dismissible guidance tip for the recommended Launchpad task.
 * Flora/Garden Tooltip only — `type` light|dark, `size` small|medium|large|extra-large.
 * Body copy should be the task’s existing purpose text.
 */
export function RecommendedTaskGuidance({
  open,
  body,
  onDismiss,
  children,
  placement = 'top-start',
  type = 'light',
  size = 'large',
  title = 'Next up',
}) {
  const titleId = useId();
  const bodyId = useId();
  const isDark = type === 'dark';

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        onDismiss?.();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onDismiss]);

  if (!open || !body) {
    return children;
  }

  return (
    <Tooltip
      type={type}
      size={size}
      hasArrow
      delayMS={0}
      placement={placement}
      zIndex={1400}
      isVisible
      appendToNode={typeof document !== 'undefined' ? document.body : undefined}
      content={
        <TipLayout>
          <TipCopy>
            {title ? <Tooltip.Title id={titleId}>{title}</Tooltip.Title> : null}
            <Tooltip.Paragraph id={bodyId}>{body}</Tooltip.Paragraph>
          </TipCopy>
          <DismissButton
            type="button"
            $dark={isDark}
            aria-label="Dismiss guidance"
            onClick={onDismiss}
          >
            <XIcon aria-hidden="true" />
          </DismissButton>
        </TipLayout>
      }
    >
      <TriggerWrap>{children}</TriggerWrap>
    </Tooltip>
  );
}
