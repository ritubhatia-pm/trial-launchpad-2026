import { useState } from 'react';
import styled, { css } from 'styled-components';
import { Button, Tag, ThemeProvider } from '@zendesk-ui/react-components';
import LockIcon from '@zendeskgarden/svg-icons/src/12/lock-locked-fill.svg?react';
import { buildDomainProfile } from './domainProfile';
import { tone, type } from './flora';

const PROFILES = {
  swift: buildDomainProfile('swiftfinance.io'),
  forge: buildDomainProfile('forgeathletics.com'),
};

const READING = 'Reading your website to personalize your trial';

/* ---------- Page ---------- */

const Page = styled.main`
  min-height: 100vh;
  box-sizing: border-box;
  padding: 40px 40px 64px;
  background: ${({ theme }) => tone(theme, 'canvas')};
  font-family: ${({ theme }) => theme.fonts.system};
`;

const PageHeader = styled.header`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  max-width: 1440px;
  margin: 0 auto 32px;
`;

const PageTitle = styled.h1`
  margin: 0;
  ${type.xxl}
  font-weight: 600;
  color: ${({ theme }) => tone(theme, 'titleFg')};
`;

const PageSub = styled.p`
  margin: 4px 0 0;
  ${type.md}
  color: ${({ theme }) => tone(theme, 'bodyFg')};
`;

const Controls = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
`;

const Segment = styled.div`
  display: inline-flex;
  gap: 4px;
  padding: 4px;
  border-radius: 999px;
  background: ${({ theme }) => tone(theme, 'recessed')};
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(456px, 1fr));
  gap: 40px 32px;
  max-width: 1440px;
  margin: 0 auto;
`;

const Slot = styled.section`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const SlotLabel = styled.h2`
  margin: 0;
  ${type.md}
  font-weight: 600;
  color: ${({ theme }) => tone(theme, 'titleFg')};
`;

const SlotNote = styled.p`
  margin: -8px 0 0;
  ${type.sm}
  color: ${({ theme }) => tone(theme, 'bodyFg')};
  max-width: 60ch;
`;

/** Same footprint as the left review column, so variants compare at real size. */
const Frame = styled.div`
  width: 456px;
  height: 396px;
`;

/* ---------- Shared pieces ---------- */

const cardBase = css`
  position: relative;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  overflow: hidden;
  border: 1px solid ${({ theme }) => tone(theme, 'border')};
  border-radius: 12px;
  background: ${({ theme }) => tone(theme, 'surface')};
  box-shadow: 0 8px 24px rgba(10, 13, 14, 0.06);
  text-align: left;
`;

/** `$fitWidth` keeps the whole site width visible when the frame is taller than the image. */
const Shot = styled.img`
  display: block;
  width: 100%;
  height: ${({ $fitWidth }) => ($fitWidth ? 'auto' : '100%')};
  object-fit: cover;
  object-position: ${({ $zoom }) => $zoom || 'center top'};
`;

const Logo = styled.span`
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: ${({ $size = 64 }) => `${$size}px`};
  height: ${({ $size = 64 }) => `${$size}px`};
  border-radius: ${({ $size = 64 }) => `${Math.round($size / 4)}px`};
  overflow: hidden;
  background: ${({ $accent, theme }) => $accent || tone(theme, 'emphasis')};
  color: ${({ theme }) => tone(theme, 'onEmphasis')};
  box-shadow: 0 4px 12px rgba(10, 13, 14, 0.12);
  ${type.xxl}
  font-weight: 600;

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

function BrandLogo({ profile, size }) {
  const theme = profile.brandTheme;
  return (
    <Logo $accent={theme?.accent} $size={size} aria-hidden="true">
      {theme?.logo ? <img src={theme.logo} alt="" /> : profile.logoInitial}
    </Logo>
  );
}

const Name = styled.p`
  margin: 0;
  ${type.xxl}
  font-weight: 600;
  color: ${({ theme }) => tone(theme, 'titleFg')};
`;

const Meta = styled.p`
  margin: 2px 0 0;
  ${type.md}
  color: ${({ theme }) => tone(theme, 'labelFg')};
`;

const About = styled.p`
  margin: 12px 0 0;
  ${type.md}
  color: ${({ theme }) => tone(theme, 'bodyFg')};
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: ${({ $lines = 2 }) => $lines};
  overflow: hidden;
