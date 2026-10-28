import { useCallback, useEffect, useState } from 'react';
import { V12_FAILURE_SCENARIOS } from '../v12/failureScenarios';

const BASIC_STATES = [
  { id: 'welcome', label: 'Trial welcome', param: 'prototypeScreen' },
  { id: 'launchpad', label: 'Trial launchpad', param: 'prototypeScreen' },
  { id: 'post-trial', label: 'Post-onboarding', param: 'prototypeScreen' },
];

const AGENT_MODAL_STATES = [
  ...BASIC_STATES,
  { id: 'ask-agent', label: 'AI agent modal', param: 'modal' },
];

const V11_STATES = [
  ['live', 'Live flow'],
  ['01-welcome-title', 'Welcome · title'],
  ['02-welcome-subline', 'Welcome · subline'],
  ['03-welcome-form-enter', 'Welcome · form entering'],
  ['04-welcome-form', 'Welcome · website form'],
  ['05-setup-skeleton-loading-1', 'Setup · opening website'],
  ['06-setup-snapshot', 'Setup · snapshot'],
  ['07-setup-snapshot-overlay', 'Setup · company found'],
  ['08-setup-card-1-loading-2', 'Setup · knowledge'],
  ['09-setup-card-2-loading-3', 'Setup · AI agent'],
  ['10-setup-cards-3', 'Setup · first ticket'],
  ['11-review', 'Review'],
  ['12-launchpad-floater', 'Launchpad'],
  ['13-launchpad-agent', 'AI agent'],
].map(([id, label]) => ({ id, label, param: id === 'live' ? null : 'v11Frame' }));

const V12_STATES = [
  ['live', 'Live flow'],
  ['01-welcome-title', 'Welcome · title'],
  ['02-welcome-subline', 'Welcome · subline'],
  ['03-welcome-form-enter', 'Welcome · form entering'],
  ['04-welcome-form', 'Welcome · website form'],
  ['04a-manual-business', 'No website · business details'],
  ['04b-checking', 'Checking website'],
  ['04c-industry-confirm', 'Retail industry confirm'],
  ['05-setup-skeleton-loading-1', 'Setup · opening website'],
  ['06-setup-snapshot', 'Setup · side · identity + blurb'],
  ['07-setup-snapshot-overlay', 'Setup · company found'],
  ['08-setup-card-1-loading-2', 'Setup · knowledge'],
  ['09-setup-card-2-loading-3', 'Setup · AI agent'],
  ['09b-retail-skills-loading', 'Retail · installing skills'],
  ['09c-retail-skills-ready', 'Retail · skills installed'],
  ['10-setup-cards-3', 'Setup · first ticket'],
  ['10b-retail-ticket', 'Retail · first ticket'],
  ['11-review', 'Review'],
  ['12-launchpad-floater', 'Launchpad'],
  ['13-launchpad-agent', 'AI agent'],
  ['13d-launchpad-agent-nowebsite', 'AI agent · no website'],
].map(([id, label]) => ({ id, label, param: id === 'live' ? null : 'v12Frame' }));

const failureStatesFor = (flow) =>
  V12_FAILURE_SCENARIOS.filter((scenario) => scenario.flows.includes(flow)).map(
    ({ id, label }) => ({ id, label, param: 'v12Fail' }),
  );

