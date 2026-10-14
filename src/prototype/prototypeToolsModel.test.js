import { describe, expect, it, vi } from 'vitest';
import {
  canManageComment,
  isCommentModeEnabled,
  isPrototypeEnabled,
  resolveCommentPosition,
} from './prototypeToolsModel';

describe('prototype control toggles', () => {
  it('keeps clean links free of controls and comments', () => {
    expect(isPrototypeEnabled('?v11Frame=11-review')).toBe(false);
    expect(isCommentModeEnabled('?comments=1')).toBe(false);
  });

  it('enables review and comment modes from URL parameters', () => {
    expect(isPrototypeEnabled('?prototype=1')).toBe(true);
    expect(isCommentModeEnabled('?prototype=1&comments=1')).toBe(true);
  });
});

describe('comment anchoring', () => {
  it('anchors a pin to the selected element when its locator resolves', () => {
    const querySelector = vi.fn(() => ({
      getBoundingClientRect: () => ({ left: 100, top: 40, width: 200, height: 80 }),
    }));
    expect(
      resolveCommentPosition(
        {
          target_selector: '#headline',
          anchor_x: 0.25,
          anchor_y: 0.5,
          viewport_x: 0.9,
          viewport_y: 0.9,
        },
        { querySelector, viewportWidth: 1000, viewportHeight: 800 },
      ),
    ).toEqual({ x: 150, y: 80 });
  });

  it('falls back to normalized viewport coordinates for stale locators', () => {
    expect(
      resolveCommentPosition(
        {
          target_selector: '#removed',
          viewport_x: 0.2,
          viewport_y: 0.75,
        },
        { querySelector: () => null, viewportWidth: 1200, viewportHeight: 800 },
      ),
    ).toEqual({ x: 240, y: 600 });
  });
});

describe('comment ownership', () => {
  const comment = { user_id: 'reviewer-a' };

  it('allows remote edits and deletes only for the row owner', () => {
    expect(canManageComment(comment, 'reviewer-a')).toBe(true);
    expect(canManageComment(comment, 'reviewer-b')).toBe(false);
    expect(canManageComment(comment, null)).toBe(false);
  });

  it('treats local fallback comments as owned by the current browser', () => {
    expect(canManageComment({ user_id: 'local' }, null, false)).toBe(true);
    expect(canManageComment(comment, null, false)).toBe(false);
  });
});