`;

const StatusPill = styled(Tag)`
  && {
    position: absolute;
    z-index: 3;
    max-width: calc(100% - 24px);
    background-color: ${({ theme }) => tone(theme, 'surface')};
    color: ${({ theme }) => tone(theme, 'titleFg')};
    box-shadow: 0 2px 8px rgba(10, 13, 14, 0.08);
    ${({ $place = 'bottom-right' }) => {
      const [y, x] = $place.split('-');
      return css`
        ${y}: 12px;
        ${x}: 12px;
      `;
    }}
  }
`;

function Status({ reading, place }) {
  if (!reading) return null;
  return (
    <StatusPill size="medium" $place={place} aria-live="polite">
      {READING}
    </StatusPill>
  );
}

const meta = (p) => [p.host, p.industry].filter(Boolean).join(' \u00b7 ');

/* ---------- Current (reference) ---------- */

const CurrentCard = styled.article`
  ${cardBase}
  display: flex;
  flex-direction: column;
  padding: 0 24px 24px;
`;

const CurrentShot = styled.div`
  position: relative;
  flex: 1;
  margin: 0 -24px;
  overflow: hidden;

  &::after {
    content: '';
    position: absolute;
    inset: auto 0 0;
    height: 132px;
    background: ${({ theme }) =>
      `linear-gradient(0deg, ${tone(theme, 'surface')} 0%, transparent 78%)`};
  }
`;

function Current({ profile, reading }) {
  return (
    <CurrentCard>
      <CurrentShot>
        <Shot src={profile.brandTheme.cover} alt={`${profile.host} homepage`} $zoom={profile.brandTheme.coverZoom} />
        <Status reading={reading} />
      </CurrentShot>
      <div style={{ marginTop: -32, position: 'relative' }}>
        <BrandLogo profile={profile} />
      </div>
      <Name style={{ marginTop: 16 }}>{profile.brand}</Name>
      <Meta>{meta(profile)}</Meta>
    </CurrentCard>
  );
}

/* ---------- A. Browser window ---------- */

const ACard = styled.article`
  ${cardBase}
  display: flex;
  flex-direction: column;
  padding: 16px 16px 20px;
`;

const Browser = styled.div`
  position: relative;
  display: flex;
  flex: 1;
  flex-direction: column;
  min-height: 0;
  overflow: hidden;
  border: 1px solid ${({ theme }) => tone(theme, 'border')};
  border-radius: 8px;
  background: ${({ theme }) => tone(theme, 'recessed')};
`;

const BrowserBar = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  height: 28px;
  padding: 0 10px;
  border-bottom: 1px solid ${({ theme }) => tone(theme, 'border')};
`;

const Dots = styled.span`
  display: inline-flex;
  gap: 4px;

  i {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: ${({ theme }) => tone(theme, 'border')};
  }
`;

const Url = styled.span`
  display: inline-flex;
  flex: 1;
  align-items: center;
  justify-content: center;
  gap: 4px;
  height: 18px;
  border-radius: 999px;
  background: ${({ theme }) => tone(theme, 'surface')};
  ${type.sm}
  font-size: 11px;
  color: ${({ theme }) => tone(theme, 'bodyFg')};

  svg {
    width: 10px;
    height: 10px;
  }
`;

const BrowserView = styled.div`
  position: relative;
  flex: 1;
  min-height: 0;
`;

const IdentityRow = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 16px;
`;

function BrowserWindow({ profile, reading }) {
  return (
    <ACard>
      <Browser>
        <BrowserBar aria-hidden="true">
          <Dots>
            <i />
            <i />
            <i />
          </Dots>
          <Url>
            <LockIcon />
            {profile.host}
          </Url>
          <span style={{ width: 29 }} />
        </BrowserBar>
        <BrowserView>
          <Shot src={profile.brandTheme.cover} alt={`${profile.host} homepage`} $zoom={profile.brandTheme.coverZoom} />
          <Status reading={reading} />
        </BrowserView>
      </Browser>
      <IdentityRow>
        <BrandLogo profile={profile} size={48} />
        <div style={{ minWidth: 0 }}>
          <Name>{profile.brand}</Name>
          <Meta>{profile.industry}</Meta>
        </div>
      </IdentityRow>
      <About $lines={2} style={{ marginTop: 10 }}>
        {profile.description}
      </About>
    </ACard>
  );
}

/* ---------- B. Full-bleed hero ---------- */

const BCard = styled.article`
  ${cardBase}
  border-color: transparent;
  background: #0b0d0e;
