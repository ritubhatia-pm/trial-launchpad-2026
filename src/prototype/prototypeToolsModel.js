export function isPrototypeEnabled(search = '') {
  return new URLSearchParams(search).get('prototype') === '1';
}

export function isCommentModeEnabled(search = '') {
  return isPrototypeEnabled(search) && new URLSearchParams(search).get('comments') === '1';
}

export function canManageComment(comment, userId, remote = true) {
  return remote ? Boolean(userId && comment.user_id === userId) : comment.user_id === 'local';
}

export function resolveCommentPosition(comment, options = {}) {
  const {
    querySelector = () => null,
    viewportWidth = 0,
    viewportHeight = 0,
  } = options;

  if (comment.target_selector) {
    try {
      const target = querySelector(comment.target_selector);
      if (target) {
        const rect = target.getBoundingClientRect();
        return {
          x: rect.left + rect.width * comment.anchor_x,
          y: rect.top + rect.height * comment.anchor_y,
        };
      }
    } catch {
      // Invalid or stale selectors use viewport-relative coordinates.
    }
  }

  return {
    x: viewportWidth * comment.viewport_x,
    y: viewportHeight * comment.viewport_y,
  };
}
