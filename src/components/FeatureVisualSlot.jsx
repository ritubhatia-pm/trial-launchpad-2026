import styled from 'styled-components';

export const ANIMATION_SRC = `${import.meta.env.BASE_URL}animation.gif`;
export const ANIMATION_ALT =
  'AI agent chat conversation resolving into a completed checklist';

export const BUBBLES_KNOWLEDGE_SRC = `${import.meta.env.BASE_URL}animation-bubbles-knowledge.gif`;
export const BUBBLES_KNOWLEDGE_ALT =
  'Knowledge sources connecting to keep AI and team answers consistent';

export const TICKETS_ANIMATION_SRC = `${import.meta.env.BASE_URL}animation-tickets.gif`;
export const TICKETS_ANIMATION_ALT =
  'Agent drafting a ticket reply with AI assistance';

const VisualPanel = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1 1 0;
  min-width: 0;
  min-height: 254px;
  padding: 24px;
  background: transparent;
  border-radius: 0 12px 12px 0;
  box-sizing: border-box;
  overflow: hidden;
`;

const FeatureAnimation = styled.img`
  display: block;
  max-height: 100%;
  max-width: min(420px, 100%);
  width: auto;
  height: auto;
  object-fit: contain;
`;

export function FeatureVisualSlot({ height }) {
  return (
    <VisualPanel aria-hidden="true" style={height ? { minHeight: height } : undefined}>
      <FeatureAnimation src={ANIMATION_SRC} alt={ANIMATION_ALT} />
    </VisualPanel>
  );
}