`;

const BScrim = styled.div`
  position: absolute;
  inset: 0;
  z-index: 1;
  background: linear-gradient(
    0deg,
    #000 0%,
    rgba(0, 0, 0, 0.92) 22%,
    rgba(0, 0, 0, 0.62) 42%,
    rgba(0, 0, 0, 0.28) 62%,
    rgba(0, 0, 0, 0.08) 78%,
    transparent 92%
  );
`;

const BContent = styled.div`
  position: absolute;
  inset: auto 0 0;
  z-index: 2;
  padding: 24px;
  color: #fff;

  ${Name} {
    color: #fff;
  }

  ${Meta} {
    color: rgba(255, 255, 255, 0.78);
  }

`;

function FullBleed({ profile, reading }) {
  return (
    <BCard>
      <Shot src={profile.brandTheme.cover} alt={`${profile.host} homepage`} $fitWidth />
      <BScrim aria-hidden="true" />
      <Status reading={reading} place="top-right" />
      <BContent>
        <BrandLogo profile={profile} size={56} />
        <Name style={{ marginTop: 14 }}>{profile.brand}</Name>
        <Meta>{meta(profile)}</Meta>
      </BContent>
    </BCard>
  );
}

/* ---------- C. Identity first ---------- */

const CCard = styled.article`
  ${cardBase}
  display: flex;
  flex-direction: column;
  padding: 24px;
`;

const CHead = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

const CTags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  margin-top: 6px;
`;

const CShot = styled.div`
  position: relative;
  flex: 1;
  min-height: 0;
  margin-top: 16px;
  overflow: hidden;
  border: 1px solid ${({ theme }) => tone(theme, 'border')};
  border-radius: 8px;
`;

function IdentityFirst({ profile, reading }) {
  return (
    <CCard>
      <CHead>
        <BrandLogo profile={profile} size={56} />
        <div style={{ minWidth: 0 }}>
          <Name>{profile.brand}</Name>
          <CTags>
            <Tag size="small" isPill>{profile.host}</Tag>
            <Tag size="small" isPill>{profile.industry}</Tag>
          </CTags>
        </div>
      </CHead>
      <About $lines={2}>{profile.description}</About>
      <CShot>
        <Shot src={profile.brandTheme.cover} alt={`${profile.host} homepage`} $zoom={profile.brandTheme.coverZoom} />
        <Status reading={reading} />
      </CShot>
    </CCard>
  );
}

/* ---------- D. Brand stage ---------- */

const DCard = styled.article`
  ${cardBase}
  display: flex;
  flex-direction: column;
  background: ${({ $soft, theme }) => $soft || tone(theme, 'recessed')};
`;

const DStage = styled.div`
  position: relative;
  flex: 1;
  min-height: 0;
  overflow: hidden;
  background: radial-gradient(
    120% 90% at 50% 0%,
    ${({ $accent }) => `color-mix(in srgb, ${$accent} 22%, transparent)`} 0%,
    transparent 70%
  );
`;

const DDevice = styled.div`
  position: absolute;
  top: 24px;
  left: 32px;
  right: 32px;
  bottom: -24px;
  overflow: hidden;
  border-radius: 10px 10px 0 0;
  background: ${({ theme }) => tone(theme, 'surface')};
  box-shadow:
    0 18px 40px rgba(10, 13, 14, 0.18),
    0 0 0 1px rgba(10, 13, 14, 0.06);
`;

const DPanel = styled.div`
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 20px 24px 24px;
  border-top: 1px solid ${({ theme }) => tone(theme, 'border')};
  background: ${({ theme }) => tone(theme, 'surface')};
`;

function BrandStage({ profile, reading }) {
  const theme = profile.brandTheme;
  return (
    <DCard $soft={theme.accentSoft}>
      <DStage $accent={theme.accent}>
        <DDevice>
          <Shot src={theme.cover} alt={`${profile.host} homepage`} $fitWidth />
        </DDevice>
        <Status reading={reading} />
      </DStage>
      <DPanel>
        <BrandLogo profile={profile} size={56} />
        <div style={{ minWidth: 0 }}>
          <Name>{profile.brand}</Name>
          <Meta>{meta(profile)}</Meta>
        </div>
      </DPanel>
    </DCard>
  );
}

