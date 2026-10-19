import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  PROTOTYPE_ROUTES,
  buildPrototypeUrl,
  getCommentContext,
  getPrototypeScreen,
  getRouteContext,
  getRouteState,
} from './prototypeCatalog';

beforeEach(() => {
  vi.stubGlobal('window', {
    location: {
      origin: 'https://example.com',
      pathname: '/trial-launchpad-2026/v11/retail/',
      search: '?prototype=1&v11Frame=11-review',
    },
  });
});

describe('prototype route catalog', () => {
  it('covers every Vite prototype entry', () => {
    expect(PROTOTYPE_ROUTES.map((route) => route.id)).toEqual(
      expect.arrayContaining([
        'v1',
        'v6-mobile',
        'v11',
        'v11-retail',
        'v11-1',
        'v12',
        'v12-retail',
        'v12-failure',
        'v12-retail-failure',
        'v12-newlayout',
        'v01-tg',
        'v01-tg-retail',
        'retail-labs',
        'ai-summit',
        'business-profile',
      ]),
    );
  });

  it('preserves a GitHub Pages base path', () => {
    const context = getRouteContext(window.location);
    expect(context.route.id).toBe('v11-retail');
    expect(context.basePath).toBe('/trial-launchpad-2026/');
  });

  it('restores the selected screen and comment context', () => {
    const { route } = getRouteContext(window.location);
    expect(getRouteState(route, window.location.search)?.id).toBe('11-review');
    expect(getCommentContext(window.location)).toEqual({
      routeKey: 'v11-retail',
      stateKey: '11-review',
    });
  });

  it('builds review and clean URLs predictably', () => {
    const route = PROTOTYPE_ROUTES.find((item) => item.id === 'v11');
    const state = route.states.find((item) => item.id === '04-welcome-form');
    expect(
      buildPrototypeUrl(route, state, {
        basePath: '/trial-launchpad-2026/',
        prototype: true,
        comments: true,
      }).href,
    ).toBe(
      'https://example.com/trial-launchpad-2026/v11/?prototype=1&comments=1&v11Frame=04-welcome-form',
    );
  });

  it('accepts only known legacy screen values', () => {
    expect(getPrototypeScreen('welcome')).toBe('welcome');
    window.location.search = '?prototypeScreen=post-trial';
    expect(getPrototypeScreen('welcome')).toBe('post-trial');
    window.location.search = '?prototypeScreen=unknown';
    expect(getPrototypeScreen('welcome')).toBe('welcome');
  });

  it('includes the AI agent modal in supported legacy routes', () => {
    const route = PROTOTYPE_ROUTES.find((item) => item.id === 'v10');
    const state = route.states.find((item) => item.id === 'ask-agent');
    expect(
      buildPrototypeUrl(route, state, {
        basePath: '/trial-launchpad-2026/',
        prototype: true,
      }).href,
    ).toBe(
      'https://example.com/trial-launchpad-2026/v10/?prototype=1&modal=ask-agent',
    );
  });

  it('selects the most specific V12 failure route', () => {
    window.location.pathname =
      '/trial-launchpad-2026/v12/retail/failure/';
    window.location.search =
      '?prototype=1&v12Fail=industry-uncertain';
    const context = getRouteContext(window.location);
    expect(context.route.id).toBe('v12-retail-failure');
    expect(context.basePath).toBe('/trial-launchpad-2026/');
    expect(getRouteState(context.route, window.location.search)?.id).toBe(
      'industry-uncertain',
    );
  });

  it('builds shareable V12 failure URLs', () => {
    const route = PROTOTYPE_ROUTES.find(
      (item) => item.id === 'v12-failure',
    );
    const state = route.states.find(
      (item) => item.id === 'snapshot-unavailable',
    );
    expect(
      buildPrototypeUrl(route, state, {
        basePath: '/trial-launchpad-2026/',
        prototype: true,
      }).href,
    ).toBe(
      'https://example.com/trial-launchpad-2026/v12/failure/?prototype=1&v12Fail=snapshot-unavailable',
    );
  });
});
