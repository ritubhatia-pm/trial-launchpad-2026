import { useEffect, useId, useRef } from 'react';
import styled from 'styled-components';
import { Tooltip } from '@zendeskgarden/react-tooltips';
import { PALETTE } from '@zendeskgarden/react-theming';
import XIcon from '@zendeskgarden/svg-icons/src/16/x-stroke.svg?react';

const TipLayout = styled.div`
  display: flex;
  align-items: flex-start;
  gap: ${({ $compact }) => ($compact ? '4px' : '8px')};
  max-width: ${({ $compact }) => ($compact ? 'none' : '280px')};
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
  width: ${({ $compact }) => ($compact ? '20px' : '28px')};
  height: ${({ $compact }) => ($compact ? '20px' : '28px')};
  margin: ${({ $compact }) => ($compact ? '-2px -4px -2px 0' : '-4px -6px -4px 0')};
  padding: 0;
  border: none;
  border-radius: 4px;
  background: transparent;
  color: inherit;
  cursor: pointer;

  svg {
    width: ${({ $compact }) => ($compact ? '10px' : '12px')};
    height: ${({ $compact }) => ($compact ? '10px' : '12px')};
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
 * Flora/Garden Tooltip — matches Core `type` light|dark and `size` small|medium|large|extra-large.
 * Dismisses on Escape, X, or pointer outside the tip + trigger (CTA engage handles its own dismiss).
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
  const isCompact = size === 'small' || size === 'medium';
  const rootRef = useRef(null);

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

  useEffect(() => {
    if (!open) return undefined;

    const onPointerDown = (event) => {
      const path = typeof event.composedPath === 'function' ? event.composedPath() : [];
      const inTrigger = rootRef.current?.contains(event.target);
      const inTip = path.some(
        (node) =>
          node instanceof Element &&
          (node.getAttribute?.('data-garden-id') === 'tooltip.tooltip' ||
            node.closest?.('[data-garden-id="tooltip.tooltip"]')),
      );
      if (inTrigger || inTip) return;
      onDismiss?.();
    };

    document.addEventListener('pointerdown', onPointerDown, true);
    return () => document.removeEventListener('pointerdown', onPointerDown, true);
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
        <TipLayout $compact={isCompact}>
          <TipCopy>
            {title ? <Tooltip.Title id={titleId}>{title}</Tooltip.Title> : null}
            <Tooltip.Paragraph id={bodyId}>{body}</Tooltip.Paragraph>
          </TipCopy>
          <DismissButton
            type="button"
            $dark={isDark}
            $compact={isCompact}
            aria-label="Dismiss guidance"
            onClick={onDismiss}
          >
            <XIcon aria-hidden="true" />
          </DismissButton>
        </TipLayout>
      }
    >
      <TriggerWrap ref={rootRef}>{children}</TriggerWrap>
    </Tooltip>
  );
}
