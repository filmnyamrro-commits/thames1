import type React from 'react';

export interface PointerStartPoint {
  x: number;
  y: number;
}

/**
 * Fires immediately on touch/pen/mouse pointerDown (ideal for non-scrolling game stages
 * and interactive projector boards where multi-touch clicks can otherwise be dropped),
 * while keeping keyboard Enter/Space activation working via deduplicated onClick.
 */
export function createInstantTapHandlers<T extends HTMLElement>(
  lastTapMap: Record<string, number>,
  key: string,
  action: (e: React.PointerEvent<T> | React.MouseEvent<T>) => void,
  options?: { stopPropagation?: boolean }
) {
  const stopProp = options?.stopPropagation ?? true;

  return {
    onPointerDown: (e: React.PointerEvent<T>) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      if (stopProp) e.stopPropagation();
      lastTapMap[key] = Date.now();
      action(e);
    },
    onClick: (e: React.MouseEvent<T>) => {
      if (stopProp) e.stopPropagation();
      const prev = lastTapMap[key] ?? 0;
      if (Date.now() - prev < 650) return;
      action(e);
    },
  };
}

/**
 * Scroll-safe pointer tap handlers with generous 32px drift tolerance so finger/pen jitter
 * on calibrated classroom touchscreen projectors registers reliably without breaking scrolling,
 * even when 2-4 players touch different panes simultaneously.
 */
export function createScrollSafeTapHandlers<T extends HTMLElement>(
  pointerStarts: Map<number, PointerStartPoint>,
  lastTapMap: Record<string, number>,
  key: string,
  action: (e: React.PointerEvent<T> | React.MouseEvent<T>) => void,
  maxDriftPx = 32
) {
  return {
    onPointerDown: (e: React.PointerEvent<T>) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      pointerStarts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    },
    onPointerUp: (e: React.PointerEvent<T>) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      const start = pointerStarts.get(e.pointerId);
      pointerStarts.delete(e.pointerId);
      if (!start) return;
      const dist = Math.hypot(e.clientX - start.x, e.clientY - start.y);
      if (dist <= maxDriftPx) {
        e.stopPropagation();
        lastTapMap[key] = Date.now();
        action(e);
      }
    },
    onPointerCancel: (e: React.PointerEvent<T>) => {
      pointerStarts.delete(e.pointerId);
    },
    onClick: (e: React.MouseEvent<T>) => {
      const prev = lastTapMap[key] ?? 0;
      if (Date.now() - prev < 650) return;
      action(e);
    },
  };
}
