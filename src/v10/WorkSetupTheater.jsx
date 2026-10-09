import { useEffect, useMemo, useState } from 'react';
import styled, { css, keyframes } from 'styled-components';
import { PALETTE } from '@zendeskgarden/react-theming';
import BookOpenIcon from '@zendeskgarden/svg-icons/src/16/book-open-stroke.svg?react';
import EmailIcon from '@zendeskgarden/svg-icons/src/16/email-stroke.svg?react';
import BotSparkleIcon from '@zendeskgarden/svg-icons/src/16/bot-sparkle-stroke.svg?react';
import CheckCircleIcon from '@zendeskgarden/svg-icons/src/16/check-circle-fill.svg?react';
import FileDocumentIcon from '@zendeskgarden/svg-icons/src/16/file-document-stroke.svg?react';
import SparkleIcon from '@zendeskgarden/svg-icons/src/16/sparkle-stroke.svg?react';
import { buildDomainProfile } from './domainProfile';

const palette = PALETTE;

const flora = {
  titleFg: '#2f3941',
  bodyFg: '#68737d',
  border: '#d8dcde',
  subtleBorder: '#eae9e8',
  canvas: '#dfe8f4',
  canvasDone: '#e8f0d8',
  headerBg: '#2f3130',
  success: '#037f52',
  successBg: '#eef8f1',
  chipBg: '#f3f6fb',
  link: '#1f73b7',
  accent: '#8d59b1',
  ticketBg: '#f8f9f9',
  agentDark: '#16140c',
};

const EASE = 'cubic-bezier(0.16, 1, 0.3, 1)';
const SPRING = 'cubic-bezier(0.34, 1.4, 0.64, 1)';

const Stage = styled.aside`
  position: relative;
  flex: 1;
  min-height: 0;
  width: 100%;
  box-sizing: border-box;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  background:
    radial-gradient(120% 80% at 50% 0%, rgba(255, 255, 255, 0.55) 0%, transparent 55%),
    ${({ $done }) => ($done ? flora.canvasDone : flora.canvas)};
  transition: background-color 420ms ${EASE};
`;

const Viewport = styled.div`
  position: relative;
  flex: 1;
  min-height: 0;
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  align-items: stretch;

  @media (max-width: 720px) {
    padding: 12px;
  }
`;

const beatIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(14px) scale(0.985);
    filter: blur(3px);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
    filter: blur(0);
  }
`;

const typePulse = keyframes`
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
`;

const shimmer = keyframes`
  0% { background-position: 100% 0; }
  100% { background-position: -100% 0; }
`;

const rowIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const checkPop = keyframes`
  0% { transform: scale(0.4); opacity: 0; }
  70% { transform: scale(1.18); opacity: 1; }
  100% { transform: scale(1); opacity: 1; }
`;

const BeatCard = styled.div`
  min-height: 0;
  height: 100%;
  display: flex;
  flex-direction: column;
  background: ${palette.white};
  border: 1px solid ${flora.border};
  border-radius: 16px;
  box-shadow: 0 18px 32px rgba(12, 12, 13, 0.14);
  overflow: hidden;
  animation: ${beatIn} 0.5s ${EASE} both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const BeatHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  min-height: 44px;
  padding: 0 14px;
  background: ${flora.headerBg};
  color: ${palette.white};
`;

const BeatHeaderLeft = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 15px;
  font-weight: 600;
  letter-spacing: -0.08px;

  svg {
    width: 18px;
    height: 18px;
  }
`;

const LivePill = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 24px;
  padding: 0 10px;
  border-radius: 99px;
  background: rgba(255, 255, 255, 0.12);
  color: rgba(255, 255, 255, 0.92);
  font-size: 11px;
  font-weight: 600;
`;

const LiveDot = styled.span`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #5dce8f;
  box-shadow: 0 0 0 3px rgba(93, 206, 143, 0.25);
`;

const BeatBody = styled.div`
  flex: 1;
  min-height: 0;
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  overflow: hidden;
`;

const DocTitle = styled.h3`
  margin: 0;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  color: ${flora.titleFg};
  letter-spacing: -0.2px;
