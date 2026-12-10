import { useEffect, useId, useRef, useState } from 'react';
import styled, { createGlobalStyle } from 'styled-components';
import { Tooltip, PALETTE } from '@zendesk-ui/react-components';
import XIcon from '@zendeskgarden/svg-icons/src/16/x-stroke.svg?react';
import {
  GUIDANCE_MOTION,
  GUIDANCE_TIP_ENTER_MS,
  GUIDANCE_TIP_ENTER_SETTLE_MS,
} from '../v13/engagement/guidanceMotion';

const tipEnter = GUIDANCE_MOTION.tipEnter;
const tipVisual = GUIDANCE_MOTION.tooltip;

/**
 * Flora Code Connect Tooltip visual + enter motion.
 * Animate the tip node only — never the Floating UI wrapper (that owns placement transform).
 */
const FloraGuidanceTipStyles = createGlobalStyle`
  @keyframes guidance-tip-in {
    from {
      opacity: ${tipEnter.fromOpacity};
      transform: translate3d(0, ${tipEnter.fromTranslateYPx}px, 0);
    }
    to {
      opacity: 1;
      transform: translate3d(0, 0, 0);
    }
  }

  [data-guidance-tip='true'][data-garden-id='tooltip.tooltip'] {
    border-radius: ${tipVisual.radiusPx}px !important;
    box-shadow: ${tipVisual.shadow} !important;
    max-width: ${tipVisual.maxWidthPx}px !important;
    /* Garden default margin:8px shifts bottom-start tip right — keep only vertical gap. */
    margin-left: 0 !important;
    margin-right: 0 !important;
    opacity: 0;
  }

  [data-guidance-tip='true'][data-guidance-tip-ready='true'][data-garden-id='tooltip.tooltip'] {
    animation: guidance-tip-in ${GUIDANCE_TIP_ENTER_MS}ms ${tipEnter.easing} both;
  }

  @media (prefers-reduced-motion: reduce) {
    [data-guidance-tip='true'][data-garden-id='tooltip.tooltip'] {
      opacity: 1;
      animation: none;
    }
  }
`;

const TipLayout = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 8px;
  max-width: ${tipVisual.maxWidthPx}px;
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
  flex-shrink: 0;
  vertical-align: middle;
`;

/**
 * Persistent, dismissible Launchpad guidance tip.
 * Flora Tooltip via `@zendesk-ui/react-components` (Code Connect).
 */
export function RecommendedTaskGuidance({
  open,
  body,
  onDismiss,
  children,
  placement = tipVisual.placement,
  type = tipVisual.type,
  size = tipVisual.size,
  title = tipVisual.title,
}) {
  const titleId = useId();
  const bodyId = useId();
  const isDark = type === 'dark';
  const rootRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [ready, setReady] = useState(false);

  // 1) Mount trigger + tip after open; 2) settle Floating UI; 3) run enter animation.
  useEffect(() => {
    if (!open || !body) {
      setVisible(false);
      setReady(false);
      return undefined;
    }

    let settleTimer = 0;
    let frame2 = 0;
    const frame1 = window.requestAnimationFrame(() => {
      frame2 = window.requestAnimationFrame(() => {
        setVisible(true);
        settleTimer = window.setTimeout(() => setReady(true), GUIDANCE_TIP_ENTER_SETTLE_MS);
      });
    });

    return () => {
      window.cancelAnimationFrame(frame1);
      window.cancelAnimationFrame(frame2);
      window.clearTimeout(settleTimer);
      setVisible(false);
      setReady(false);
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
        data-guidance-tip-ready={ready ? 'true' : 'false'}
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
