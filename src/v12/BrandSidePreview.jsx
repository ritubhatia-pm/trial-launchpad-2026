import styled, { css, keyframes } from "styled-components";
import { Skeleton } from "@zendesk-ui/react-components";
import { tone, type } from "./flora";

/**
 * Production-feasible side cards from enrichment (logo, favicon, brand color,
 * industry, short description). No live website snapshot.
 *
 * Gradients: brand-wash, wash-tags (production default — Figma 3637:4974 / 3637:5847)
 * Solids: solid-band, solid-field, ink-panel, accent-bar
 * Quiet: identity, identity-blurb, tags-blurb, logo-hero
 * No domain (description only): desc-plain (production default — Figma
 * 3520:25160 / 3520:25190), desc-initial, desc-story, desc-facts, desc-tags
 */
export const SIDE_PREVIEW_MODES = [
  "identity",
  "identity-blurb",
  "brand-wash",
  "solid-band",
  "solid-field",
  "ink-panel",
  "logo-hero",
  "tags-blurb",
  "accent-bar",
  "wash-tags",
  "desc-plain",
  "desc-initial",
  "desc-story",
  "desc-facts",
  "desc-tags",
];

export const DESC_ONLY_MODES = [
  "desc-plain",
  "desc-initial",
  "desc-story",
  "desc-facts",
  "desc-tags",
];

export function getSidePreviewMode(search = "", storyboardSide) {
  try {
    const fromUrl = new URLSearchParams(search).get("v12Side");
    if (fromUrl && SIDE_PREVIEW_MODES.includes(fromUrl)) return fromUrl;
  } catch {
    /* ignore */
  }
  if (storyboardSide && SIDE_PREVIEW_MODES.includes(storyboardSide)) {
    return storyboardSide;
  }
  return "wash-tags";
}

/** Prefer a description-only card when there is no domain enrichment. */
export function resolveSidePreviewVariant(mode, profile) {
  if (profile?.fromDescription && !DESC_ONLY_MODES.includes(mode)) {
    return "desc-plain";
  }
  return mode;
}

const cascadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const FadeIn = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ $gap = 0 }) => `${$gap}px`};
  min-width: 0;
  animation: ${cascadeIn} 0.45s cubic-bezier(0.22, 1, 0.36, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const ALL_REVEALED = {
  wash: true,
  logo: true,
  identity: true,
  blurb: true,
  tags: true,
};

const NONE_REVEALED = {
  wash: false,
  logo: false,
  identity: false,
  blurb: false,
  tags: false,
};

function normalizeReveal(ready, reveal) {
  if (reveal) {
    return { ...NONE_REVEALED, ...reveal };
  }
  return ready ? ALL_REVEALED : NONE_REVEALED;
}

export const BusinessLogo = styled.span`
  position: relative;
  width: ${({ $size = 48 }) => `${$size}px`};
  height: ${({ $size = 48 }) => `${$size}px`};
  border-radius: ${({ $round }) => ($round ? "50%" : "12px")};
  overflow: hidden;
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  background: ${({ theme, $accent, $plate }) =>
    $plate ? tone(theme, "surface") : $accent || tone(theme, "emphasis")};
  color: ${({ theme, $plate, $accent }) =>
    $plate ? $accent || tone(theme, "titleFg") : tone(theme, "onEmphasis")};
  ${type.lg}
  font-weight: 600;
  box-shadow: ${({ $elevated, $onInk }) => {
    if ($onInk) return "0 0 0 1px rgba(255, 255, 255, 0.28)";
    if ($elevated) return "0 6px 18px rgba(10, 13, 14, 0.14)";
    return "none";
  }};
  border: ${({ $plate, theme }) =>
    $plate ? `1px solid ${tone(theme, "border")}` : "none"};

  img {
    width: ${({ $logoScale = 1 }) => `${$logoScale * 100}%`};
    height: ${({ $logoScale = 1 }) => `${$logoScale * 100}%`};
    max-width: none;
    object-fit: cover;
    display: block;
  }
`;

const BrandPreview = styled.aside`
  display: flex;
  flex-direction: column;
  min-width: 0;
  width: 100%;
  height: 100%;
  align-self: stretch;
  ${({ $animate }) =>
    $animate &&
    css`
      animation: ${cascadeIn} 0.55s cubic-bezier(0.22, 1, 0.36, 1) both;

      @media (prefers-reduced-motion: reduce) {
        animation: none;
      }
    `}
`;

const Shell = styled.div`
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  flex: 1 1 auto;
  border-radius: ${({ $radius = 16 }) => `${$radius}px`};
  background: ${({ theme }) => tone(theme, "surface")};
  border: ${({ $plain, theme }) =>
    $plain ? "none" : `1px solid ${tone(theme, "border")}`};
  overflow: hidden;
  display: flex;
  flex-direction: column;
  ${({ $minHeight }) =>
    $minHeight &&
    css`
      min-height: ${$minHeight}px;
      height: 100%;
    `}
`;

/**
 * Outer mount for the no-website card (Figma 3701:7912) — 8px bordered
 * frame (radius 24) around the inner 16px shell.
 */
const Mount = styled.div`
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  min-height: 257px;
  padding: 8px;
  border-radius: 24px;
  background: ${({ theme }) => tone(theme, "surface")};
  border: 1px solid ${({ theme }) => tone(theme, "border")};
  display: flex;
`;

const Bone = styled(Skeleton)`
  display: block;
  flex-shrink: 0;
`;

/** Figma 3701:7731 — 12/16 regular, fg-subtle (#646864). */
const Disclaimer = styled.p`
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.system};
  font-size: 12px;
  line-height: 16px;
  font-weight: 400;
  font-style: ${({ $italic }) => ($italic ? "italic" : "normal")};
  letter-spacing: -0.0004px;
  color: ${({ theme }) => tone(theme, "labelFg")};
  opacity: ${({ $visible }) => ($visible ? 1 : 0)};
  ${({ $pin }) =>
    $pin &&
    css`
      margin-top: auto;
    `}
`;

const Body = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ $gap = 12 }) => `${$gap}px`};
  padding: ${({ $pad = "18px 20px 20px" }) => $pad};
  background: ${({ $bg }) => $bg || "transparent"};
  ${({ $grow }) =>
    $grow &&
    css`
      flex: 1 1 auto;
      min-height: 0;
    `}
  ${({ $spread }) =>
    $spread &&
    css`
      flex: 1 1 auto;
      justify-content: space-between;
      min-height: 216px;
    `}
`;

const Wash = styled.div`
  position: relative;
  height: ${({ $tall }) => ($tall ? "112px" : "96px")};
  flex-shrink: 0;
  /* Figma 3701:7719 — wash sits under the 24px shell clip. */
  border-radius: ${({ $tall }) => ($tall ? "16px 16px 0 0" : "0")};
  background: ${({ $soft, $accent, $mode }) => {
    if ($mode === "none") return "transparent";
    if ($mode === "solid") return $accent || "#4d42cc";
    if ($mode === "soft") return $soft || "#EEF2FF";
    /* Figma 3701:7719 — #4d42cc → transparent, 180deg. */
    return `linear-gradient(
      180deg,
      ${$accent || "#4d42cc"} 0%,
      ${$accent || "#4d42cc"}00 100%
    )`;
  }};
`;

/** Figma 3701:7720 — 52×52 at left 19 / top 67 on the 112 wash. */
const OverlapLogo = styled.div`
  position: absolute;
  left: 19px;
  ${({ $figma }) =>
    $figma
      ? css`
          top: 67px;
        `
      : css`
          bottom: -16px;
        `}
`;

const Hero = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 14px;
  padding: ${({ $pad = "28px 20px 22px" }) => $pad};
  text-align: center;
  background: ${({ $bg }) => $bg || "#EEF2FF"};
`;

const Bar = styled.div`
  height: ${({ $tall }) => ($tall ? "10px" : "4px")};
  width: 100%;
  background: ${({ $accent }) => $accent || "#4F46E5"};
`;

const Ink = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 22px 20px 20px;
  background: ${({ $accent }) => $accent || "#4F46E5"};
  color: #fff;
`;

const Row = styled.div`
  display: flex;
  align-items: ${({ $align = "center" }) => $align};
  gap: 12px;
