import { useState } from 'react';
import styled from 'styled-components';
import { GUIDANCE_MOTION } from './guidanceMotion';

const Shell = styled.aside`
  position: fixed;
  right: 16px;
  bottom: 16px;
  z-index: 1500;
  width: min(380px, calc(100vw - 32px));
  max-height: min(78vh, 640px);
  display: flex;
  flex-direction: column;
  border-radius: 12px;
  background: rgba(20, 22, 21, 0.94);
  color: #f4f6f7;
  box-shadow: 0 12px 32px rgba(10, 13, 14, 0.28);
  border: 1px solid rgba(255, 255, 255, 0.08);
  font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  overflow: hidden;
`;

const Header = styled.button`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  width: 100%;
  margin: 0;
  padding: 12px 14px;
  border: 0;
  background: transparent;
  color: inherit;
  cursor: pointer;
  text-align: left;

  &:focus-visible {
    outline: 2px solid #5b8def;
    outline-offset: -2px;
  }
`;

const HeaderCopy = styled.span`
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
`;

const Eyebrow = styled.span`
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #9aa3a7;
`;

const Title = styled.span`
  font-size: 13px;
  font-weight: 650;
  line-height: 1.3;
`;

const Chevron = styled.span`
  flex-shrink: 0;
  font-size: 12px;
  color: #c2c8cc;
`;

const Body = styled.div`
  padding: 0 14px 14px;
  overflow: auto;
  font-size: 12px;
  line-height: 1.45;
  color: #d8dcde;
`;

const Section = styled.section`
  margin-top: 12px;

  &:first-child {
    margin-top: 0;
  }
`;

const SectionTitle = styled.h3`
  margin: 0 0 6px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: #9aa3a7;
`;

const List = styled.ul`
  margin: 0;
  padding: 0 0 0 16px;
`;

const Item = styled.li`
  margin: 0 0 4px;
`;

const Code = styled.code`
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 11px;
  color: #f0f4f5;
  background: rgba(255, 255, 255, 0.06);
  border-radius: 4px;
  padding: 1px 5px;
`;

const Pre = styled.pre`
  margin: 0;
  padding: 10px;
  border-radius: 8px;
  background: rgba(0, 0, 0, 0.35);
  color: #e8ecee;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 10.5px;
  line-height: 1.45;
  white-space: pre-wrap;
  word-break: break-word;
`;

const m = GUIDANCE_MOTION;
const tipAtMs = m.sequence.pulseDelayMs + m.sequence.tipAfterPulseMs;

/**
 * On-screen engineering handoff for tip + pulse — keep visible on A1 while sharing.
 */
