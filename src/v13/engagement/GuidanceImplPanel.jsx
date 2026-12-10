import { useState } from 'react';
import styled from 'styled-components';
import { GUIDANCE_MOTION } from './guidanceMotion';

const Shell = styled.aside`
  position: fixed;
  left: 16px;
  bottom: 16px;
  z-index: 1500;
  width: min(360px, calc(100vw - 32px));
  max-height: min(70vh, 560px);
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

/**
 * On-screen engineering handoff for tip + pulse — keep visible on A1 while reviewing.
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
            <SectionTitle>Sequence</SectionTitle>
            <List>
              <Item>
                t = <Code>0</Code> — Ask AI card open / Launchpad ready
              </Item>
              <Item>
                t = <Code>{m.sequence.pulseDelayMs}ms</Code> — start CTA pulse
              </Item>
              <Item>
                t = <Code>{m.sequence.pulseDelayMs + m.sequence.tipAfterPulseMs}ms</Code> — show
                Flora tip (<Code>+{m.sequence.tipAfterPulseMs}ms</Code> after pulse)
              </Item>
              <Item>
                Tip settle <Code>{m.tipEnter.settleMs}ms</Code>, then enter anim{' '}
                <Code>{m.tipEnter.durationMs}ms</Code>
              </Item>
              <Item>
                t = tip show + <Code>{m.sequence.autoDismissMs}ms</Code> — auto-dismiss tip +
                pulse together (if still open)
              </Item>
            </List>
          </Section>

          <Section>
            <SectionTitle>Flora TooltipDialog (Code Connect)</SectionTitle>
            <Pre>{`import { TooltipDialog } from "${m.tooltip.importFrom}";

<TooltipDialog
  referenceElement={ctaRef.current}
  placement="${m.tooltip.placement}"
  hasArrow
  focusOnMount={false}
  onClose={dismiss}
>
  <TooltipDialog.Title>${m.tooltip.title}</TooltipDialog.Title>
  <TooltipDialog.Body>${m.tooltip.body}</TooltipDialog.Body>
  <TooltipDialog.Close aria-label="Dismiss guidance" />
</TooltipDialog>`}</Pre>
            <List>
              <Item>
                Figma: {m.tooltip.figmaNode}
              </Item>
              <Item>
                Visual: bg <Code>{m.tooltip.bg}</Code>, radius <Code>{m.tooltip.radiusPx}px</Code>,
                pad <Code>{m.tooltip.paddingPx}px</Code>, width{' '}
                <Code>{m.tooltip.widthPx}px</Code>
              </Item>
              <Item>
                Shadow: <Code>{m.tooltip.shadow}</Code>
              </Item>
            </List>
          </Section>

          <Section>
            <SectionTitle>Tip enter motion</SectionTitle>
            <List>
              <Item>
                Wait <Code>{m.tipEnter.settleMs}ms</Code> after mount so Floating UI can place the
                tip (avoids jump)
              </Item>
              <Item>
                Then animate opacity {m.tipEnter.fromOpacity}→1 and translateY{' '}
                <Code>{m.tipEnter.fromTranslateYPx}px</Code>→0
              </Item>
              <Item>
                Duration <Code>{m.tipEnter.durationMs}ms</Code>, easing{' '}
                <Code>{m.tipEnter.easing}</Code>
              </Item>
              <Item>Do not scale the tip — it fights the Flora nubbin</Item>
              <Item>Animate the tip node only, never the Floating UI wrapper transform</Item>
            </List>
          </Section>

          <Section>
            <SectionTitle>Open card layout (Figma)</SectionTitle>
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
              <Item>Stop with tip on dismiss / engage / auto</Item>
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
            <SectionTitle>Source of truth in this repo</SectionTitle>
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