`;

const Copy = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ $gap = 4 }) => `${$gap}px`};
  min-width: 0;
  width: ${({ $full }) => ($full ? "100%" : "auto")};
  align-items: ${({ $center }) => ($center ? "center" : "stretch")};
  text-align: ${({ $center }) => ($center ? "center" : "left")};
`;

const Name = styled.p`
  margin: 0;
  ${type.lg}
  /* Figma 3701:7723 — Large/Bold 18/24, tracking -0.45px. */
  letter-spacing: -0.45px;
  color: ${({ theme, $onInk }) =>
    $onInk ? "#fff" : tone(theme, "titleFg")};
`;

const Meta = styled.p`
  margin: 0;
  ${type.md}
  /* Figma 3701:7725 — Medium/Default tracking -0.154px. */
  letter-spacing: -0.154px;
  color: ${({ theme, $onInk, $tint, $ink }) =>
    $onInk
      ? "rgba(255, 255, 255, 0.82)"
      : $ink
        ? tone(theme, "titleFg")
        : $tint || tone(theme, "bodyFg")};
  display: inline-flex;
  align-items: center;
  justify-content: ${({ $center }) => ($center ? "center" : "flex-start")};
  gap: 6px;
  min-width: 0;
`;

const Favicon = styled.span`
  width: 14px;
  height: 14px;
  border-radius: 3px;
  overflow: hidden;
  flex-shrink: 0;
  display: inline-flex;
  background: ${({ theme }) => tone(theme, "recessed")};
  box-shadow: inset 0 0 0 1px rgba(10, 13, 14, 0.06);

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
`;

const Blurb = styled.p`
  margin: 0;
  ${type.md}
  letter-spacing: -0.154px;
  color: ${({ theme, $ink }) => tone(theme, $ink ? "titleFg" : "bodyFg")};
  text-wrap: pretty;
  line-height: 20px;
`;

const Rule = styled.div`
  height: 1px;
  width: 100%;
  background: ${({ theme }) => tone(theme, "borderSubtle")};
  margin: 2px 0;
`;

const TagRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  ${({ $pinBottom }) =>
    $pinBottom &&
    css`
      margin-top: auto;
    `}
`;

const SoftTag = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: ${({ $pill }) => ($pill ? "20px" : "22px")};
  /* Figma 🌸 Tag pill — px 8, py 2. */
  padding: ${({ $pill }) => ($pill ? "2px 8px" : "0 8px")};
  box-sizing: border-box;
  border-radius: ${({ $pill }) => ($pill ? "999px" : "6px")};
  ${type.sm}
  font-weight: ${({ $pill }) => ($pill ? 600 : 500)};
  letter-spacing: -0.01em;
  color: ${({ theme, $accent, $neutral }) =>
    $neutral ? tone(theme, "titleFg") : $accent || "#4F46E5"};
  background: ${({ theme, $soft, $neutral, $pill }) =>
    $neutral && $pill ? "#eae9e8" : $neutral ? tone(theme, "recessed") : $soft || "#EEF2FF"};
  box-shadow: ${({ theme, $accent, $neutral, $pill }) =>
    $neutral && $pill
      ? "none"
      : `inset 0 0 0 1px ${
          $neutral
            ? tone(theme, "borderSubtle")
            : $accent
              ? `${$accent}22`
              : "transparent"
        }`};
`;

const Eyebrow = styled.p`
  margin: 0;
  ${type.sm}
  font-weight: 600;
  letter-spacing: -0.01em;
  color: ${({ theme }) => tone(theme, "labelFg")};
`;

const FactList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
`;

const FactRow = styled.li`
  display: grid;
  grid-template-columns: 72px minmax(0, 1fr);
  gap: 10px;
  align-items: start;
`;

const FactLabel = styled.span`
  ${type.sm}
  font-weight: 600;
  color: ${({ theme }) => tone(theme, "labelFg")};
`;

const FactValue = styled.span`
  ${type.md}
  color: ${({ theme }) => tone(theme, "titleFg")};
  text-wrap: pretty;