`;

const SourceRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

const SourceChip = styled.span`
  display: inline-flex;
  align-items: center;
  height: 26px;
  padding: 0 10px;
  border-radius: 99px;
  background: ${flora.chipBg};
  color: ${flora.link};
  font-size: 12px;
  font-weight: 600;
  opacity: ${({ $on }) => ($on ? 1 : 0)};
  transform: translateY(${({ $on }) => ($on ? 0 : 4)}px);
  transition: opacity 320ms ${EASE}, transform 320ms ${EASE};
`;

const Paragraph = styled.p`
  margin: 0;
  font-size: 14px;
  line-height: 22px;
  color: ${flora.bodyFg};
  max-width: 52ch;
`;

const Caret = styled.span`
  display: inline-block;
  width: 1.5px;
  height: 14px;
  margin-left: 2px;
  vertical-align: -2px;
  background: ${flora.link};
  animation: ${typePulse} 0.9s step-end infinite;
`;

const SkeletonLine = styled.div`
  height: 12px;
  border-radius: 4px;
  width: ${({ $w }) => $w || '100%'};
  background: linear-gradient(90deg, #eef0f2 25%, #f7f8f9 50%, #eef0f2 75%);
  background-size: 200% 100%;
  animation: ${shimmer} 1.2s linear infinite;
`;

const ArticleRow = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 10px;
  border: 1px solid ${flora.subtleBorder};
  border-radius: 10px;
  background: ${palette.white};
  animation: ${rowIn} 0.4s ${EASE} both;
  animation-delay: ${({ $delay = 0 }) => $delay}ms;
`;

const ArticleIcon = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border-radius: 8px;
  background: ${({ $done }) => ($done ? flora.successBg : flora.chipBg)};
  color: ${({ $done }) => ($done ? flora.success : flora.titleFg)};
  flex-shrink: 0;

  svg {
    width: 16px;
    height: 16px;
    ${({ $done }) =>
      $done &&
      css`
        animation: ${checkPop} 0.42s ${SPRING} both;
      `}
  }
`;

const ArticleMeta = styled.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

const ArticleTitle = styled.span`
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  color: ${flora.titleFg};
`;

const ArticleSub = styled.span`
  font-size: 12px;
  line-height: 16px;
  color: ${flora.bodyFg};
`;

const TicketShell = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex: 1;
`;

const TicketMeta = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 12px;
  border-radius: 10px;
  background: ${flora.ticketBg};
  border: 1px solid ${flora.subtleBorder};
`;

const TicketSubject = styled.span`
  font-size: 15px;
  font-weight: 600;
  color: ${flora.titleFg};
`;

const TicketFrom = styled.span`
  font-size: 12px;
  color: ${flora.bodyFg};
`;

const Composer = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px;
  border: 1px solid ${flora.border};
  border-radius: 10px;
  background: ${palette.white};
`;

const ComposerLabel = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  font-weight: 600;
  color: ${flora.accent};

  svg {
    width: 14px;
    height: 14px;
  }
`;

const AgentTop = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
`;

const AgentAvatar = styled.div`
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background: ${flora.agentDark};
  color: ${palette.white};
  display: inline-flex;
  align-items: center;
  justify-content: center;

  svg {
    width: 22px;
    height: 22px;
  }
`;

const AgentName = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

const IntentList = styled.ul`
  list-style: none;
  margin: 10px 0 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const IntentItem = styled.li`
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 14px;
  line-height: 20px;
  color: ${({ $on }) => ($on ? flora.titleFg : flora.bodyFg)};
  opacity: ${({ $visible }) => ($visible ? 1 : 0.35)};
  transition: opacity 280ms ${EASE}, color 280ms ${EASE};
`;

const IntentDot = styled.span`
  width: 16px;
  height: 16px;
  border-radius: 50%;
  border: 1.5px solid ${({ $on }) => ($on ? flora.success : flora.border)};
  background: ${({ $on }) => ($on ? flora.successBg : 'transparent')};
  color: ${flora.success};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  svg {
    width: 11px;
    height: 11px;
    animation: ${({ $on }) => ($on ? checkPop : 'none')} 0.4s ${SPRING} both;
  }
`;

function useTypedText(text, active, durationMs) {
  const [value, setValue] = useState('');

  useEffect(() => {
    if (!active) {
      setValue('');
      return undefined;
    }

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setValue(text);
      return undefined;
    }

    setValue('');
    const start = performance.now();
    let frame;

    const tick = (now) => {
      const t = Math.min(1, (now - start) / durationMs);
      const count = Math.floor(t * text.length);
      setValue(text.slice(0, count));
      if (t < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, text, durationMs]);

  return value;
}

function OverviewBeat({ profile, active, durationMs }) {
  const [sourcesOn, setSourcesOn] = useState(false);
  const typed = useTypedText(profile.overviewBody, active, Math.max(1200, durationMs * 0.7));

  useEffect(() => {
    if (!active) {
      setSourcesOn(false);
      return undefined;
    }
    const t = setTimeout(() => setSourcesOn(true), 280);
    return () => clearTimeout(t);
  }, [active]);

  return (
    <BeatCard>
      <BeatHeader>
        <BeatHeaderLeft>
          <FileDocumentIcon aria-hidden="true" />
          Overview article
        </BeatHeaderLeft>
        <LivePill>
          <LiveDot aria-hidden="true" />
          Writing now
        </LivePill>
      </BeatHeader>
      <BeatBody>
        <DocTitle>{profile.overviewTitle}</DocTitle>
        <SourceRow>
          {profile.sources.map((source) => (
            <SourceChip key={source} $on={sourcesOn}>
              {source}
            </SourceChip>
          ))}
        </SourceRow>
        {typed ? (
          <Paragraph>
            {typed}
            {typed.length < profile.overviewBody.length ? <Caret aria-hidden="true" /> : null}
          </Paragraph>
        ) : (
          <>
            <SkeletonLine $w="100%" />
            <SkeletonLine $w="92%" />
            <SkeletonLine $w="78%" />
            <SkeletonLine $w="64%" />
          </>
        )}
      </BeatBody>
    </BeatCard>
  );
}

function ArticlesBeat({ profile, active, durationMs }) {
  const [count, setCount] = useState(0);
  const articles = profile.articles;

  useEffect(() => {
    if (!active) {
      setCount(0);
      return undefined;
    }
    const timers = articles.map((_, i) =>
      setTimeout(() => setCount(i + 1), Math.round(((i + 1) / articles.length) * durationMs * 0.85)),
    );
    return () => timers.forEach(clearTimeout);
  }, [active, durationMs, articles]);

  return (
    <BeatCard>
      <BeatHeader>
        <BeatHeaderLeft>
          <BookOpenIcon aria-hidden="true" />
          Knowledge
        </BeatHeaderLeft>
        <LivePill>
          <LiveDot aria-hidden="true" />
          Publishing
        </LivePill>
      </BeatHeader>
      <BeatBody>
        {articles.slice(0, count).map((article) => (
          <ArticleRow key={article.title} $delay={40}>
            <ArticleIcon $done>
              <CheckCircleIcon aria-hidden="true" />
            </ArticleIcon>
            <ArticleMeta>
              <ArticleTitle>{article.title}</ArticleTitle>
              <ArticleSub>{article.sub}</ArticleSub>
            </ArticleMeta>
          </ArticleRow>
        ))}
        {count < articles.length ? (
          <ArticleRow $delay={0} style={{ opacity: 0.55 }}>
            <ArticleIcon>
              <BookOpenIcon aria-hidden="true" />
            </ArticleIcon>
            <ArticleMeta>
              <SkeletonLine $w="70%" />
              <SkeletonLine $w="48%" />
            </ArticleMeta>
          </ArticleRow>
        ) : null}
      </BeatBody>
    </BeatCard>
  );
}

function TicketBeat({ profile, active, durationMs }) {
  const typed = useTypedText(profile.ticketReply, active, Math.max(1200, durationMs * 0.75));

  return (
    <BeatCard>
      <BeatHeader>
        <BeatHeaderLeft>
          <EmailIcon aria-hidden="true" />
          First ticket
        </BeatHeaderLeft>
        <LivePill>
          <LiveDot aria-hidden="true" />
          Customizing
        </LivePill>
      </BeatHeader>
      <BeatBody>
        <TicketShell>
          <TicketMeta>
            <TicketSubject>{profile.ticketSubject}</TicketSubject>
            <TicketFrom>{profile.ticketFrom}</TicketFrom>
          </TicketMeta>
          <Composer>
            <ComposerLabel>
              <SparkleIcon aria-hidden="true" />
              Suggested reply
            </ComposerLabel>
            {typed ? (
              <Paragraph>
                {typed}
                {typed.length < profile.ticketReply.length ? <Caret aria-hidden="true" /> : null}
              </Paragraph>
            ) : (
              <>
                <SkeletonLine $w="100%" />
                <SkeletonLine $w="88%" />
                <SkeletonLine $w="64%" />
              </>
            )}
          </Composer>
        </TicketShell>
      </BeatBody>
    </BeatCard>
  );
}

function AgentBeat({ profile, active, durationMs }) {
  const [ready, setReady] = useState(0);
  const intents = profile.intents;

  useEffect(() => {
    if (!active) {
      setReady(0);
      return undefined;
    }
    const timers = intents.map((_, i) =>
      setTimeout(() => setReady(i + 1), Math.round(((i + 1) / intents.length) * durationMs * 0.85)),
    );
    return () => timers.forEach(clearTimeout);
  }, [active, durationMs, intents]);

  return (
    <BeatCard>
      <BeatHeader>
        <BeatHeaderLeft>
          <BotSparkleIcon aria-hidden="true" />
          AI agent
        </BeatHeaderLeft>
        <LivePill>
          <LiveDot aria-hidden="true" />
          Configuring
        </LivePill>
      </BeatHeader>
      <BeatBody>
        <AgentTop>
          <AgentAvatar aria-hidden="true">
            <BotSparkleIcon />
          </AgentAvatar>
          <AgentName>
            <ArticleTitle>{profile.agentName}</ArticleTitle>
            <ArticleSub>Friendly · ready to help</ArticleSub>
          </AgentName>
        </AgentTop>
        <IntentList>
          {intents.map((intent, i) => {
            const on = i < ready;
            return (
              <IntentItem key={intent} $on={on} $visible>
                <IntentDot $on={on} aria-hidden="true">
                  {on ? <CheckCircleIcon /> : null}
                </IntentDot>
                {intent}
              </IntentItem>
            );
          })}
        </IntentList>
      </BeatBody>
    </BeatCard>
  );
}

/** Single-step visual for embedding inside a conversation turn. */
export function SetupBeatVisual({
  beatIndex = 0,
  profile,
  active = true,
  durationMs = 3000,
}) {
  if (beatIndex === 0) {
    return <OverviewBeat profile={profile} active={active} durationMs={durationMs} />;
  }
  if (beatIndex === 1) {
    return <ArticlesBeat profile={profile} active={active} durationMs={durationMs} />;
  }
  if (beatIndex === 2) {
    return <TicketBeat profile={profile} active={active} durationMs={durationMs} />;
  }
  return <AgentBeat profile={profile} active={active} durationMs={durationMs} />;
}

export function WorkSetupTheater({
  activeIndex = -1,
  statuses = [],
  durationMs = 3000,
  websiteUrl = 'joescoffee.com',
}) {
  const profile = useMemo(() => buildDomainProfile(websiteUrl), [websiteUrl]);
  const activeStatus = activeIndex >= 0 ? statuses[activeIndex] : 'hidden';
  const done = activeStatus === 'done';

  return (
    <Stage $done={done} aria-label={`Work being created for ${profile.brand}`}>
      <Viewport>
        {activeIndex >= 0 ? (
          <SetupBeatVisual
            beatIndex={activeIndex}
            profile={profile}
            active={activeStatus === 'loading' || done}
            durationMs={durationMs}
          />
        ) : (
          <div />
        )}
      </Viewport>
    </Stage>
  );
}

export default WorkSetupTheater;
