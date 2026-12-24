// Shared motion tokens used by the bookshelf.

export const EASE_OUT = [0.16, 1, 0.3, 1] as const;

/** Cursor-follow physics for decorative mouse tracking. */
export const SPRING_MOUSE = {
  stiffness: 200,
  damping: 15,
  mass: 0.3,
} as const;
