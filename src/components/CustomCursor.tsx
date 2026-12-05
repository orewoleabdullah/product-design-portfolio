import React, { useEffect, useRef } from 'react';

const INTERACTIVE_SELECTOR = [
  'a',
  'button',
  '[role="button"]',
  'input',
  'textarea',
  'select',
  '[data-cursor-hover]',
  '[data-testid^="orbit-badge-"]',
  '.footer-wordmark-letter',
  'canvas[data-testid="physics-canvas"]',
].join(',');

const MAX_RING_OFFSET = 10;

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)');
    if (!finePointer.matches) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const root = document.documentElement;
    root.classList.add('has-custom-cursor');

    let pointerX = -40;
    let pointerY = -40;
    let ringX = pointerX;
    let ringY = pointerY;
    let hasPointer = false;
    let frameId = 0;
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const animate = () => {
      dot.style.transform = `translate3d(${pointerX}px, ${pointerY}px, 0)`;
      const follow = reducedMotion ? 1 : 0.32;
      ringX += (pointerX - ringX) * follow;
      ringY += (pointerY - ringY) * follow;

      const offsetX = pointerX - ringX;
      const offsetY = pointerY - ringY;
      const offset = Math.hypot(offsetX, offsetY);
      if (offset > MAX_RING_OFFSET) {
        ringX = pointerX - (offsetX / offset) * MAX_RING_OFFSET;
        ringY = pointerY - (offsetY / offset) * MAX_RING_OFFSET;
      }

      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;

      if (Math.hypot(pointerX - ringX, pointerY - ringY) > 0.15) {
        frameId = requestAnimationFrame(animate);
      } else {
        ringX = pointerX;
        ringY = pointerY;
        frameId = 0;
      }
    };

    const scheduleFrame = () => {
      if (!frameId) frameId = requestAnimationFrame(animate);
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (!hasPointer) {
        ringX = pointerX;
        ringY = pointerY;
        hasPointer = true;
      }

      dot.classList.add('is-visible');
      ring.classList.add('is-visible');
      const target = event.target;
      const isInteractive =
        target instanceof Element &&
        target.closest(INTERACTIVE_SELECTOR) !== null;
      ring.classList.toggle('is-hovering', isInteractive);
      dot.classList.toggle('is-hovering', isInteractive);
      scheduleFrame();
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (event.pointerType === 'mouse') ring.classList.add('is-pressed');
    };

    const handlePointerUp = () => {
      ring.classList.remove('is-pressed');
    };

    const hideCursor = () => {
      dot.classList.remove('is-visible', 'is-hovering');
      ring.classList.remove('is-visible', 'is-hovering', 'is-pressed');
    };

    const handlePointerOut = (event: PointerEvent) => {
      if (event.relatedTarget === null) hideCursor();
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointerout', handlePointerOut);
    window.addEventListener('blur', hideCursor);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointerout', handlePointerOut);
      window.removeEventListener('blur', hideCursor);
      if (frameId) cancelAnimationFrame(frameId);
      root.classList.remove('has-custom-cursor');
    };
  }, []);

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className="custom-cursor-ring"
      >
        <div className="custom-cursor-ring-visual" />
      </div>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="custom-cursor-dot"
      >
        <div className="custom-cursor-dot-visual" />
      </div>
    </>
  );
}
