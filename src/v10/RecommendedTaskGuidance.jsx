import { useEffect, useId, useRef, useState } from 'react';
import styled, { createGlobalStyle } from 'styled-components';
import { Tooltip } from '@zendesk-ui/react-components';
import { PALETTE } from '@zendesk-ui/react-components';
import XIcon from '@zendeskgarden/svg-icons/src/16/x-stroke.svg?react';

/**
 * Flora Code Connect maps to `@zendesk-ui/react-components` Tooltip.
 * Large + dark still uses Garden’s md radius / smaller shadow — nudge to Figma
 * Trial Launchpad Enhancement (149:7738): radius 16, menu medium shadow.
 */
const FloraGuidanceTipStyles = createGlobalStyle`
  [data-guidance-tip='true'][data-garden-id='tooltip.tooltip'] {
    border-radius: 16px !important;
    box-shadow: 0 16px 24px 0 rgba(12, 12, 13, 0.16) !important;
    max-width: 270px !important;
  }
`;

const TipLayout = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 8px;
  max-width: 270px;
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

/**
 * Must forward a DOM ref — Floating UI anchors to this node.
 */
const TriggerWrap = styled.span`
  display: inline-flex;
  max-width: 100%;
  vertical-align: top;
`;

/**
 * Persistent, dismissible Launchpad guidance tip.
 * Flora Tooltip via `@zendesk-ui/react-components` (Code Connect) — not a direct
 * Garden import. Delayed `isVisible` avoids the controlled-ref Floating UI race.
 */
export function RecommendedTaskGuidance({
  open,
  body,
  onDismiss,
  children,
  placement = 'bottom-start',
  type = 'dark',
  size = 'large',
  title = 'Try a customer question',
}) {
  const titleId = useId();
  const bodyId = useId();
  const isDark = type === 'dark';
  const rootRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!open || !body) {
      setVisible(false);
      return undefined;
    }
    let frame2 = 0;
    const frame1 = window.requestAnimationFrame(() => {
      frame2 = window.requestAnimationFrame(() => setVisible(true));
    });
    return () => {
      window.cancelAnimationFrame(frame1);
      window.cancelAnimationFrame(frame2);
      setVisible(false);
    };
  }, [open, body]);

  useEffect(() => {
    if (!visible) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        onDismiss?.();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [visible, onDismiss]);

  useEffect(() => {
    if (!visible) return undefined;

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
  }, [visible, onDismiss]);

  if (!open || !body) {
    return children;
  }

  return (
    <>
      <FloraGuidanceTipStyles />
      <Tooltip
        type={type}
        size={size}
        hasArrow
        delayMS={0}
        placement={placement}
        fallbackPlacements={['bottom', 'top-start', 'top', 'start-top']}
        zIndex={1400}
        isVisible={visible}
        appendToNode={typeof document !== 'undefined' ? document.body : undefined}
        data-guidance-tip="true"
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
        <TriggerWrap ref={rootRef}>{children}</TriggerWrap>
      </Tooltip>
    </>
  );
}