export const PROTOTYPE_ROUTES = [
  { id: 'v1', label: 'V1', path: '/', states: BASIC_STATES },
  { id: 'v2', label: 'V2', path: '/v2/', states: BASIC_STATES },
  { id: 'v3', label: 'V3', path: '/v3/', states: BASIC_STATES },
  { id: 'v4', label: 'V4', path: '/v4/', states: BASIC_STATES },
  { id: 'v5', label: 'V5', path: '/v5/', states: BASIC_STATES },
  { id: 'v6', label: 'V6', path: '/v6/', states: BASIC_STATES },
  { id: 'v6-mobile', label: 'V6 · mobile', path: '/v6-mobile/', states: BASIC_STATES },
  { id: 'v7', label: 'V7', path: '/v7/', states: BASIC_STATES },
  { id: 'v8', label: 'V8', path: '/v8/', states: AGENT_MODAL_STATES },
  { id: 'v9', label: 'V9', path: '/v9/', states: AGENT_MODAL_STATES },
  { id: 'v10', label: 'V10', path: '/v10/', states: AGENT_MODAL_STATES },
  { id: 'v11', label: 'V11 · Swift Finance', path: '/v11/', states: V11_STATES },
  { id: 'v11-retail', label: 'V11 · Forge Athletics', path: '/v11/retail/', states: V11_STATES },
  { id: 'v11-1', label: 'V11.1 · modal', path: '/v11.1/', states: V11_STATES },
  { id: 'v12', label: 'V12 · Swift Finance', path: '/v12/', states: V12_STATES },
  { id: 'v12-retail', label: 'V12 · Forge Athletics', path: '/v12/retail/', states: V12_STATES },
  {
    id: 'v12-failure',
    label: 'V12 · Failure states',
    path: '/v12/failure/',
    states: failureStatesFor('default'),
  },
  {
    id: 'v12-retail-failure',
    label: 'V12 · Retail failure states',
    path: '/v12/retail/failure/',
    states: failureStatesFor('retail'),
  },
  { id: 'v12-newlayout', label: 'V12 · New layout', path: '/v12/newlayout/', states: V12_STATES },
  {
    id: 'v12-side-preview',
    label: 'V12 · Side panel options',
    path: '/v12/side-preview/',
  },
  {
    id: 'v12-nowebsite-error',
    label: 'V12 · No website description error',
    path: '/v12/nowebsite-error/',
    states: [
      { id: 'insufficient', label: 'Too short', param: 'reason' },
      { id: 'gibberish', label: 'Gibberish', param: 'reason' },
      { id: 'inappropriate', label: 'Inappropriate', param: 'reason' },
      { id: 'moderation', label: 'After review', param: 'reason' },
    ],
  },
  { id: 'v01-tg', label: 'V01 TG', path: '/v01-tg/', states: V11_STATES },
  { id: 'v01-tg-retail', label: 'V01 TG · retail', path: '/v01-tg/retail/', states: V11_STATES },
  { id: 'retail-labs', label: 'Retail labs', path: '/retail-labs/', states: BASIC_STATES },
  { id: 'ai-summit', label: 'AI Summit labs', path: '/ai-summit-labs/' },
  { id: 'business-profile', label: 'Business profile studies', path: '/v11/business-profile/' },
];

function normalizePath(path) {
  return path.endsWith('/') ? path : `${path}/`;
}

export function getRouteContext(location = window.location) {
  const pathname = normalizePath(location.pathname);
  const routes = [...PROTOTYPE_ROUTES].sort((a, b) => b.path.length - a.path.length);
  const route = routes.find((item) => pathname.endsWith(normalizePath(item.path))) || PROTOTYPE_ROUTES[0];
  const suffix = normalizePath(route.path);
  const rawBasePath = pathname.slice(0, Math.max(0, pathname.length - suffix.length));
  const basePath = rawBasePath ? normalizePath(rawBasePath) : '/';
  return { route, basePath };
}

export function getRouteState(route, search = window.location.search) {
  if (!route.states?.length) return null;
  const params = new URLSearchParams(search);
  const state = route.states.find((item) => item.param && params.get(item.param) === item.id);
  return state || route.states[0];
}

export function buildPrototypeUrl(route, state, options = {}) {
  const { basePath = '', prototype = true, comments = false } = options;
  const normalizedBase = normalizePath(basePath || '/');
  const url = new URL(`${normalizedBase}${route.path.replace(/^\//, '')}`, window.location.origin);
  if (prototype) url.searchParams.set('prototype', '1');
  if (comments) url.searchParams.set('comments', '1');
  if (state?.param) url.searchParams.set(state.param, state.id);
  return url;
}

export function getCommentContext(location = window.location) {
  const { route } = getRouteContext(location);
  const state = getRouteState(route, location.search);
  return {
    routeKey: route.id,
    stateKey: state?.id || 'default',
  };
}

export function getPrototypeScreen(fallback) {
  if (typeof window === 'undefined') return fallback;
  const requested = new URLSearchParams(window.location.search).get('prototypeScreen');
  return BASIC_STATES.some((state) => state.id === requested) ? requested : fallback;
}

export function usePrototypeScreenState(fallback) {
  const [screen, setScreenValue] = useState(() => getPrototypeScreen(fallback));

  const setScreen = useCallback((next) => {
    setScreenValue((current) => {
      const resolved = typeof next === 'function' ? next(current) : next;
      if (new URLSearchParams(window.location.search).get('prototype') === '1') {
        const url = new URL(window.location.href);
        url.searchParams.set('prototypeScreen', resolved);
        window.history.replaceState({}, '', url);
        window.dispatchEvent(new CustomEvent('prototype:screen', { detail: resolved }));
      }
      return resolved;
    });
  }, []);

  useEffect(() => {
    const restore = () => setScreenValue(getPrototypeScreen(fallback));
    window.addEventListener('popstate', restore);
    return () => window.removeEventListener('popstate', restore);
  }, [fallback]);

  return [screen, setScreen];
}
