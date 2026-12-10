import { useEffect, useRef, useState } from 'react';
import styled, { createGlobalStyle } from 'styled-components';
import { TooltipDialog } from '@zendesk-ui/react-components';
import {
  GUIDANCE_MOTION,
  GUIDANCE_TIP_ENTER_MS,
  GUIDANCE_TIP_ENTER_SETTLE_MS,
} from '../v13/engagement/guidanceMotion';

const tipEnter = GUIDANCE_MOTION.tipEnter;
const tipVisual = GUIDANCE_MOTION.tooltip;

/**
 * Flora Code Connect TooltipDialog (Figma 175:4886) + enter motion.
 * Animate the dialog node only — never the Floating UI wrapper transform.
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

  /* Transparent backdrop so the pulsing CTA stays clickable. */
  [data-guidance-tip-backdrop='true'] {
    background: transparent !important;
    pointer-events: none !important;
  }

  [data-guidance-tip='true'][data-garden-id='modals.tooltip_dialog'] {
    width: ${tipVisual.widthPx}px !important;
    max-width: min(${tipVisual.widthPx}px, calc(100vw - 32px)) !important;
    border-radius: ${tipVisual.radiusPx}px !important;
    box-shadow: ${tipVisual.shadow} !important;
    pointer-events: auto;
    opacity: 0;
  }

  [data-guidance-tip='true'][data-guidance-tip-ready='true'][data-garden-id='modals.tooltip_dialog'] {
    animation: guidance-tip-in ${GUIDANCE_TIP_ENTER_MS}ms ${tipEnter.easing} both;
  }

  @media (prefers-reduced-motion: reduce) {
    [data-guidance-tip='true'][data-garden-id='modals.tooltip_dialog'] {
      opacity: 1;
      animation: none;
    }
  }
`;

const TriggerWrap = styled.span`
  display: inline-flex;
  flex-shrink: 0;
  vertical-align: middle;
`;

/**
 * Persistent, dismissible Launchpad guidance tip.
 * Flora TooltipDialog via `@zendesk-ui/react-components` (Code Connect · 175:4886).
 */
export function RecommendedTaskGuidance({
  open,
  body,
  onDismiss,
  children,
  placement = tipVisual.placement,
  title = tipVisual.title,
}) {
  const triggerRef = useRef(null);
  const [referenceElement, setReferenceElement] = useState(null);
  const [ready, setReady] = useState(false);

  // 1) Attach reference after open; 2) settle Floating UI; 3) run enter animation.
  useEffect(() => {
    if (!open || !body) {
      setReferenceElement(null);
      setReady(false);
      return undefined;
    }

    let settleTimer = 0;
    let frame2 = 0;
    const frame1 = window.requestAnimationFrame(() => {
      frame2 = window.requestAnimationFrame(() => {
        setReferenceElement(triggerRef.current);
        settleTimer = window.setTimeout(() => setReady(true), GUIDANCE_TIP_ENTER_SETTLE_MS);
      });
    });

    return () => {
      window.cancelAnimationFrame(frame1);
      window.cancelAnimationFrame(frame2);
      window.clearTimeout(settleTimer);
      setReferenceElement(null);
      setReady(false);
    };
  }, [open, body]);

  useEffect(() => {
    if (!referenceElement) return undefined;

    const onPointerDown = (event) => {
      const path = typeof event.composedPath === 'function' ? event.composedPath() : [];
      const inTrigger = triggerRef.current?.contains(event.target);
      const inTip = path.some(
        (node) =>
          node instanceof Element &&
          (node.getAttribute?.('data-garden-id') === 'modals.tooltip_dialog' ||
            node.closest?.('[data-garden-id="modals.tooltip_dialog"]')),
      );
      if (inTrigger || inTip) return;
      onDismiss?.(event);
    };

    document.addEventListener('pointerdown', onPointerDown, true);
    return () => document.removeEventListener('pointerdown', onPointerDown, true);
  }, [referenceElement, onDismiss]);

  if (!open || !body) {
    return children;
  }

  return (
    <>
      <FloraGuidanceTipStyles />
      <TriggerWrap ref={triggerRef}>{children}</TriggerWrap>
      {referenceElement ? (
        <TooltipDialog
          referenceElement={referenceElement}
          placement={placement}
          fallbackPlacements={['bottom', 'top-start', 'top', 'start-top']}
          hasArrow
          focusOnMount={false}
          restoreFocus={false}
          zIndex={1400}
          appendToNode={typeof document !== 'undefined' ? document.body : undefined}
          onClose={(event) => onDismiss?.(event)}
          backdropProps={{ 'data-guidance-tip-backdrop': 'true' }}
          data-guidance-tip="true"
          data-guidance-tip-ready={ready ? 'true' : 'false'}
        >
          {title ? <TooltipDialog.Title>{title}</TooltipDialog.Title> : null}
          <TooltipDialog.Body>{body}</TooltipDialog.Body>
          <TooltipDialog.Close aria-label="Dismiss guidance" />
        </TooltipDialog>
      ) : null}
    </>
  );
}
