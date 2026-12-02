import styled, { css, keyframes } from 'styled-components';

const thumbPulse = keyframes`
  0%, 100% { box-shadow: 0 0 0 0 rgba(47, 57, 65, 0.35); transform: scale(1); }
  50% { box-shadow: 0 0 0 5px rgba(47, 57, 65, 0.08); transform: scale(1.04); }
`;

const cardPulse = keyframes`
  0%, 100% { background: #eef3fb; }
  50% { background: #dce7f8; }
`;

const maskPulse = keyframes`
  0%, 100% { opacity: 0.55; }
  50% { opacity: 0.8; }
`;

const Frame = styled.div`
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  border-radius: 10px;
  border: 1px solid #e3e6e8;
  background: #f4f6f7;
  overflow: hidden;
  margin-bottom: 12px;
`;

const MiniCard = styled.div`
  position: absolute;
  left: 10%;
  right: 10%;
  top: 18%;
  bottom: 18%;
  border-radius: 8px;
  background: #fff;
  border: 1px solid #e8ebed;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 10px;
  box-sizing: border-box;

  ${({ $breathe }) =>
    $breathe &&
    css`
      animation: ${cardPulse} 2.2s ease-in-out infinite;
      border-color: rgba(105, 140, 211, 0.45);
    `}

  ${({ $staticFocus }) =>
    $staticFocus &&
    css`
      background: #eef3fb;
      border-color: rgba(105, 140, 211, 0.35);
    `}
`;

const MiniBtn = styled.div`
  width: 42%;
  height: 18px;
  border-radius: 99px;
  background: #2f3941;
  position: relative;
  z-index: 2;

  ${({ $breathe }) =>
    $breathe &&
    css`
      animation: ${thumbPulse} 2.2s ease-in-out infinite;
    `}
`;

const MaskVeil = styled.div`
  position: absolute;
  inset: 0;
  border-radius: 8px;
  background: rgba(16, 24, 32, 0.4);
  -webkit-mask-image: radial-gradient(
    ellipse 48px 22px at 28% 78%,
    transparent 0%,
    transparent 45%,
    #000 80%
  );
  mask-image: radial-gradient(
    ellipse 48px 22px at 28% 78%,
    transparent 0%,
    transparent 45%,
    #000 80%
  );
  animation: ${maskPulse} 2.4s ease-in-out infinite;
  pointer-events: none;
  z-index: 1;
`;

const WashBar = styled.div`
  position: absolute;
  left: 10%;
  right: 10%;
  top: 8%;
  height: 6px;
  border-radius: 99px;
  background: #d8dcde;
  opacity: 0.55;
`;

/**
 * Tiny CSS preview of each engagement treatment for the hub.
 */
export function OptionThumb({ kind }) {
  const staticFocus = kind === 'cta-breathe' || kind === 'cta-mask';
  const cardBreathe = kind === 'card-breathe';
  const ctaBreathe = kind === 'cta-breathe' || kind === 'card-breathe';
  const showMask = kind === 'cta-mask';

  return (
    <Frame aria-hidden="true">
      <WashBar />
      <MiniCard $staticFocus={staticFocus} $breathe={cardBreathe}>
        {showMask ? <MaskVeil /> : null}
        <MiniBtn $breathe={ctaBreathe} />
      </MiniCard>
    </Frame>
  );
}