/* ---------- Legibility studies: same full-bleed snapshot, four ways to hold the name ---------- */

const StudyCard = styled.article`
  ${cardBase}
  border-color: transparent;
`;

const StudyPhoto = styled.div`
  position: absolute;
  inset: 0;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: left top;
  }
`;

const StudyIdentity = styled.div`
  position: absolute;
  z-index: 2;
  right: 0;
  bottom: 0;
  left: 0;
  padding: 24px;
`;

const OnDark = styled(StudyIdentity)`
  ${Name} {
    margin-top: 14px;
    color: #fff;
    text-shadow: 0 1px 2px rgba(0, 0, 0, 0.45);
  }

  ${Meta} {
    color: rgba(255, 255, 255, 0.92);
    text-shadow: 0 1px 2px rgba(0, 0, 0, 0.45);
  }
`;

/** E. The snapshot stays sharp. A short gradient covers only the text. */
const ShortScrim = styled.div`
  position: absolute;
  inset: auto 0 0;
  z-index: 1;
  height: 46%;
  background: linear-gradient(
    0deg,
    rgba(10, 13, 14, 0.72) 0%,
    rgba(10, 13, 14, 0.4) 42%,
    transparent 100%
  );
`;

function ScrimOnly({ profile, reading }) {
  return (
    <StudyCard>
      <StudyPhoto>
        <img src={profile.brandTheme.cover} alt="" />
      </StudyPhoto>
      <ShortScrim aria-hidden="true" />
      <Status reading={reading} place="top-right" />
      <OnDark>
        <BrandLogo profile={profile} />
        <Name>{profile.brand}</Name>
        <Meta>{meta(profile)}</Meta>
      </OnDark>
    </StudyCard>
  );
}

/** F. The site ends in a solid white sheet. Text is dark, so it always reads. */
const Sheet = styled.div`
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 1;
  height: 168px;
  background: ${({ theme }) => tone(theme, 'surface')};
`;

const SheetIdentity = styled(StudyIdentity)`
  ${Name} {
    margin-top: 12px;
  }
`;

function WhiteSheet({ profile, reading }) {
  return (
    <StudyCard>
      <StudyPhoto>
        <img src={profile.brandTheme.cover} alt="" />
      </StudyPhoto>
      <Sheet />
      <Status reading={reading} place="top-right" />
      <SheetIdentity>
        <BrandLogo profile={profile} />
        <Name>{profile.brand}</Name>
        <Meta>{meta(profile)}</Meta>
      </SheetIdentity>
    </StudyCard>
  );
}

/** G. Blur lives inside a plate, so the rest of the site stays sharp. */
const Plate = styled.div`
  position: absolute;
  right: 12px;
  bottom: 12px;
  left: 12px;
  z-index: 2;
  padding: 16px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.88);
  border: 1px solid rgba(255, 255, 255, 0.7);
  box-shadow: 0 8px 24px rgba(10, 13, 14, 0.16);
  backdrop-filter: blur(18px);

  ${Name} {
    margin-top: 10px;
  }
`;

function GlassPlate({ profile, reading }) {
  return (
    <StudyCard>
      <StudyPhoto>
        <img src={profile.brandTheme.cover} alt="" />
      </StudyPhoto>
      <Status reading={reading} place="top-right" />
      <Plate>
        <BrandLogo profile={profile} size={48} />
        <Name>{profile.brand}</Name>
        <Meta>{meta(profile)}</Meta>
      </Plate>
    </StudyCard>
  );
}

/** H. A flat dark band. No fade, so the photo above it stays untouched. */
const InkBand = styled.div`
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 1;
  height: 156px;
  background: #1b1f21;
`;

function DarkBand({ profile, reading }) {
  return (
    <StudyCard>
      <StudyPhoto>
        <img src={profile.brandTheme.cover} alt="" />
      </StudyPhoto>
      <InkBand />
      <Status reading={reading} place="top-right" />
      <OnDark>
        <BrandLogo profile={profile} />
        <Name>{profile.brand}</Name>
        <Meta>{meta(profile)}</Meta>
      </OnDark>
    </StudyCard>
  );
}

