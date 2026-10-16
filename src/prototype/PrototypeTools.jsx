import { useCallback, useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import styled, { createGlobalStyle, css } from 'styled-components';
import { Button } from '@zendeskgarden/react-buttons';
import { ThemeProvider } from '@zendeskgarden/react-theming';
import {
  PROTOTYPE_ROUTES,
  buildPrototypeUrl,
  getCommentContext,
  getRouteContext,
  getRouteState,
} from './prototypeCatalog';
import {
  getReviewerId,
  isFeedbackConfigured,
  listSheetComments,
  sendSheetAction,
} from './sheetClient';
import {
  canManageComment,
  isCommentModeEnabled,
  isPrototypeEnabled,
  resolveCommentPosition,
} from './prototypeToolsModel';

const LAYER = 2147483000;
const LOCAL_KEY = 'trial-launchpad-prototype-comments';
const NAME_KEY = 'trial-launchpad-reviewer-name';
const POLL_MS = 15000;

const ToolReset = createGlobalStyle`
  [data-prototype-tools] {
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    -webkit-font-smoothing: antialiased;
  }
`;

const Toolbar = styled.aside`
  position: fixed;
  z-index: ${LAYER};
  left: 50%;
  bottom: 20px;
  transform: translateX(-50%);
  box-sizing: border-box;
  width: ${({ $open }) => ($open ? '320px' : 'auto')};
  padding: ${({ $open }) => ($open ? '12px' : '6px')};
  border: 1px solid #d8dcde;
  border-radius: 14px;
  background: #fff;
  box-shadow: 0 12px 32px rgba(10, 13, 14, 0.2);
  color: #2f3130;

  @media (max-width: 600px) {
    right: 12px;
    bottom: 12px;
    left: 12px;
    transform: none;
    width: ${({ $open }) => ($open ? 'auto' : 'auto')};
  }
`;

const ToolbarHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
`;

const Title = styled.strong`
  font-size: 13px;
  line-height: 20px;
`;

const IconButton = styled.button`
  display: inline-grid;
  place-items: center;
  width: 32px;
  height: 32px;
  padding: 0;
  border: 0;
  border-radius: 8px;
  background: ${({ $active }) => ($active ? '#1f2120' : '#f4f5f5')};
  color: ${({ $active }) => ($active ? '#fff' : '#2f3130')};
  font: inherit;
  font-size: 16px;
  cursor: pointer;

  &:focus-visible {
    outline: 3px solid rgba(31, 115, 183, 0.38);
    outline-offset: 2px;
  }
`;

const ToolBody = styled.div`
  display: grid;
  gap: 10px;
  margin-top: 10px;
`;

const FieldLabel = styled.label`
  display: grid;
  gap: 4px;
  font-size: 11px;
  line-height: 16px;
  font-weight: 600;
  color: #646864;
`;

const Select = styled.select`
  width: 100%;
  height: 36px;
  box-sizing: border-box;
  padding: 0 32px 0 10px;
  border: 1px solid #c2c8cc;
  border-radius: 8px;
  background: #fff;
  color: #2f3130;
  font: inherit;
  font-size: 13px;

  &:focus {
    outline: 2px solid #1f73b7;
    outline-offset: -1px;
  }
`;

const Row = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;

  > * {
    flex: 1;
  }
`;

const ToolButton = styled.button`
  min-height: 34px;
  padding: 7px 10px;
  border: 1px solid ${({ $primary }) => ($primary ? '#1f2120' : '#c2c8cc')};
  border-radius: 8px;
  background: ${({ $primary, $active }) => ($primary || $active ? '#1f2120' : '#fff')};
  color: ${({ $primary, $active }) => ($primary || $active ? '#fff' : '#2f3130')};
  font: inherit;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;

  &:disabled {
    cursor: default;
    opacity: 0.45;
  }

  &:focus-visible {
    outline: 3px solid rgba(31, 115, 183, 0.38);
    outline-offset: 2px;
  }
`;

const Status = styled.p`
  margin: 0;
  font-size: 11px;
  line-height: 16px;
  color: ${({ $error }) => ($error ? '#b01600' : '#646864')};
`;

const CommentCursor = createGlobalStyle`
  ${({ $on }) =>
    $on &&
    css`
      body,
      body * {
        cursor: crosshair !important;
      }

      [data-prototype-tools],
      [data-prototype-tools] * {
        cursor: default !important;
      }
    `}
`;

const Pin = styled.button`
  position: fixed;
  z-index: ${LAYER - 2};
  left: ${({ $x }) => `${$x}px`};
  top: ${({ $y }) => `${$y}px`};
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  padding: 0;
  transform: translate(-50%, -50%);
  border: 2px solid #fff;
  border-radius: 50%;
  background: #6929c4;
  box-shadow: 0 4px 12px rgba(10, 13, 14, 0.24);
  color: #fff;
  font: inherit;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
`;

const Composer = styled.form`
  position: fixed;
  z-index: ${LAYER + 1};
  left: ${({ $x }) => `${$x}px`};
  top: ${({ $y }) => `${$y}px`};
  width: min(320px, calc(100vw - 32px));
  box-sizing: border-box;
  padding: 14px;
  border: 1px solid #d8dcde;
  border-radius: 12px;
  background: #fff;
  box-shadow: 0 12px 32px rgba(10, 13, 14, 0.24);
`;

const TextField = styled.input`
  width: 100%;
  height: 36px;
  box-sizing: border-box;
  margin-top: 4px;
  padding: 8px 10px;
  border: 1px solid #c2c8cc;
  border-radius: 8px;
  font: inherit;
  font-size: 13px;
`;

const TextArea = styled.textarea`
  width: 100%;
  min-height: 88px;
  box-sizing: border-box;
  margin-top: 10px;
  padding: 10px;
  border: 1px solid #c2c8cc;
  border-radius: 8px;
  color: #2f3130;
  font: inherit;
  font-size: 13px;
  line-height: 18px;
  resize: vertical;
`;

const ComposerActions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 10px;
`;

const ThreadPanel = styled.aside`
  position: fixed;
  z-index: ${LAYER};
  top: 20px;
  right: 20px;
  bottom: 86px;
  width: min(360px, calc(100vw - 40px));
  box-sizing: border-box;
  padding: 16px;
  overflow: auto;
  border: 1px solid #d8dcde;
  border-radius: 14px;
  background: #fff;
  box-shadow: 0 12px 32px rgba(10, 13, 14, 0.2);
  color: #2f3130;
`;

const ThreadHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 12px;
`;

const CommentCard = styled.article`
  padding: 12px 0;
  border-top: 1px solid #e9ebed;

  &:first-of-type {
    border-top: 0;
  }
`;

const Meta = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 8px;
  color: #646864;
  font-size: 11px;
  line-height: 16px;
`;

const CommentBody = styled.p`
  margin: 6px 0 0;
  color: #2f3130;
  font-size: 13px;
  line-height: 18px;
  white-space: pre-wrap;
`;

function selectorFor(element) {
  if (!element || element === document.body) return 'body';
  if (element.id) return `#${CSS.escape(element.id)}`;
  const aria = element.getAttribute('aria-label');
  if (aria) return `${element.tagName.toLowerCase()}[aria-label="${CSS.escape(aria)}"]`;
  const path = [];
  let node = element;
  while (node && node !== document.body && path.length < 5) {
    const tag = node.tagName.toLowerCase();
    const siblings = [...node.parentElement.children].filter((item) => item.tagName === node.tagName);
    path.unshift(`${tag}:nth-of-type(${siblings.indexOf(node) + 1})`);
    node = node.parentElement;
  }
  return path.join(' > ');
}

