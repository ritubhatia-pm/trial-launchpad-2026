import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import styled, { css, keyframes } from 'styled-components'
import XIcon from '@zendeskgarden/svg-icons/src/16/x-stroke.svg?react'
import { flora, SECTION_EASING } from './tokens'

const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`

const fadeOut = keyframes`
  from { opacity: 1; }
  to { opacity: 0; }
`

const dialogIn = keyframes`
  from { opacity: 0; transform: translateY(12px) scale(0.97); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`

const dialogOut = keyframes`
  from { opacity: 1; transform: translateY(0) scale(1); }
  to { opacity: 0; transform: translateY(8px) scale(0.98); }
`

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1200;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: rgba(15, 20, 25, 0.48);
  backdrop-filter: blur(2px);
  animation: ${({ $closing }) =>
    $closing
      ? css`${fadeOut} 0.2s ease both`
      : css`${fadeIn} 0.2s ease both`};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    backdrop-filter: none;
  }
`

const Dialog = styled.div`
  position: relative;
  width: ${({ $width }) => $width || 720}px;
  max-width: calc(100vw - 48px);
  max-height: calc(100vh - 48px);
  display: flex;
  flex-direction: column;
  background: ${flora.white};
  border-radius: 16px;
  box-shadow: 0 20px 28px rgba(10, 13, 14, 0.16);
  overflow: hidden;
  animation: ${({ $closing }) =>
    $closing
      ? css`${dialogOut} 0.22s ease both`
      : css`${dialogIn} 0.24s ${SECTION_EASING} both`};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`

const CloseButton = styled.button`
  position: absolute;
  top: 16px;
  right: 16px;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  padding: 0;
  border: none;
  border-radius: 8px;
  background: transparent;
  color: ${flora.descFg};
  cursor: pointer;

  &:hover {
    background: rgba(100, 104, 100, 0.1);
  }

  svg {
    width: 18px;
    height: 18px;
  }
`

const Header = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 28px 48px 0 28px;
`

const Eyebrow = styled.p`
  margin: 0;
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: ${flora.eyebrowFg};
`

const Title = styled.h2`
  margin: 0;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.352px;
  color: ${flora.defaultFg};
`

const Subtitle = styled.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  color: ${flora.descFg};
`

const StepRail = styled.div`
  display: flex;
  gap: 8px;
  padding: 16px 28px 0;
  flex-wrap: wrap;
`

const StepDot = styled.div`
  height: 4px;
  flex: 1 1 32px;
  min-width: 24px;
  max-width: 64px;
  border-radius: 99px;
  background: ${({ $active, $done }) =>
    $done || $active ? flora.emphasis : flora.cardBorder};
  opacity: ${({ $active, $done }) => ($done || $active ? 1 : 0.7)};
`

const Body = styled.div`
  flex: 1;
  min-height: 0;
  overflow: auto;
  padding: 20px 28px 8px;
`

const Footer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  padding: 16px 28px 20px;
  border-top: 1px solid ${flora.cardBorderSubtle};
  background: ${flora.white};
`

const FooterLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`

const FooterRight = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`

const GhostButton = styled.button`
  height: 40px;
  padding: 0 16px;
  border: none;
  border-radius: 99px;
  background: transparent;
  color: ${flora.emphasis};
  font: inherit;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    background: rgba(47, 49, 48, 0.06);
  }

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`

const PrimaryButton = styled.button`
  height: 40px;
  padding: 0 18px;
  border: none;
  border-radius: 99px;
  background: ${flora.emphasis};
  color: ${flora.white};
  font: inherit;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    background: #1f2120;
  }

  &:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }
`

const BasicButton = styled(GhostButton)`
  border: 1px solid ${flora.inputBorder};
