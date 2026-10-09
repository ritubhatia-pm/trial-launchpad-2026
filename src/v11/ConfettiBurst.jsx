import { useMemo } from 'react';
import styled, { keyframes } from 'styled-components';

const fall = keyframes`
  0% {
    opacity: 1;
    transform: translate3d(0, -20px, 0) rotate(0deg) scale(1);
  }
  80% {
    opacity: 1;
  }
  100% {
    opacity: 0;
    transform: translate3d(var(--dx), 110vh, 0) rotate(var(--rot)) scale(0.85);
  }
`;

const Layer = styled.div`
  pointer-events: none;
  position: fixed;
  inset: 0;
  z-index: 1200;
  overflow: hidden;

  @media (prefers-reduced-motion: reduce) {
    display: none;
  }
`;

const Piece = styled.span`
  position: absolute;
  top: -12px;
  left: ${({ $left }) => $left}%;
  width: ${({ $w }) => $w}px;
  height: ${({ $h }) => $h}px;
  border-radius: ${({ $round }) => ($round ? '50%' : '2px')};
  background: ${({ $color }) => $color};
  --dx: ${({ $dx }) => $dx}px;
  --rot: ${({ $rot }) => $rot}deg;
  animation: ${fall} ${({ $duration }) => $duration}ms cubic-bezier(0.22, 0.61, 0.36, 1)
    ${({ $delay }) => $delay}ms both;
`;

const COLORS = ['#037f52', '#1f73b7', '#8d59b1', '#d93f4c', '#f5c518', '#2f3130', '#03363d', '#afd0ee'];

/** Exuberant full-viewport confetti when landing on Launchpad. */
export function ConfettiBurst({ count = 200 }) {
  const pieces = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: ((i * 37 + (i % 9) * 11) % 1000) / 10,
        w: 5 + (i % 7),
        h: 4 + (i % 6),
        color: COLORS[i % COLORS.length],
        delay: (i % 28) * 42,
        duration: 2000 + (i % 10) * 200,
        dx: ((i % 13) - 6) * 32,
        rot: (i % 2 === 0 ? 1 : -1) * (200 + (i % 9) * 48),
        round: i % 4 === 0,
      })),
    [count],
  );

  return (
    <Layer aria-hidden="true">
      {pieces.map((p) => (
        <Piece
          key={p.id}
          $left={p.left}
          $w={p.w}
          $h={p.h}
          $color={p.color}
          $delay={p.delay}
          $duration={p.duration}
          $dx={p.dx}
          $rot={p.rot}
          $round={p.round}
        />
      ))}
    </Layer>
  );
}

export default ConfettiBurst;