function localComments() {
  try {
    return JSON.parse(localStorage.getItem(LOCAL_KEY) || '[]');
  } catch {
    return [];
  }
}

function useComments(enabled, context) {
  const [comments, setComments] = useState([]);
  const [user, setUser] = useState(null);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    if (!enabled) return;
    if (!isFeedbackConfigured) {
      setComments(
        localComments().filter(
          (item) => item.route_key === context.routeKey && item.state_key === context.stateKey,
        ),
      );
      return;
    }
    try {
      const reviewerId = getReviewerId();
      setUser({ id: reviewerId });
      const rows = await listSheetComments({
        routeKey: context.routeKey,
        stateKey: context.stateKey,
      });
      setComments(rows.map((row) => ({ ...row, user_id: row.owned ? reviewerId : null })));
      setError('');
    } catch (nextError) {
      setError(nextError.message || 'Comments could not load.');
    }
  }, [context.routeKey, context.stateKey, enabled]);

  useEffect(() => {
    load();
    if (!enabled || !isFeedbackConfigured) return undefined;
    const timer = window.setInterval(load, POLL_MS);
    return () => window.clearInterval(timer);
  }, [enabled, load]);

  const create = async (comment) => {
    if (!isFeedbackConfigured) {
      const next = [...localComments(), { ...comment, id: crypto.randomUUID(), created_at: new Date().toISOString(), user_id: 'local' }];
      localStorage.setItem(LOCAL_KEY, JSON.stringify(next));
      await load();
      return;
    }
    await sendSheetAction({
      action: 'create',
      comment: { ...comment, page_url: window.location.href },
    });
    await load();
  };

  const remove = async (comment) => {
    if (!isFeedbackConfigured) {
      localStorage.setItem(LOCAL_KEY, JSON.stringify(localComments().filter((item) => item.id !== comment.id)));
      await load();
      return;
    }
    await sendSheetAction({ action: 'delete', id: comment.id });
    await load();
  };

  const update = async (comment, body) => {
    if (!isFeedbackConfigured) {
      const next = localComments().map((item) =>
        item.id === comment.id ? { ...item, body, updated_at: new Date().toISOString() } : item,
      );
      localStorage.setItem(LOCAL_KEY, JSON.stringify(next));
      await load();
      return;
    }
    await sendSheetAction({ action: 'update', id: comment.id, body });
    await load();
  };

  return { comments, create, update, remove, user, error };
}

