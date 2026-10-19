import { createPortal } from 'react-dom';
import styled, { css, keyframes } from 'styled-components';

const popIn = keyframes`
  from {
    opacity: 0;
    transform: scale(0.7);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
`;

const pulse = keyframes`
  0%, 100% { box-shadow: 0 8px 24px rgba(10, 13, 14, 0.28); }
  50% { box-shadow: 0 8px 28px rgba(10, 13, 14, 0.4); }
`;

const Wrap = styled.button`
  position: fixed;
  z-index: 1090;
  right: 24px;
  bottom: 24px;
  transition: right 0.3s cubic-bezier(0.22, 1, 0.36, 1);

  /* Copilot is 360px plus its 8px gap. Sit at the bottom-right of the content, just left of it. */
  ${({ $clearCopilot }) =>
    $clearCopilot &&
    css`
      @media (min-width: 1101px) {
        right: 384px;
      }
    `}
  width: 60px;
  height: 60px;
  padding: 0;
  border: none;
  background: transparent;
  cursor: pointer;
  appearance: none;
  animation: ${popIn} 0.38s cubic-bezier(0.16, 1, 0.3, 1) both;

  @media (max-width: 520px) {
    right: 16px;
    bottom: max(16px, env(safe-area-inset-bottom));
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }

  &:focus-visible {
    outline: 3px solid rgba(31, 115, 183, 0.45);
    outline-offset: 4px;
    border-radius: 50%;
  }
`;

/** White disc offset behind — matches the layered website chatbot launcher. */
const Backer = styled.span`
  position: absolute;
  left: 2px;
  top: 0;
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: #ffffff;
  box-shadow: 0 2px 8px rgba(10, 13, 14, 0.12);
`;

const Face = styled.span`
  position: absolute;
  right: 0;
  bottom: 0;
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: #0f1110;
  display: grid;
  place-items: center;
  animation: ${pulse} 2.8s ease-in-out infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

function ChatBubbleIcon() {
  return (
    <svg width="22" height="18" viewBox="0 0 22 18" fill="none" aria-hidden="true">
      <path
        d="M2.5 2.75C2.5 1.78 3.28 1 4.25 1h13.5c.97 0 1.75.78 1.75 1.75v8c0 .97-.78 1.75-1.75 1.75H9.1L5.2 16.2a.6.6 0 0 1-.95-.48v-2.22H4.25C3.28 13.5 2.5 12.72 2.5 11.75v-9Z"
        fill="#ffffff"
      />
    </svg>
  );
}

/**
 * Website-style chatbot launcher. Opens / reopens the AI agent dock.
 */
export function AgentFloater({ onClick, hidden = false, clearCopilot = false }) {
  if (hidden) return null;

  return createPortal(
    <Wrap
      type="button"
      onClick={onClick}
      $clearCopilot={clearCopilot}
      aria-label="Open AI agent chat"
      title="Open AI agent"
    >
      <Backer aria-hidden="true" />
      <Face aria-hidden="true">
        <ChatBubbleIcon />
      </Face>
    </Wrap>,
    document.body,
  );
}

export default AgentFloater;
