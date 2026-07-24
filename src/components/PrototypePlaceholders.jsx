import styled from 'styled-components';
import { XL, MD } from '@zendeskgarden/react-typography';
import { PALETTE } from '@zendeskgarden/react-theming';

const palette = PALETTE;

// Flora tokens mirrored from the launchpad screen so placeholders stay on-brand.
const flora = {
  descFg: '#68737d', // fg/subtle
  cardBorder: '#eae9e8', // border/🌸 subtle
  eyebrowFg: '#646864', // fg/🌸 subtle
  surface: palette.white,
};

const PlaceholderArea = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  flex: 1;
  min-height: 0;
  align-self: stretch;
  padding: 40px;
  box-sizing: border-box;

  @media (max-width: 768px) {
    padding: 24px;
  }
`;

const PlaceholderCard = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  width: 100%;
  max-width: 480px;
  padding: 48px 40px;
  box-sizing: border-box;
  text-align: center;
  background: ${flora.surface};
  border: 1px solid ${flora.cardBorder};
  border-radius: 16px;
  box-shadow: 0 1px 3px rgba(10, 13, 14, 0.08);

  @media (max-width: 480px) {
    padding: 32px 24px;
  }
`;

const Eyebrow = styled.span`
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
  letter-spacing: 0.4px;
  text-transform: uppercase;
  color: ${flora.eyebrowFg};
`;

function PrototypePlaceholder({ eyebrow, title, description }) {
  return (
    <PlaceholderArea>
      <PlaceholderCard>
        <Eyebrow>{eyebrow}</Eyebrow>
        <XL tag="h1" style={{ margin: 0, fontSize: '24px', lineHeight: '30px' }}>
          {title}
        </XL>
        <MD style={{ margin: 0, color: flora.descFg }}>{description}</MD>
      </PlaceholderCard>
    </PlaceholderArea>
  );
}

export function PostTrialPlaceholder() {
  return (
    <PrototypePlaceholder
      eyebrow="Prototype"
      title="Post-trial launchpad"
      description="This screen hasn't been designed yet — it's a placeholder for the upcoming Post-trial launchpad experience."
    />
  );
}
