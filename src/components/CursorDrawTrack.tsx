import React, { useEffect, useRef } from 'react';

interface DrawPoint {
  x: number;
  y: number;
  time: number;
  stroke: number;
}

const TRAIL_LIFETIME = 1000;

export function CursorDrawTrack() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!section || !canvas || !context) return;

    let width = 0;
    let height = 0;
    let pixelRatio = 1;
    let frameId = 0;
    let stroke = 0;
    let activeStroke = false;
    const points: DrawPoint[] = [];

    const resizeCanvas = () => {
      const bounds = section.getBoundingClientRect();
      pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      width = bounds.width;
      height = bounds.height;
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    };

    const renderTrail = (now: number) => {
      context.clearRect(0, 0, width, height);
      while (points.length && now - points[0].time > TRAIL_LIFETIME) {
        points.shift();
      }

      context.lineCap = 'round';
      context.lineJoin = 'round';
      context.strokeStyle = '#FF5A1F';

      for (let index = 1; index < points.length; index += 1) {
        const from = points[index - 1];
        const to = points[index];
        if (from.stroke !== to.stroke) continue;

        const age = now - to.time;
        const opacity = Math.max(0, 1 - age / TRAIL_LIFETIME);
        const midpointX = (from.x + to.x) / 2;
        const midpointY = (from.y + to.y) / 2;
        context.globalAlpha = opacity * 0.86;
        context.lineWidth = 1.5 + opacity * 1.1;
        context.beginPath();
        context.moveTo(from.x, from.y);
        context.quadraticCurveTo(from.x, from.y, midpointX, midpointY);
        context.stroke();
      }

      context.globalAlpha = 1;
      if (points.length) {
        frameId = requestAnimationFrame(renderTrail);
      } else {
        frameId = 0;
      }
    };

    const scheduleRender = () => {
      if (!frameId) frameId = requestAnimationFrame(renderTrail);
    };

    const addPointerPoint = (event: PointerEvent) => {
      if (!activeStroke) {
        stroke += 1;
        activeStroke = true;
      }
      const bounds = canvas.getBoundingClientRect();
      points.push({
        x: event.clientX - bounds.left,
        y: event.clientY - bounds.top,
        time: performance.now(),
        stroke,
      });
      if (points.length > 240) points.splice(0, points.length - 240);
      scheduleRender();
    };

    const endStroke = () => {
      activeStroke = false;
    };

    resizeCanvas();
    const resizeObserver = new ResizeObserver(resizeCanvas);
    resizeObserver.observe(section);
    canvas.addEventListener('pointermove', addPointerPoint);
    canvas.addEventListener('pointerdown', addPointerPoint);
    canvas.addEventListener('pointerleave', endStroke);
    canvas.addEventListener('pointerup', endStroke);

    return () => {
      resizeObserver.disconnect();
      canvas.removeEventListener('pointermove', addPointerPoint);
      canvas.removeEventListener('pointerdown', addPointerPoint);
      canvas.removeEventListener('pointerleave', endStroke);
      canvas.removeEventListener('pointerup', endStroke);
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Interactive cursor drawing strip"
      className="cursor-draw-track"
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="cursor-draw-canvas"
      />
      <p className="cursor-draw-prompt">DRAW A LINE WITH YOUR CURSOR</p>
    </section>
  );
}