export function GuidanceImplPanel({ defaultOpen = true }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <Shell aria-label="Developer implementation guidance for tip and pulse">
      <Header type="button" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
        <HeaderCopy>
          <Eyebrow>For engineers</Eyebrow>
          <Title>Tip + pulse · production spec</Title>
        </HeaderCopy>
        <Chevron aria-hidden="true">{open ? '▾' : '▸'}</Chevron>
      </Header>

      {open ? (
        <Body>
          <Section>
            <SectionTitle>Component</SectionTitle>
            <List>
              <Item>
                Use Flora <Code>{m.tooltip.component}</Code> from{' '}
                <Code>{m.tooltip.importFrom}</Code> — not hover <Code>Tooltip</Code>
              </Item>
              <Item>Figma: {m.tooltip.figmaNode}</Item>
              <Item>
                Anchor to primary CTA (<Code>Test your AI agent</Code>) with{' '}
                <Code>referenceElement</Code>
              </Item>
              <Item>
                Placement <Code>{m.tooltip.placement}</Code> · left-align tip with CTA (no
                horizontal margin offset)
              </Item>
              <Item>
                <Code>focusOnMount={'{false}'}</Code> · transparent backdrop so CTA stays
                clickable
              </Item>
            </List>
          </Section>

          <Section>
            <SectionTitle>Sequence</SectionTitle>
            <List>
              <Item>
                t = <Code>0</Code> — Ask AI card open / Launchpad ready
              </Item>
              <Item>
                t = <Code>{m.sequence.pulseDelayMs}ms</Code> — start CTA dual-ring pulse
              </Item>
              <Item>
                t = <Code>{tipAtMs}ms</Code> — show TooltipDialog (
                <Code>+{m.sequence.tipAfterPulseMs}ms</Code> after pulse)
              </Item>
              <Item>
                Tip settle <Code>{m.tipEnter.settleMs}ms</Code>, then enter{' '}
                <Code>{m.tipEnter.durationMs}ms</Code>
              </Item>
              <Item>
                Auto-dismiss tip + pulse together after{' '}
                <Code>{m.sequence.autoDismissMs}ms</Code> from tip show (if still open)
              </Item>
            </List>
          </Section>

          <Section>
            <SectionTitle>Snippet</SectionTitle>
            <Pre>{`import { TooltipDialog } from "${m.tooltip.importFrom}";

<TooltipDialog
  referenceElement={ctaRef.current}
  placement="${m.tooltip.placement}"
  hasArrow
  focusOnMount={false}
  restoreFocus={false}
  onClose={dismiss}
>
  <TooltipDialog.Title>${m.tooltip.title}</TooltipDialog.Title>
  <TooltipDialog.Body>${m.tooltip.body}</TooltipDialog.Body>
  <TooltipDialog.Close aria-label="Dismiss guidance" />
</TooltipDialog>`}</Pre>
            <List>
              <Item>
                Visual: bg <Code>{m.tooltip.bg}</Code>, fg <Code>{m.tooltip.fg}</Code>, radius{' '}
                <Code>{m.tooltip.radiusPx}px</Code>, pad <Code>{m.tooltip.paddingPx}px</Code>,
                width <Code>{m.tooltip.widthPx}px</Code>
              </Item>
              <Item>
                Shadow: <Code>{m.tooltip.shadow}</Code>
              </Item>
            </List>
          </Section>

          <Section>
            <SectionTitle>CTA pulse</SectionTitle>
            <List>
              <Item>
                {m.pulse.figmaNode} · cycle <Code>{m.pulse.cycleMs}ms</Code> ·{' '}
                <Code>{m.pulse.easing}</Code>
              </Item>
              <Item>
                Dual ring peak <Code>{m.pulse.ringPeakPx}px</Code> /{' '}
                <Code>{m.pulse.glowPeakPx}px</Code> — no button scale
              </Item>
              <Item>Keep overflow visible on open card so the top ring is not clipped</Item>
              <Item>Card itself stays still — no scale / padding jump when pulse arms</Item>
            </List>
          </Section>

          <Section>
            <SectionTitle>Open card layout</SectionTitle>
            <List>
              <Item>
                {m.openCard.figmaNode} · pad <Code>{m.openCard.padding}</Code> · gap{' '}
                <Code>{m.openCard.sectionGapPx}px</Code>
              </Item>
              <Item>
                Actions / Mark as done indent <Code>{m.openCard.actionsIndentPx}px</Code> · CTA
                gap <Code>{m.openCard.actionsGapPx}px</Code>
              </Item>
              <Item>
                Fill <Code>{m.openCard.fill}</Code> (blue/100)
              </Item>
              <Item>
                CTA labels single-line (<Code>white-space: nowrap</Code>,{' '}
                <Code>flex-shrink: 0</Code>)
              </Item>
            </List>
          </Section>

          <Section>
            <SectionTitle>Tip enter motion</SectionTitle>
            <List>
              <Item>
                After mount, wait <Code>{m.tipEnter.settleMs}ms</Code> for Floating UI placement
              </Item>
              <Item>
                Opacity {m.tipEnter.fromOpacity}→1 · translateY{' '}
                <Code>{m.tipEnter.fromTranslateYPx}px</Code>→0 ·{' '}
                <Code>{m.tipEnter.durationMs}ms</Code>
              </Item>
              <Item>Do not scale the dialog — it fights the Flora nubbin</Item>
              <Item>Animate the dialog node only, never the Floating UI wrapper</Item>
            </List>
          </Section>

          <Section>
            <SectionTitle>Dismiss</SectionTitle>
            <List>
              {m.dismiss.map((rule) => (
                <Item key={rule}>{rule}</Item>
              ))}
            </List>
          </Section>

          <Section>
            <SectionTitle>Reduced motion</SectionTitle>
            <List>
              <Item>{m.a11y.reducedMotion}</Item>
            </List>
          </Section>

          <Section>
            <SectionTitle>Source of truth</SectionTitle>
            <List>
              <Item>
                <Code>src/v13/engagement/guidanceMotion.js</Code>
              </Item>
              <Item>
                <Code>src/v10/RecommendedTaskGuidance.jsx</Code>
              </Item>
              <Item>
                Timing wired in <Code>src/v10/V7Launchpad.jsx</Code>
              </Item>
            </List>
          </Section>
        </Body>
      ) : null}
    </Shell>
  );
}