`

const CLOSE_MS = 220

export function WalkthroughShell({
  width = 760,
  eyebrow,
  title,
  subtitle,
  step = 0,
  stepCount = 1,
  labelledBy = 'es-walkthrough-title',
  onClose,
  onComplete,
  onBack,
  primaryLabel = 'Continue',
  primaryDisabled = false,
  onPrimary,
  secondaryLabel,
  onSecondary,
  skipLabel,
  onSkip,
  children,
  hideClose = false,
}) {
  const [closing, setClosing] = useState(false)

  const requestClose = (reason) => {
    setClosing((prev) => {
      if (prev) return prev
      window.setTimeout(() => {
        onClose?.()
        if (reason === 'complete') onComplete?.()
      }, CLOSE_MS)
      return true
    })
  }

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') requestClose()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handlePrimary = () => {
    if (onPrimary) onPrimary(() => requestClose('complete'))
    else requestClose('complete')
  }

  return createPortal(
    <Overlay $closing={closing} onMouseDown={() => requestClose()}>
      <Dialog
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        $width={width}
        $closing={closing}
        onMouseDown={(e) => e.stopPropagation()}
      >
        {!hideClose && (
          <CloseButton type="button" aria-label="Close" onClick={() => requestClose()}>
            <XIcon />
          </CloseButton>
        )}

        <Header>
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <Title id={labelledBy}>{title}</Title>
          {subtitle && <Subtitle>{subtitle}</Subtitle>}
        </Header>

        {stepCount > 1 && (
          <StepRail aria-hidden="true">
            {Array.from({ length: stepCount }).map((_, i) => (
              <StepDot key={i} $active={i === step} $done={i < step} />
            ))}
          </StepRail>
        )}

        <Body>{children}</Body>

        <Footer>
          <FooterLeft>
            {onBack && (
              <GhostButton type="button" onClick={onBack} disabled={step === 0}>
                Back
              </GhostButton>
            )}
            {skipLabel && onSkip && (
              <GhostButton type="button" onClick={() => onSkip(() => requestClose())}>
                {skipLabel}
              </GhostButton>
            )}
          </FooterLeft>
          <FooterRight>
            {secondaryLabel && onSecondary && (
              <BasicButton type="button" onClick={() => onSecondary(() => requestClose())}>
                {secondaryLabel}
              </BasicButton>
            )}
            <PrimaryButton type="button" disabled={primaryDisabled} onClick={handlePrimary}>
              {primaryLabel}
            </PrimaryButton>
          </FooterRight>
        </Footer>
      </Dialog>
    </Overlay>,
    document.body,
  )
}

export const ChoiceGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 12px;
`

export const ChoiceCard = styled.button`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  text-align: left;
  padding: 16px;
  border: 1.5px solid ${({ $selected }) => ($selected ? flora.blue600 : flora.cardBorder)};
  border-radius: 12px;
  background: ${({ $selected }) => ($selected ? flora.blue100 : flora.white)};
  box-shadow: ${({ $selected }) =>
    $selected ? `inset 0 0 0 1px ${flora.blue600}` : 'none'};
  cursor: pointer;
  color: ${flora.defaultFg};
  font: inherit;
  transition: border-color 0.15s ease, background-color 0.15s ease;

  &:hover {
    border-color: ${flora.blue600};
  }
`

export const ChoiceTitle = styled.span`
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
`

export const ChoiceDesc = styled.span`
  font-size: 12px;
  line-height: 16px;
  color: ${flora.descFg};
`

export const FieldStack = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
`

export const FieldBlock = styled.label`
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 12px;
  font-weight: 600;
  color: ${flora.defaultFg};
`

export const TextInput = styled.input`
  height: 40px;
  padding: 0 12px;
  border: 1px solid ${flora.inputBorder};
  border-radius: 8px;
  font: inherit;
  font-size: 14px;
  color: ${flora.defaultFg};
  background: ${flora.white};

  &:focus {
    outline: none;
    border-color: ${flora.blue600};
    box-shadow: 0 0 0 2px ${flora.blue200};
  }
`

export const TextSelect = styled.select`
  height: 40px;
  padding: 0 12px;
  border: 1px solid ${flora.inputBorder};
  border-radius: 8px;
  font: inherit;
  font-size: 14px;
  color: ${flora.defaultFg};
  background: ${flora.white};
`

export const HelperText = styled.p`
  margin: 0;
  font-size: 13px;
  line-height: 18px;
  color: ${flora.descFg};
`

export const Notice = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 12px 14px;
  border-radius: 10px;
  border: 1px solid
    ${({ $tone }) =>
      $tone === 'warning'
        ? flora.warningBorder
        : $tone === 'success'
          ? '#c5db8d'
          : flora.cardBorder};
  background: ${({ $tone }) =>
    $tone === 'warning'
      ? flora.warningBg
      : $tone === 'success'
        ? flora.green100
        : flora.subtleBg};
  color: ${({ $tone }) =>
    $tone === 'warning' ? flora.warningFg : flora.defaultFg};
  font-size: 13px;
  line-height: 18px;
`

export const MapTable = styled.div`
  border: 1px solid ${flora.cardBorder};
  border-radius: 12px;
  overflow: hidden;
`

export const MapRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 24px 1fr;
  gap: 8px;
  align-items: center;
  padding: 10px 12px;
  border-bottom: 1px solid ${flora.cardBorderSubtle};
  font-size: 13px;

  &:last-child {
    border-bottom: none;
  }
`

export const SoftTag = styled.span`
  display: inline-flex;
  align-items: center;
  height: 22px;
  padding: 0 8px;
  border-radius: 99px;
  background: ${flora.subtleBg};
  color: ${flora.descFg};
  font-size: 11px;
  font-weight: 600;
`

export const PreviewPane = styled.div`
  border: 1px solid ${flora.visualBorder};
  border-radius: 12px;
  background: ${flora.kaleBg};
  padding: 16px;
  min-height: 120px;
`

export const Checklist = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
`

export const CheckItem = styled.li`
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 14px;
  line-height: 20px;
  color: ${flora.defaultFg};
`
