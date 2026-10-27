import styled, { createGlobalStyle } from "styled-components";
import { ThemeProvider } from "@zendesk-ui/react-components";
import {
  buildDomainProfile,
  buildDescriptionProfile,
} from "./domainProfile";
import { BrandSidePreview } from "./BrandSidePreview";
import { tone, type } from "./flora";

/* index.css locks body for the fullscreen onboarding shell — gallery needs scroll. */
const ScrollUnlock = createGlobalStyle`
  html,
  body {
    height: auto;
    min-height: 100%;
    overflow: auto;
  }

  #root {
    min-height: 100%;
  }
`;

const DOMAIN_OPTIONS = [
  {
    id: "identity",
    label: "A · Compact identity",
    note: "Quiet · logo, domain, industry",
    variant: "identity",
  },
  {
    id: "identity-blurb",
    label: "B · Identity + blurb",
    note: "Quiet · with what we found",
    variant: "identity-blurb",
  },
  {
    id: "brand-wash",
    label: "C · Brand wash",
    note: "Gradient · brand color field",
    variant: "brand-wash",
  },
  {
    id: "wash-tags",
    label: "C+H · Wash + tags",
    note: "Gradient wash + enrichment chips + blurb",
    variant: "wash-tags",
  },
  {
    id: "solid-band",
    label: "D · Solid band",
    note: "Solid · brand color block",
    variant: "solid-band",
  },
  {
    id: "solid-field",
    label: "E · Soft solid row",
    note: "Solid · soft tint band + row",
    variant: "solid-field",
  },
  {
    id: "ink-panel",
    label: "F · Ink panel",
    note: "Solid · full brand color header",
    variant: "ink-panel",
  },
  {
    id: "logo-hero",
    label: "G · Logo poster",
    note: "Solid soft · mark alone up top",
    variant: "logo-hero",
  },
  {
    id: "tags-blurb",
    label: "H · Tags + blurb",
    note: "Quiet · enrichment chips",
    variant: "tags-blurb",
  },
  {
    id: "accent-bar",
    label: "I · Accent bar",
    note: "Solid · thick brand bar",
    variant: "accent-bar",
  },
];

/** No website / no logo / no brand color — enrichment from a pasted description. */
const DESC_OPTIONS = [
  {
    id: "desc-plain",
    label: "N · Plain card (production default)",
    note: "Figma 3520:25160 / 3520:25190 · name, blurb, tags, disclaimer",
    variant: "desc-plain",
  },
  {
    id: "desc-initial",
    label: "J · Monogram + story",
    note: "Fallback · letter mark + name + industry + blurb",
    variant: "desc-initial",
  },
  {
    id: "desc-story",
    label: "K · Story first",
    note: "Fallback · blurb as hero, neutral tags below",
    variant: "desc-story",
  },
  {
    id: "desc-facts",
    label: "L · Fact rows",
    note: "Fallback · industry / location / channels + blurb",
    variant: "desc-facts",
  },
  {
    id: "desc-tags",
    label: "M · Name + tags",
    note: "Fallback · name, blurb, neutral enrichment chips",
    variant: "desc-tags",
  },
];

const BRIGHTBLOOM_DESCRIPTION =
  "BrightBloom is a small plant shop based in Portland, Oregon. We sell indoor plants, pots, and care kits online and in our store. Popular items include the Starter Succulent Set and Ceramic Planter Duo. We’re open Tuesday–Sunday, 10am–6pm. Customers can return unused products within 30 days for store credit, an exchange, or a refund. We also offer local delivery within 10 miles.";

const Page = styled.main`
  box-sizing: border-box;
  min-height: 100dvh;
  padding: 48px clamp(24px, 4vw, 48px) 72px;
  background: ${({ theme }) => tone(theme, "canvas")};
  font-family: ${({ theme }) => theme?.fonts?.system || "system-ui, sans-serif"};
`;

const Intro = styled.header`
  max-width: 560px;
  margin: 0 0 40px;
`;

const Title = styled.h1`
  margin: 0 0 8px;
  ${type.xxl}
  font-weight: 600;
  letter-spacing: -0.02em;
  color: ${({ theme }) => tone(theme, "titleFg")};
`;

const Sub = styled.p`
  margin: 0;
  ${type.md}
  color: ${({ theme }) => tone(theme, "bodyFg")};
  text-wrap: pretty;
`;

const Section = styled.section`
  margin: 0 0 56px;
`;

const SectionTitle = styled.h2`
  margin: 0 0 6px;
  ${type.xl}
  font-weight: 600;
  letter-spacing: -0.02em;
  color: ${({ theme }) => tone(theme, "titleFg")};
`;

const SectionSub = styled.p`
  margin: 0 0 28px;
  max-width: 560px;
  ${type.md}
  color: ${({ theme }) => tone(theme, "bodyFg")};
  text-wrap: pretty;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 336px));
  gap: 40px 36px;
  align-items: start;
`;

const Slot = styled.section`
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
`;

const SlotLabel = styled.h3`
  margin: 0;
  ${type.md}
  font-weight: 600;
  letter-spacing: -0.01em;
  color: ${({ theme }) => tone(theme, "titleFg")};
`;

const SlotNote = styled.p`
  margin: 0;
  ${type.sm}
  color: ${({ theme }) => tone(theme, "bodyFg")};
`;

function OptionGrid({ options, profile, logoSrc, faviconSrc, brandTheme }) {
  return (
    <Grid>
      {options.map((option) => (
        <Slot key={option.id}>
          <div>
            <SlotLabel>{option.label}</SlotLabel>
            <SlotNote>{option.note}</SlotNote>
          </div>
          <BrandSidePreview
            profile={profile}
            logoSrc={logoSrc}
            faviconSrc={faviconSrc}
            brandTheme={brandTheme}
            variant={option.variant}
            ready
            animate={false}
          />
        </Slot>
      ))}
    </Grid>
  );
}

export function SidePreviewGallery() {
  const domainProfile = buildDomainProfile("swiftfinance.io");
  const brandTheme = domainProfile.brandTheme;
  const logoSrc = brandTheme?.useAssets ? brandTheme.logo : null;
  const descProfile = buildDescriptionProfile(BRIGHTBLOOM_DESCRIPTION);

  return (
    <ThemeProvider>
      <ScrollUnlock />
      <Page>
        <Intro>
          <Title>Side panel options</Title>
          <Sub>
            Two enrichment paths: website (logo + brand color) and description
            only (no domain, no logo, no brand color).
          </Sub>
        </Intro>

        <Section>
          <SectionTitle>With a website</SectionTitle>
          <SectionSub>
            Logo, favicon, brand color, industry, blurb — solid and gradient
            treatments for production.
          </SectionSub>
          <OptionGrid
            options={DOMAIN_OPTIONS}
            profile={domainProfile}
            logoSrc={logoSrc}
            faviconSrc={logoSrc}
            brandTheme={brandTheme}
          />
        </Section>

        <Section id="desc">
          <SectionTitle>No domain · description only</SectionTitle>
          <SectionSub>
            User pasted a business description (BrightBloom sample). We infer
            name, industry, location, and tags — no logo asset or brand color.
          </SectionSub>
          <OptionGrid options={DESC_OPTIONS} profile={descProfile} />
        </Section>
      </Page>
    </ThemeProvider>
  );
}

export default SidePreviewGallery;
