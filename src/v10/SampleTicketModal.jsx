import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import styled, { css, keyframes } from 'styled-components';
import {
  Anchor,
  Button,
  MD,
  Notification,
  Tag,
} from '@zendesk-ui/react-components';
import UserSoloStrokeIcon from '@zendeskgarden/svg-icons/src/16/user-solo-stroke.svg?react';
import UserSoloFillIcon from '@zendeskgarden/svg-icons/src/16/user-solo-fill.svg?react';
import ArrowRetweetStrokeIcon from '@zendeskgarden/svg-icons/src/16/arrow-retweet-stroke.svg?react';
import XIcon from '@zendeskgarden/svg-icons/src/16/x-stroke.svg?react';

const CLOSE_MS = 240;
const MORPH_MS = 620;
const DONE_CARD_WIDTH = 732;

const DEFAULT_SUBJECT = 'Unable to log in after password reset';
const DEFAULT_MESSAGE =
  "Hi, I reset my password earlier today, but I'm still not able to log in. I keep getting an error message when I try, and I've already attempted it a couple of times. Could someone please take a look? I need to get into my account as soon as possible.";
const DEFAULT_DRAFT =
  "Hi! Thanks for writing in. Sorry you're still having trouble signing in. Please try the most recent password reset link and use the new password to sign in. If the error continues, reply with the exact message you're seeing and I'll help investigate.";
const DEFAULT_TAGS = ['nike_com', 'zendesk_accelerated_setup'];
const DEFAULT_TIMESTAMP = 'Nov 04 02:41';
const DEFAULT_CHANNEL = 'Via email';
const DEFAULT_CUSTOMER = 'Customer';
const DEFAULT_AGENT = '<username>';
const DEFAULT_TO = 'Customer <example@zendesk.com>';

const overlayIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;
const overlayOut = keyframes`
  from { opacity: 1; }
  to { opacity: 0; }
`;
const dialogIn = keyframes`
  from { opacity: 0; transform: translateY(14px) scale(0.94); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`;
const dialogOut = keyframes`
  from { opacity: 1; transform: translateY(0) scale(1); }
  to { opacity: 0; transform: translateY(10px) scale(0.96); }
`;
const toastIn = keyframes`
  from { opacity: 0; transform: translateY(-8px); }
  to { opacity: 1; transform: translateY(0); }
`;

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1400;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: rgba(47, 57, 65, 0.4);
  animation: ${({ $closing }) =>
    $closing
      ? css`
          ${overlayOut} ${CLOSE_MS}ms ease both
        `
      : css`
          ${overlayIn} 0.2s ease both
        `};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const Dialog = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  width: ${({ $completed }) => ($completed ? `${DONE_CARD_WIDTH}px` : '980px')};
  max-width: calc(100vw - 48px);
  height: ${({ $completed }) => ($completed ? 'auto' : '768px')};
  max-height: calc(100vh - 48px);
  background: #fff;
  border: 1px solid #dcdcda;
  border-radius: 16px;
  box-shadow: 0 20px 28px rgba(10, 13, 14, 0.16);
  overflow: hidden;
  transition:
    width 0.44s cubic-bezier(0.16, 1, 0.3, 1),
    height 0.44s cubic-bezier(0.16, 1, 0.3, 1);
  animation: ${({ $closing }) =>
    $closing
      ? css`
          ${dialogOut} ${CLOSE_MS}ms ease both
        `
      : css`
          ${dialogIn} 0.24s cubic-bezier(0.16, 1, 0.3, 1) both
        `};

  @media (max-width: 900px) {
    height: auto;
    max-height: calc(100dvh - 32px);
    overflow-y: auto;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    transition: none;
  }