function PrototypeToolsInner() {
  const enabled = isPrototypeEnabled(window.location.search);
  const [open, setOpen] = useState(true);
  const [commentMode, setCommentMode] = useState(
    isCommentModeEnabled(window.location.search),
  );
  const [threadsOpen, setThreadsOpen] = useState(false);
  const [draft, setDraft] = useState(null);
  const [name, setName] = useState(() => localStorage.getItem(NAME_KEY) || '');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editingBody, setEditingBody] = useState('');
  const [, setPinEpoch] = useState(0);
  const routeContext = useMemo(() => getRouteContext(), []);
  const currentRoute = routeContext.route;
  const [currentState, setCurrentState] = useState(() => getRouteState(currentRoute));
  const commentContext = getCommentContext();
  const { comments, create, update, remove, user, error } = useComments(enabled, commentContext);

  useEffect(() => {
    const update = () => setCurrentState(getRouteState(currentRoute));
    window.addEventListener('prototype:screen', update);
    window.addEventListener('popstate', update);
    return () => {
      window.removeEventListener('prototype:screen', update);
      window.removeEventListener('popstate', update);
    };
  }, [currentRoute]);

  useEffect(() => {
    if (!enabled) return undefined;
    const update = () => setPinEpoch((value) => value + 1);
    window.addEventListener('resize', update);
    window.addEventListener('scroll', update, true);
    return () => {
      window.removeEventListener('resize', update);
      window.removeEventListener('scroll', update, true);
    };
  }, [enabled]);

  useEffect(() => {
    if (!enabled || !commentMode) return undefined;
    const handleClick = (event) => {
      if (event.target.closest('[data-prototype-tools]')) return;
      event.preventDefault();
      event.stopPropagation();
      const target = event.target;
      const rect = target.getBoundingClientRect();
      setDraft({
        x: Math.min(event.clientX + 12, window.innerWidth - 336),
        y: Math.min(event.clientY + 12, window.innerHeight - 250),
        target_selector: selectorFor(target),
        target_text: String(target.innerText || target.getAttribute('aria-label') || '').trim().slice(0, 160),
        anchor_x: rect.width ? (event.clientX - rect.left) / rect.width : 0.5,
        anchor_y: rect.height ? (event.clientY - rect.top) / rect.height : 0.5,
        viewport_x: event.clientX / window.innerWidth,
        viewport_y: event.clientY / window.innerHeight,
      });
    };
    document.addEventListener('click', handleClick, true);
    return () => document.removeEventListener('click', handleClick, true);
  }, [commentMode, enabled]);

  if (!enabled) return null;

  const navigate = (route, state = null) => {
    window.location.assign(
      buildPrototypeUrl(route, state, {
        basePath: routeContext.basePath,
        prototype: true,
        comments: commentMode,
      }),
    );
  };

  const currentIndex = currentRoute.states?.findIndex((state) => state.id === currentState?.id) ?? -1;
  const previous = currentIndex > 0 ? currentRoute.states[currentIndex - 1] : null;
  const next =
    currentIndex >= 0 && currentIndex < (currentRoute.states?.length || 0) - 1
      ? currentRoute.states[currentIndex + 1]
      : null;

  const copyLink = async (review) => {
    const url = new URL(window.location.href);
    if (review) url.searchParams.set('prototype', '1');
    else {
      url.searchParams.delete('prototype');
      url.searchParams.delete('comments');
    }
    await navigator.clipboard.writeText(url.href);
    setNotice(review ? 'Review link copied' : 'Clean link copied');
    window.setTimeout(() => setNotice(''), 1800);
  };

  const saveComment = async (event) => {
    event.preventDefault();
    if (!name.trim() || !message.trim() || !draft) return;
    setBusy(true);
    try {
      localStorage.setItem(NAME_KEY, name.trim());
      await create({
        route_key: commentContext.routeKey,
        state_key: commentContext.stateKey,
        author_name: name.trim(),
        body: message.trim(),
        ...draft,
      });
      setMessage('');
      setDraft(null);
      setThreadsOpen(true);
    } catch (nextError) {
      setNotice(nextError.message || 'Comment could not be saved.');
    } finally {
      setBusy(false);
    }
  };

  return createPortal(
    <ThemeProvider>
      <ToolReset />
      <CommentCursor $on={commentMode} />
      <div data-prototype-tools>
        {(commentMode || threadsOpen ? comments : []).map((comment, index) => {
          const position = resolveCommentPosition(comment, {
            querySelector: (selector) => document.querySelector(selector),
            viewportWidth: window.innerWidth,
            viewportHeight: window.innerHeight,
          });
          return (
            <Pin
              key={comment.id}
              $x={position.x}
              $y={position.y}
              onClick={() => setThreadsOpen(true)}
              aria-label={`Open comment ${index + 1}`}
            >
              {index + 1}
            </Pin>
          );
        })}

        {draft ? (
          <Composer $x={draft.x} $y={draft.y} onSubmit={saveComment}>
            <Title>Add comment</Title>
            <TextField
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Your name"
              aria-label="Your name"
              autoFocus={!name}
            />
            <TextArea
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Write a comment"
              aria-label="Comment"
              autoFocus={Boolean(name)}
            />
            <ComposerActions>
              <Button size="small" isBasic onClick={() => setDraft(null)} type="button">
                Cancel
              </Button>
              <Button
                type="submit"
                size="small"
                isPrimary
                disabled={busy || !name.trim() || !message.trim()}
              >
                Add comment
              </Button>
            </ComposerActions>
          </Composer>
        ) : null}

        {threadsOpen ? (
          <ThreadPanel aria-label="Prototype comments">
            <ThreadHeader>
              <div>
                <Title>Comments</Title>
                <Status>{currentRoute.label}{currentState ? ` · ${currentState.label}` : ''}</Status>
              </div>
              <IconButton onClick={() => setThreadsOpen(false)} aria-label="Hide comments">
                ×
              </IconButton>
            </ThreadHeader>
            {!isFeedbackConfigured ? (
              <Status $error>
                Shared storage isn't configured. Comments on this device are saved locally.
              </Status>
            ) : null}
            {error ? <Status $error>{error}</Status> : null}
            {!comments.length ? <Status>No comments on this screen.</Status> : null}
            {comments.map((comment, index) => (
              <CommentCard key={comment.id}>
                <Meta>
                  <span>{index + 1}. {comment.author_name}</span>
                  <time>{new Date(comment.created_at).toLocaleString()}</time>
                </Meta>
                {comment.target_text ? <Status>{comment.target_text}</Status> : null}
                {editingId === comment.id ? (
                  <>
                    <TextArea
                      value={editingBody}
                      onChange={(event) => setEditingBody(event.target.value)}
                      aria-label="Edit comment"
                    />
                    <ComposerActions>
                      <Button size="small" isBasic onClick={() => setEditingId(null)}>
                        Cancel
                      </Button>
                      <Button
                        size="small"
                        isPrimary
                        onClick={async () => {
                          try {
                            await update(comment, editingBody.trim());
                            setEditingId(null);
                          } catch (nextError) {
                            setNotice(nextError.message || 'Comment could not be saved.');
                          }
                        }}
                        disabled={!editingBody.trim()}
                      >
                        Save comment
                      </Button>
                    </ComposerActions>
                  </>
                ) : (
                  <CommentBody>{comment.body}</CommentBody>
                )}
                {canManageComment(comment, user?.id, isFeedbackConfigured) ? (
                  <Row>
                    <Button
                      size="small"
                      isLink
                      onClick={() => {
                        setEditingId(comment.id);
                        setEditingBody(comment.body);
                      }}
                    >
                      Edit
                    </Button>
                    <Button
                      size="small"
                      isLink
                      onClick={() =>
                        remove(comment).catch((nextError) =>
                          setNotice(nextError.message || 'Comment could not be deleted.'),
                        )
                      }
                    >
                      Delete
                    </Button>
                  </Row>
                ) : null}
              </CommentCard>
            ))}
          </ThreadPanel>
        ) : null}

        <Toolbar $open={open} aria-label="Prototype controls">
          <ToolbarHeader>
            {open ? <Title>Prototype controls</Title> : null}
            <IconButton
              type="button"
              $active={open}
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-label={open ? 'Collapse prototype controls' : 'Expand prototype controls'}
            >
              {open ? '−' : 'P'}
            </IconButton>
          </ToolbarHeader>
          {open ? (
            <ToolBody>
              <FieldLabel>
                Version
                <Select
                  value={currentRoute.id}
                  onChange={(event) =>
                    navigate(PROTOTYPE_ROUTES.find((route) => route.id === event.target.value))
                  }
                >
                  {PROTOTYPE_ROUTES.map((route) => (
                    <option key={route.id} value={route.id}>{route.label}</option>
                  ))}
                </Select>
              </FieldLabel>

              {currentRoute.states?.length ? (
                <FieldLabel>
                  Screen
                  <Select
                    value={currentState?.id}
                    onChange={(event) =>
                      navigate(
                        currentRoute,
                        currentRoute.states.find((state) => state.id === event.target.value),
                      )
                    }
                  >
                    {currentRoute.states.map((state) => (
                      <option key={state.id} value={state.id}>{state.label}</option>
                    ))}
                  </Select>
                </FieldLabel>
              ) : null}

              <Row>
                <ToolButton disabled={!previous} onClick={() => navigate(currentRoute, previous)}>
                  Back
                </ToolButton>
                <ToolButton onClick={() => window.location.reload()}>Replay</ToolButton>
                <ToolButton disabled={!next} onClick={() => navigate(currentRoute, next)}>
                  Next
                </ToolButton>
              </Row>
              <Row>
                <ToolButton
                  $active={commentMode}
                  onClick={() => {
                    if (commentMode) setDraft(null);
                    setCommentMode((value) => !value);
                  }}
                >
                  {commentMode ? 'Stop commenting' : 'Add comment'}
                </ToolButton>
                <ToolButton onClick={() => setThreadsOpen((value) => !value)}>
                  Comments ({comments.length})
                </ToolButton>
              </Row>
              <Row>
                <ToolButton onClick={() => copyLink(false)}>Copy clean link</ToolButton>
                <ToolButton $primary onClick={() => copyLink(true)}>Copy review link</ToolButton>
              </Row>
              {notice ? <Status>{notice}</Status> : null}
            </ToolBody>
          ) : null}
        </Toolbar>
      </div>
    </ThemeProvider>,
    document.body,
  );
}

export function PrototypeTools() {
  if (typeof window === 'undefined') return null;
  return <PrototypeToolsInner />;
}

export default PrototypeTools;