const STUDIES = [
  {
    id: 'e',
    label: 'E. Short scrim',
    note: 'No blur. The site stays sharp, and a short gradient covers only the name.',
    Component: ScrimOnly,
  },
  {
    id: 'f',
    label: 'F. White sheet',
    note: 'The site ends cleanly. The name sits on white, so it reads on any page.',
    Component: WhiteSheet,
  },
  {
    id: 'g',
    label: 'G. Glass plate',
    note: 'The blur is boxed into a plate. Everything outside it stays sharp.',
    Component: GlassPlate,
  },
  {
    id: 'h',
    label: 'H. Dark band',
    note: 'A flat dark band. The photo above it is not faded or blurred.',
    Component: DarkBand,
  },
];

/* ---------- Page ---------- */

const SectionTitle = styled.h2`
  max-width: 1440px;
  margin: 56px auto 8px;
  ${type.xl}
  font-weight: 600;
  color: ${({ theme }) => tone(theme, 'titleFg')};
`;

const SectionSub = styled.p`
  max-width: 1440px;
  margin: 0 auto 24px;
  ${type.md}
  color: ${({ theme }) => tone(theme, 'bodyFg')};
`;

const VARIANTS = [
  {
    id: 'current',
    label: 'Current',
    note: 'What ships today. Reference for comparison.',
    Component: Current,
  },
  {
    id: 'a',
    label: 'A. Browser window',
    note: 'The snapshot reads as their live site, with the URL in the bar. Identity and what they do sit below.',
    Component: BrowserWindow,
  },
  {
    id: 'b',
    label: 'B. Full-bleed hero',
    note: 'The site fills the card. A black gradient covers a cut-off bottom, and the logo, name, and industry sit on it.',
    Component: FullBleed,
  },
  {
    id: 'c',
    label: 'C. Identity first',
    note: 'Who they are leads. The snapshot becomes supporting evidence, and the industry is a tag.',
    Component: IdentityFirst,
  },
  {
    id: 'd',
    label: 'D. Brand stage',
    note: 'The site floats on a tint of their brand color. Identity anchors the bottom like a profile footer.',
    Component: BrandStage,
  },
];

export default function BusinessProfileVariations() {
  const [brand, setBrand] = useState('swift');
  const [reading, setReading] = useState(true);
  const profile = PROFILES[brand];

  return (
    <ThemeProvider>
      <Page>
        <PageHeader>
          <div>
            <PageTitle>Business profile card</PageTitle>
            <PageSub>Same card size as the review step. The legibility studies keep the full-bleed site.</PageSub>
          </div>
          <Controls>
            <Segment role="group" aria-label="Business">
              <Button size="small" isPill isPrimary={brand === 'swift'} isBasic={brand !== 'swift'} onClick={() => setBrand('swift')}>
                Swift Finance
              </Button>
              <Button size="small" isPill isPrimary={brand === 'forge'} isBasic={brand !== 'forge'} onClick={() => setBrand('forge')}>
                Forge Athletics
              </Button>
            </Segment>
            <Segment role="group" aria-label="State">
              <Button size="small" isPill isPrimary={reading} isBasic={!reading} onClick={() => setReading(true)}>
                Reading
              </Button>
              <Button size="small" isPill isPrimary={!reading} isBasic={reading} onClick={() => setReading(false)}>
                Done
              </Button>
            </Segment>
          </Controls>
        </PageHeader>

        <SectionTitle>Legibility</SectionTitle>
        <SectionSub>
          Four ways to keep the name readable without smearing the website.
        </SectionSub>
        <Grid>
          {STUDIES.map(({ id, label, note, Component }) => (
            <Slot key={id} id={`variant-${id}`}>
              <SlotLabel>{label}</SlotLabel>
              <SlotNote>{note}</SlotNote>
              <Frame>
                <Component profile={profile} reading={reading} />
              </Frame>
            </Slot>
          ))}
        </Grid>

        <SectionTitle>Earlier directions</SectionTitle>
        <Grid>
          {VARIANTS.map(({ id, label, note, Component }) => (
            <Slot key={id} id={`variant-${id}`}>
              <SlotLabel>{label}</SlotLabel>
              <SlotNote>{note}</SlotNote>
              <Frame>
                <Component profile={profile} reading={reading} />
              </Frame>
            </Slot>
          ))}
        </Grid>
      </Page>
    </ThemeProvider>
  );
}