`;

const morphFadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const MorphFade = styled.div`
  width: 100%;
  padding: 20px;
  animation: ${morphFadeIn} 0.32s cubic-bezier(0.16, 1, 0.3, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const CloseButton = styled.button`
  position: absolute;
  top: 16px;
  right: 16px;
  z-index: 3;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  padding: 0;
  border: none;
  border-radius: 8px;
  background: transparent;
  color: #68737d;
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: rgba(100, 104, 100, 0.1);
  }

  svg {
    width: 18px;
    height: 18px;
  }
`;

const Body = styled.div`
  display: flex;
  flex: 1;
  min-height: 0;
  width: 100%;

  @media (max-width: 900px) {
    flex-direction: column;
  }
`;

const LeftPane = styled.section`
  box-sizing: border-box;
  flex: 0 0 409px;
  width: 409px;
  padding: 48px 40px 32px;
  border-right: 1px solid #dcdcda;
  background: #fff;

  @media (max-width: 900px) {
    flex: none;
    width: 100%;
    padding: 28px 24px 20px;
    border-right: none;
    border-bottom: 1px solid #dcdcda;
  }
`;

const LeftCopy = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  color: #2f3130;
`;

const Title = styled.h2`
  margin: 0;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.352px;
`;

const Subcopy = styled.div`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  font-weight: 400;

  p {
    margin: 0 0 20px;
  }

  p:last-child {
    margin-bottom: 0;
  }
`;

const ReviewPane = styled.div`
  box-sizing: border-box;
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  padding: 32px;
  background: #dfecee;

  @media (max-width: 900px) {
    padding: 20px;
    min-height: 520px;
  }
`;

const TicketCard = styled.article`
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
  width: 100%;
  background: #fff;
  border: 1px solid #dcdcda;
  border-radius: 8px;
  overflow: hidden;
`;

const TicketHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 20px 20px 16px;
  border-bottom: 1px solid #dcdcda;
`;

const StatusBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
  padding: 4px 8px;
  border-radius: 4px;
  background: ${({ $solved }) => ($solved ? '#eff9e6' : '#f7e5e6')};
  color: ${({ $solved }) => ($solved ? '#2f5e0b' : '#792428')};
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
`;

const StatusDot = styled.span`
  width: 6px;
  height: 6px;
  border-radius: 4px;
  background: ${({ $solved }) => ($solved ? '#4b7d04' : '#792428')};
`;

const SubjectRow = styled.div`
  display: flex;
  flex: 1;
  min-width: 0;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
`;

const Subject = styled.p`
  margin: 0;
  min-width: 0;
  color: #1e3538;
  font-size: 18px;
  line-height: 24px;
  font-weight: 600;
  letter-spacing: -0.45px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const Channel = styled.span`
  flex-shrink: 0;
  color: #64727a;
  font-size: 12px;
  line-height: 16px;
`;

const TagsRow = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  padding: 12px 20px;
  border-bottom: 1px solid #dcdcda;
  background: #fff;
`;

const TagsLabel = styled.span`
  color: #646864;
  font-size: 12px;
  line-height: 16px;
`;

const Thread = styled.div`
  position: relative;
  flex: 0 0 auto;
  max-height: 233px;
  overflow: hidden;
  padding: 20px;
`;

const MessageRow = styled.div`
  display: grid;
  grid-template-columns: 34px minmax(0, 1fr);
  gap: 8px;
  align-items: start;
`;

const Avatar = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border-radius: 16px;
  background: ${({ $tone }) => ($tone === 'agent' ? '#303a40' : '#eff9e6')};
  color: ${({ $tone }) => ($tone === 'agent' ? '#fff' : '#2f3941')};
  flex-shrink: 0;

  svg {
    width: 18px;
    height: 18px;
  }
`;

const MessageMeta = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 8px;
  font-size: 12px;
  line-height: 16px;
`;

const MetaName = styled.span`
  color: #1e3538;
  font-weight: 600;
`;

const MetaTime = styled.span`
  color: #76838a;
`;

const Bubble = styled.div`
  box-sizing: border-box;
  width: 100%;
  max-width: 740px;
  padding: 12px 16px;
  border-radius: 8px;
  background: #f7f7f7;
  color: #1e3538;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
`;

const AgentBlock = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 15px;
  margin-top: 16px;
`;

const AgentMeta = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0;
  margin-bottom: 8px;
`;

const AgentNameRow = styled.div`
  display: flex;
  align-items: center;
  gap: 9px;
  min-height: 24px;
  padding-top: 2px;
  color: #35424a;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;

  svg {
    width: 16px;
    height: 16px;
    color: #52616a;
  }
`;

const AgentDot = styled.span`
  color: #2f3941;
  font-size: 12px;
  line-height: 16px;
  font-weight: 400;
`;

const AgentTime = styled.span`
  color: #76838a;
  font-size: 12px;
  line-height: 16px;
  font-weight: 400;
`;

const AgentTo = styled.div`
  display: flex;
  gap: 8px;
  color: #52616a;
  font-size: 12px;
  line-height: 16px;

  strong {
    font-weight: 600;
  }
`;

const AgentBubble = styled(Bubble)`
  background: #f3f5f6;
  padding: 12px;
  border-radius: 7px;
  color: #35424a;
`;

const Composer = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
  border-top: 1px solid #dcdcda;
  background: #fff;
`;

const ComposerTo = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  height: 42px;
  padding: 0 16px;
  border-bottom: 1px solid #dcdcda;
  color: #1e3538;
  font-size: 12px;
  line-height: 16px;
`;

const RecipientChip = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 4px 8px;
  border-radius: 16px;
  background: #f7f7f7;
  font-weight: 600;
`;

const RecipientIcon = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  border-radius: 8px;
  background: #646864;
  color: #fff;

  svg {
    width: 11px;
    height: 11px;
  }
`;

const ComposerEditor = styled.div`
  box-sizing: border-box;
  display: flex;
  flex: 1;
  min-height: 120px;
  border: ${({ $focused }) => ($focused ? '1px solid #2f3130' : '1px solid transparent')};
`;

const ReplyTextarea = styled.textarea`
  box-sizing: border-box;
  flex: 1;
  width: 100%;
  min-height: 100%;
  margin: 0;
  padding: 12px 16px;
  border: none;
  resize: none;
  outline: none;
  background: transparent;
  color: #1e3538;
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
`;

const ComposerFooter = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 12px;
  padding: 12px;
  border-top: 1px solid #dcdcda;
`;

const ActionFooter = styled.footer`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-shrink: 0;
  padding: 20px;
  border-top: 1px solid #eae9e8;
  background: #fff;
`;

const ToastStack = styled.div`
  position: absolute;
  top: 24px;
  left: 50%;
  z-index: 5;
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: min(300px, calc(100% - 48px));
  transform: translateX(-50%);
  pointer-events: none;

  > * {
    pointer-events: auto;
    animation: ${toastIn} 0.24s ease both;
  }

  @media (prefers-reduced-motion: reduce) {
    > * {
      animation: none;
    }
  }
`;

function resolveCustomerLabel(ticket) {
  if (ticket?.customerName) return ticket.customerName;
  if (ticket?.customer) {
    return String(ticket.customer).split(/\s*[·•|]\s*/)[0].trim() || DEFAULT_CUSTOMER;
  }
  return DEFAULT_CUSTOMER;
}

function resolveTicket(ticket) {
  return {
    subject: ticket?.subject || DEFAULT_SUBJECT,
    message: ticket?.message || DEFAULT_MESSAGE,
    draft: ticket?.draft || DEFAULT_DRAFT,
    tags: ticket?.tags?.length ? ticket.tags : DEFAULT_TAGS,
    extraTagCount: ticket?.extraTagCount ?? 3,
    timestamp: ticket?.timestamp || DEFAULT_TIMESTAMP,
    channel: ticket?.channel || DEFAULT_CHANNEL,
    customer: resolveCustomerLabel(ticket),
    agentName: ticket?.agentName || DEFAULT_AGENT,
    toLine: ticket?.toLine || DEFAULT_TO,
  };
}

/**
 * Sample ticket modal — Figma 4136:24838 / 4136:24959 / 4136:25090
 * ("Reply to a sample ticket" two-column review modal).
 *
 * Completion path (optional): reply → Solved → Done morphs into a checked
 * essentials card, then `onComplete` hands off to the launchpad FLIP flight.
 */
export function SampleTicketModal({
  onClose,
  onComplete,
  ticket,
  cardRef,
  doneCard: DoneCard,
}) {
  const resolved = resolveTicket(ticket);
  const [closing, setClosing] = useState(false);
  const [draft, setDraft] = useState(resolved.draft);
  const [sent, setSent] = useState(false);
  const [sentBody, setSentBody] = useState('');
  const [composerFocused, setComposerFocused] = useState(false);
  const [toast, setToast] = useState(null); // 'error' | 'success' | null
  const [completed, setCompleted] = useState(false);
  const completeTimerRef = useRef(0);

  const requestClose = () => {
    if (completed) return;
    setClosing((prev) => {
      if (prev) return prev;
      window.setTimeout(() => onClose?.(), CLOSE_MS);
      return true;
    });
  };

  useEffect(() => () => window.clearTimeout(completeTimerRef.current), []);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') requestClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [completed]);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const handleSend = () => {
    const next = draft.trim();
    if (!next) {
      setToast('error');
      return;
    }
    setSentBody(next);
    setSent(true);
    setDraft('');
    setToast('success');
  };

  const handleMarkSolvedAndFinish = () => {
    if (!sent) {
      setToast('error');
      return;
    }

    // Morph into the checked essentials card, then hand off to App for FLIP.
    if (DoneCard && onComplete) {
      setCompleted((prev) => {
        if (prev) return prev;
        completeTimerRef.current = window.setTimeout(() => onComplete?.(), MORPH_MS);
        return true;
      });
      return;
    }

    onComplete?.();
    requestClose();
  };

  return createPortal(
    <Overlay $closing={closing} onMouseDown={completed ? undefined : requestClose}>
      <Dialog
        role="dialog"
        aria-modal="true"
        aria-labelledby="sample-ticket-title"
        $closing={closing}
        $completed={completed}
        onMouseDown={(event) => event.stopPropagation()}
      >
        {completed && DoneCard ? (
          <MorphFade ref={cardRef}>
            <DoneCard />
          </MorphFade>
        ) : (
          <>
        <CloseButton type="button" aria-label="Close" onClick={requestClose}>
          <XIcon aria-hidden="true" />
        </CloseButton>

        {toast ? (
          <ToastStack>
            <Notification type={toast === 'error' ? 'error' : 'success'}>
              <Notification.Title>
                {toast === 'error'
                  ? sent
                    ? 'Send a reply before finishing.'
                    : 'Enter a reply to continue.'
                  : 'Reply sent. Status set to Solved.'}
              </Notification.Title>
              <Notification.Close aria-label="Close" onClick={() => setToast(null)} />
            </Notification>
          </ToastStack>
        ) : null}

        <Body>
          <LeftPane>
            <LeftCopy>
              <Title id="sample-ticket-title">Reply to a sample ticket</Title>
              <Subcopy>
                <p>See how answering a customer works before real tickets come in.</p>
                <p>
                  Try writing a reply and sending it. Everything is saved in a ticket for quick
                  reference.
                </p>
              </Subcopy>
            </LeftCopy>
          </LeftPane>

          <ReviewPane>
            <TicketCard>
              <TicketHeader>
                <StatusBadge $solved={sent}>
                  <StatusDot $solved={sent} aria-hidden="true" />
                  {sent ? 'Solved' : 'Open'}
                </StatusBadge>
                <SubjectRow>
                  <Subject title={resolved.subject}>{resolved.subject}</Subject>
                  <Channel>{resolved.channel}</Channel>
                </SubjectRow>
              </TicketHeader>

              <TagsRow>
                <TagsLabel>Tags</TagsLabel>
                {resolved.tags.map((tag) => (
                  <Tag key={tag}>
                    <span>{tag}</span>
                    <Tag.Close aria-label={`Remove ${tag}`} onClick={() => {}} />
                  </Tag>
                ))}
                {resolved.extraTagCount > 0 ? (
                  <Tag>
                    <span>+{resolved.extraTagCount}</span>
                  </Tag>
                ) : null}
              </TagsRow>

              <Thread>
                {!sent ? (
                  <MessageRow>
                    <Avatar aria-hidden="true">
                      <UserSoloStrokeIcon />
                    </Avatar>
                    <div>
                      <MessageMeta>
                        <MetaName>{resolved.customer}</MetaName>
                        <MetaTime>{resolved.timestamp}</MetaTime>
                      </MessageMeta>
                      <Bubble>{resolved.message}</Bubble>
                    </div>
                  </MessageRow>
                ) : (
                  <>
                    <MessageRow
                      style={{
                        position: 'absolute',
                        left: 27,
                        right: 13,
                        top: -103,
                        opacity: 0.35,
                        pointerEvents: 'none',
                      }}
                    >
                      <Avatar aria-hidden="true">
                        <UserSoloStrokeIcon />
                      </Avatar>
                      <div>
                        <MessageMeta>
                          <MetaName>{resolved.customer}</MetaName>
                          <MetaTime>{resolved.timestamp}</MetaTime>
                        </MessageMeta>
                        <Bubble>{resolved.message}</Bubble>
                      </div>
                    </MessageRow>
                    <AgentBlock>
                      <Avatar $tone="agent" aria-hidden="true">
                        <UserSoloFillIcon />
                      </Avatar>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <AgentMeta>
                          <AgentNameRow>
                            <span>{resolved.agentName}</span>
                            <ArrowRetweetStrokeIcon aria-hidden="true" />
                            <AgentDot aria-hidden="true">•</AgentDot>
                            <AgentTime>Just now</AgentTime>
                          </AgentNameRow>
                          <AgentTo>
                            <strong>To:</strong>
                            <span>{resolved.toLine}</span>
                          </AgentTo>
                        </AgentMeta>
                        <AgentBubble>{sentBody}</AgentBubble>
                      </div>
                    </AgentBlock>
                  </>
                )}
              </Thread>

              <Composer>
                <ComposerTo>
                  <span>To</span>
                  <RecipientChip>
                    <RecipientIcon aria-hidden="true">
                      <UserSoloStrokeIcon />
                    </RecipientIcon>
                    Customer
                  </RecipientChip>
                </ComposerTo>
                <ComposerEditor $focused={composerFocused && !sent}>
                  <ReplyTextarea
                    aria-label="Reply"
                    spellCheck={false}
                    value={draft}
                    onChange={(event) => setDraft(event.target.value)}
                    onFocus={() => setComposerFocused(true)}
                    onBlur={() => setComposerFocused(false)}
                  />
                </ComposerEditor>
                <ComposerFooter>
                  {sent ? (
                    <Button isPrimary onClick={handleMarkSolvedAndFinish}>
                      Done
                    </Button>
                  ) : (
                    <Button isPrimary onClick={handleSend}>
                      Send
                    </Button>
                  )}
                </ComposerFooter>
              </Composer>
            </TicketCard>
          </ReviewPane>
        </Body>

        <ActionFooter>
          <Button isBasic onClick={requestClose}>
            Close
          </Button>
          <MD>
            <Anchor href="#" isExternal onClick={(event) => event.preventDefault()}>
              View ticket
            </Anchor>
          </MD>
        </ActionFooter>
          </>
        )}
      </Dialog>
    </Overlay>,
    document.body,
  );
}

export default SampleTicketModal;