`;

function brandSideBlurb(profile) {
  const raw = String(profile.description || "").trim();
  if (!raw) {
    return profile.industry
      ? `We\u2019ll use this to personalize your trial for ${profile.industry}.`
      : "We\u2019ll use what we found to personalize your trial.";
  }
  const sentence = raw.split(/(?<=[.!?])\s+/)[0] || raw;
  return sentence.length > 140
    ? `${sentence.slice(0, 137).trim()}\u2026`
    : sentence;
}

function LogoMark({
  profile,
  logoSrc,
  brandTheme,
  size = 48,
  elevated = false,
  plate = false,
  onInk = false,
}) {
  return (
    <BusinessLogo
      $size={size}
      $elevated={elevated}
      $plate={plate}
      $onInk={onInk}
      $accent={brandTheme?.accent}
      $logoScale={brandTheme?.logoScale ?? 1}
      aria-hidden="true"
    >
      {logoSrc ? <img src={logoSrc} alt="" /> : profile.logoInitial}
    </BusinessLogo>
  );
}

function DomainLine({
  host,
  faviconSrc,
  onInk = false,
  center = false,
  tint,
  ink = false,
  showFavicon = true,
}) {
  if (!host) return null;
  return (
    <Meta $onInk={onInk} $center={center} $tint={tint} $ink={ink}>
      {!onInk && showFavicon && faviconSrc ? (
        <Favicon aria-hidden="true">
          <img src={faviconSrc} alt="" />
        </Favicon>
      ) : null}
      <span>{host}</span>
    </Meta>
  );
}

function IdentityRow({
  profile,
  logoSrc,
  brandTheme,
  favicon,
  showIndustry = true,
}) {
  return (
    <Row $align="flex-start">
      <LogoMark profile={profile} logoSrc={logoSrc} brandTheme={brandTheme} />
      <Copy>
        <Name>{profile.brand || "Your business"}</Name>
        <DomainLine host={profile.host} faviconSrc={favicon} />
        {showIndustry && profile.industry ? (
          <Meta>{profile.industry}</Meta>
        ) : null}
      </Copy>
    </Row>
  );
}

/**
 * @param {typeof SIDE_PREVIEW_MODES[number]} variant
 */
export function BrandSidePreview({
  profile,
  logoSrc,
  brandTheme,
  faviconSrc,
  retail = false,
  variant = "identity-blurb",
  ready = true,
  /** Staged reveal for wash-tags / desc-plain (crawl → enrich → LLM). */
  reveal,
  animate = true,
}) {
  const stage = normalizeReveal(ready, reveal);
  const blurb = brandSideBlurb(profile);
  const favicon = faviconSrc || logoSrc;
  const soft = brandTheme?.accentSoft || brandTheme?.latte || "#EEF2FF";
  const accent = brandTheme?.accent || "#4F46E5";
  const tags = (profile.tags || [])
    .filter((t) => t && t !== profile.host)
    .slice(0, 3);
  const tagList =
    tags.length > 0 ? tags : profile.industry ? [profile.industry] : [];

  /* Gallery / non-progressive variants still use a binary skeleton. */
  if (
    !reveal &&
    !ready &&
    variant !== "wash-tags" &&
    variant !== "desc-plain"
  ) {
    return (
      <BrandPreview $retail={retail} $animate={animate}>
        <Shell>
          <Body $gap={14} $pad="20px">
            <Bone style={{ width: 120, height: 24, borderRadius: 4 }} />
            <Bone style={{ width: "100%", height: 16, borderRadius: 4 }} />
            <Bone style={{ width: "80%", height: 16, borderRadius: 4 }} />
          </Body>
        </Shell>
      </BrandPreview>
    );
  }

  let inner = null;

  if (variant === "identity") {
    inner = (
      <Body $gap={0} $pad="20px">
        <IdentityRow
          profile={profile}
          logoSrc={logoSrc}
          brandTheme={brandTheme}
          favicon={favicon}
        />
      </Body>
    );
  } else if (variant === "identity-blurb") {
    inner = (
      <Body $gap={14} $pad="20px">
        <IdentityRow
          profile={profile}
          logoSrc={logoSrc}
          brandTheme={brandTheme}
          favicon={favicon}
        />
        <Rule />
        <Blurb>{blurb}</Blurb>
      </Body>
    );
  } else if (variant === "brand-wash") {
    inner = (
      <>
        <Wash $soft={soft} $accent={accent} $mode="gradient">
          <OverlapLogo>
            <LogoMark
              profile={profile}
              logoSrc={logoSrc}
              brandTheme={brandTheme}
              size={52}
              elevated
            />
          </OverlapLogo>
        </Wash>
        <Body $gap={10} $pad="34px 20px 20px">
          <Copy>
            <Name>{profile.brand || "Your business"}</Name>
            <DomainLine host={profile.host} faviconSrc={favicon} />
          </Copy>
          <Blurb>{blurb}</Blurb>
        </Body>
      </>
    );
  } else if (variant === "wash-tags") {
    /* Production default — Figma 3637:4974 / 3637:5847.
       Stages land in crawl order: wash → logo → name → blurb → tags. */
    inner = (
      <>
        <Wash
          $soft={stage.wash ? soft : "#e8e7e6"}
          $accent={accent}
          $mode={stage.wash ? "gradient" : "soft"}
          $tall
        >
          <OverlapLogo $figma>
            {stage.logo ? (
              <FadeIn key="logo">
                <LogoMark
                  profile={profile}
                  logoSrc={logoSrc}
                  brandTheme={brandTheme}
                  size={52}
                  elevated
                />
              </FadeIn>
            ) : (
              <Bone style={{ width: 52, height: 52, borderRadius: 12 }} />
            )}
          </OverlapLogo>
        </Wash>
        <Body $gap={16} $pad="20px" $grow>
          <Copy>
            {stage.identity ? (
              <FadeIn key="identity" $gap={4}>
                <Name>{profile.brand || "Your business"}</Name>
                <DomainLine
                  host={profile.host}
                  faviconSrc={favicon}
                  showFavicon={false}
                  ink
                />
              </FadeIn>
            ) : (
              <>
                <Bone style={{ width: 168, height: 24, borderRadius: 4 }} />
                <Bone style={{ width: 108, height: 20, borderRadius: 4 }} />
              </>
            )}
          </Copy>
          {stage.blurb ? (
            <FadeIn key="blurb">
              <Blurb $ink>{blurb}</Blurb>
            </FadeIn>
          ) : (
            <Copy style={{ gap: 6 }}>
              <Bone style={{ width: "100%", height: 16, borderRadius: 4 }} />
              <Bone style={{ width: "100%", height: 16, borderRadius: 4 }} />
              <Bone style={{ width: "68%", height: 16, borderRadius: 4 }} />
            </Copy>
          )}
          {stage.tags && tagList.length ? (
            <FadeIn key="tags">
              <TagRow>
                {tagList.map((tag) => (
                  <SoftTag key={tag} $neutral $pill>
                    {tag}
                  </SoftTag>
                ))}
              </TagRow>
            </FadeIn>
          ) : (
            <TagRow>
              <Bone style={{ width: 194, height: 20, borderRadius: 999 }} />
              <Bone style={{ width: 64, height: 20, borderRadius: 999 }} />
              <Bone style={{ width: 136, height: 20, borderRadius: 999 }} />
            </TagRow>
          )}
          <Disclaimer $visible={stage.tags} $pin>
            AI-generated content from website.
          </Disclaimer>
        </Body>
      </>
    );
  } else if (variant === "desc-plain") {
    /* Production default for description-only — Figma 3701:7912.
       Mount 8/24 → inner shell 16, body 12 pad, name↔blurb 16, tags, summary. */
    inner = (
      <Body $gap={16} $pad="12px" $spread>
        <Copy $gap={16} $full>
          {stage.identity ? (
            <FadeIn key="desc-name">
              <Name>{profile.brand || "Your business"}</Name>
            </FadeIn>
          ) : (
            <Bone style={{ width: 148, height: 24, borderRadius: 4 }} />
          )}
          {stage.blurb ? (
            <FadeIn key="desc-blurb">
              <Blurb $ink>{blurb}</Blurb>
            </FadeIn>
          ) : (
            <>
              <Bone style={{ width: "100%", height: 16, borderRadius: 4 }} />
              <Bone style={{ width: "100%", height: 16, borderRadius: 4 }} />
              <Bone style={{ width: "72%", height: 16, borderRadius: 4 }} />
            </>
          )}
        </Copy>
        {stage.tags && tagList.length ? (
          <FadeIn key="desc-tags">
            <TagRow>
              {tagList.map((tag) => (
                <SoftTag key={tag} $neutral $pill>
                  {tag}
                </SoftTag>
              ))}
            </TagRow>
          </FadeIn>
        ) : (
          <TagRow>
            <Bone style={{ width: 64, height: 20, borderRadius: 999 }} />
            <Bone style={{ width: 148, height: 20, borderRadius: 999 }} />
            <Bone style={{ width: 128, height: 20, borderRadius: 999 }} />
          </TagRow>
        )}
        <Disclaimer $visible={stage.tags} $pin>
          AI-generated summary.
        </Disclaimer>
      </Body>
    );
  } else if (variant === "solid-band") {
    inner = (
      <>
        <Wash $accent={accent} $mode="solid">
          <OverlapLogo>
            <LogoMark
              profile={profile}
              logoSrc={logoSrc}
              brandTheme={brandTheme}
              size={52}
              elevated
            />
          </OverlapLogo>
        </Wash>
        <Body $gap={10} $pad="34px 20px 20px">
          <Copy>
            <Name>{profile.brand || "Your business"}</Name>
            <DomainLine host={profile.host} faviconSrc={favicon} />
            {profile.industry ? <Meta>{profile.industry}</Meta> : null}
          </Copy>
          <Blurb>{blurb}</Blurb>
        </Body>
      </>
    );
  } else if (variant === "solid-field") {
    /* Horizontal: logo left, copy right on a solid soft slab. */
    inner = (
      <>
        <Body $gap={14} $pad="20px" $bg={soft}>
          <Row>
            <LogoMark
              profile={profile}
              logoSrc={logoSrc}
              brandTheme={brandTheme}
              size={56}
              elevated
            />
            <Copy>
              <Name>{profile.brand || "Your business"}</Name>
              <DomainLine host={profile.host} faviconSrc={favicon} />
              {profile.industry ? <Meta>{profile.industry}</Meta> : null}
            </Copy>
          </Row>
        </Body>
        <Body $gap={0} $pad="16px 20px 20px">
          <Blurb>{blurb}</Blurb>
        </Body>
      </>
    );
  } else if (variant === "ink-panel") {
    inner = (
      <>
        <Ink $accent={accent}>
          <Row>
            <LogoMark
              profile={profile}
              logoSrc={logoSrc}
              brandTheme={brandTheme}
              size={44}
              onInk
            />
            <Copy>
              <Name $onInk>{profile.brand || "Your business"}</Name>
              <DomainLine host={profile.host} onInk />
            </Copy>
          </Row>
          {profile.industry ? (
            <Meta $onInk>{profile.industry}</Meta>
          ) : null}
        </Ink>
        <Body $gap={0} $pad="16px 20px 20px">
          <Blurb>{blurb}</Blurb>
        </Body>
      </>
    );
  } else if (variant === "logo-hero") {
    /* Poster: mark alone on soft solid, identity + blurb below. */
    inner = (
      <>
        <Hero $bg={soft} $pad="36px 20px 28px">
          <LogoMark
            profile={profile}
            logoSrc={logoSrc}
            brandTheme={brandTheme}
            size={80}
            elevated
          />
        </Hero>
        <Body $gap={8} $pad="18px 20px 20px">
          <Copy>
            <Name>{profile.brand || "Your business"}</Name>
            <DomainLine host={profile.host} faviconSrc={favicon} />
          </Copy>
          <Blurb>{blurb}</Blurb>
        </Body>
      </>
    );
  } else if (variant === "tags-blurb") {
    inner = (
      <Body $gap={14} $pad="20px">
        <IdentityRow
          profile={profile}
          logoSrc={logoSrc}
          brandTheme={brandTheme}
          favicon={favicon}
          showIndustry={false}
        />
        {tags.length ? (
          <TagRow>
            {tags.map((tag) => (
              <SoftTag key={tag} $accent={accent} $soft={soft}>
                {tag}
              </SoftTag>
            ))}
          </TagRow>
        ) : profile.industry ? (
          <TagRow>
            <SoftTag $accent={accent} $soft={soft}>
              {profile.industry}
            </SoftTag>
          </TagRow>
        ) : null}
        <Blurb>{blurb}</Blurb>
      </Body>
    );
  } else if (variant === "desc-initial") {
    /* No domain: monogram + name + industry + blurb. Flora chrome, not brand color. */
    inner = (
      <Body $gap={14} $pad="20px" $grow>
        <Eyebrow>From your description</Eyebrow>
        <Row $align="flex-start">
          <LogoMark profile={profile} size={48} elevated />
          <Copy>
            <Name>{profile.brand || "Your business"}</Name>
            {profile.industry ? <Meta>{profile.industry}</Meta> : null}
          </Copy>
        </Row>
        <Blurb>{blurb}</Blurb>
      </Body>
    );
  } else if (variant === "desc-story") {
    /* No domain: story-first — blurb is the hero, tags as proof of enrichment. */
    const tagList =
      tags.length > 0
        ? tags
        : profile.industry
          ? [profile.industry]
          : [];
    inner = (
      <Body $gap={14} $pad="20px" $grow>
        <Eyebrow>From your description</Eyebrow>
        <Name>{profile.brand || "Your business"}</Name>
        <Blurb>{blurb}</Blurb>
        {tagList.length ? (
          <TagRow $pinBottom>
            {tagList.map((tag) => (
              <SoftTag key={tag} $neutral>
                {tag}
              </SoftTag>
            ))}
          </TagRow>
        ) : null}
      </Body>
    );
  } else if (variant === "desc-facts") {
    /* No domain: structured facts inferred from the description. */
    const facts = [
      profile.industry ? { label: "Industry", value: profile.industry } : null,
      profile.subIndustry
        ? { label: "Location", value: profile.subIndustry }
        : null,
      tags.find((t) => /online|store|shop/i.test(t))
        ? {
            label: "Channels",
            value: tags.find((t) => /online|store|shop/i.test(t)),
          }
        : null,
    ].filter(Boolean);
    inner = (
      <Body $gap={14} $pad="20px" $grow>
        <Eyebrow>From your description</Eyebrow>
        <Name>{profile.brand || "Your business"}</Name>
        {facts.length ? (
          <FactList>
            {facts.map((fact) => (
              <FactRow key={fact.label}>
                <FactLabel>{fact.label}</FactLabel>
                <FactValue>{fact.value}</FactValue>
              </FactRow>
            ))}
          </FactList>
        ) : null}
        <Rule />
        <Blurb>{blurb}</Blurb>
      </Body>
    );
  } else if (variant === "desc-tags") {
    /* No domain: name + blurb + neutral enrichment chips. */
    const tagList =
      tags.length > 0
        ? tags
        : profile.industry
          ? [profile.industry]
          : [];
    inner = (
      <Body $gap={14} $pad="20px" $grow>
        <Eyebrow>From your description</Eyebrow>
        <Copy>
          <Name>{profile.brand || "Your business"}</Name>
          {profile.industry ? <Meta>{profile.industry}</Meta> : null}
        </Copy>
        <Blurb>{blurb}</Blurb>
        {tagList.length ? (
          <TagRow $pinBottom>
            {tagList.map((tag) => (
              <SoftTag key={tag} $neutral>
                {tag}
              </SoftTag>
            ))}
          </TagRow>
        ) : null}
      </Body>
    );
  } else {
    /* accent-bar — solid color only */
    inner = (
      <>
        <Bar $accent={accent} $tall />
        <Body $gap={14} $pad="18px 20px 20px">
          <IdentityRow
            profile={profile}
            logoSrc={logoSrc}
            brandTheme={brandTheme}
            favicon={favicon}
          />
          <Blurb>{blurb}</Blurb>
        </Body>
      </>
    );
  }

  return (
    <BrandPreview $retail={retail} $animate={animate}>
      {variant === "desc-plain" ? (
        <Mount>
          <Shell $plain $radius={16} $minHeight={240}>
            {inner}
          </Shell>
        </Mount>
      ) : variant === "wash-tags" ? (
        <Shell $radius={24}>{inner}</Shell>
      ) : (
        <Shell>{inner}</Shell>
      )}
    </BrandPreview>
  );
}

export default BrandSidePreview;
