import React, { useEffect, useRef, useState } from 'react';
import Matter from 'matter-js';
import { ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { PERSONAL_INFO } from '../data/portfolio';
import {
  buildPhysicsShapeDescriptors,
  type PhysicsShapeDescriptor,
  type PhysicsShapeFinish,
} from '../utils/physicsShapes';
import {
  EXPO_EASE,
  MagneticWrapper,
  ScrubbedDivider,
  SectionHeadingReveal,
  VIEWPORT_ONCE,
} from './MotionPrimitives';

interface PhysicsPlaygroundSectionProps {
  onSayHi: () => void;
}

interface RenderBodyMeta {
  descriptor: PhysicsShapeDescriptor;
}

interface PaletteStyle {
  hi: string;
  mid: string;
  deep: string;
  dark: string;
  rim: string;
  edgeHighlight: string;
}

const FINISH_STYLES: Record<PhysicsShapeFinish, PaletteStyle> = {
  orange: {
    hi: '#FFB69A',
    mid: '#FF5A1F',
    deep: '#9E2600',
    dark: '#3D0D00',
    rim: 'rgba(255, 198, 173, 0.58)',
    edgeHighlight: 'rgba(255, 224, 210, 0.72)',
  },
  white: {
    hi: '#FFFFFF',
    mid: '#EBEBEB',
    deep: '#A8A8A8',
    dark: '#5C5C5C',
    rim: 'rgba(255, 255, 255, 0.85)',
    edgeHighlight: 'rgba(255, 255, 255, 0.92)',
  },
  silver: {
    hi: '#F5F5F5',
    mid: '#A3A3A3',
    deep: '#474747',
    dark: '#181818',
    rim: 'rgba(255, 255, 255, 0.55)',
    edgeHighlight: 'rgba(255, 255, 255, 0.78)',
  },
  obsidian: {
    hi: '#5A5A5A',
    mid: '#222222',
    deep: '#101010',
    dark: '#050505',
    rim: 'rgba(255, 255, 255, 0.24)',
    edgeHighlight: 'rgba(255, 255, 255, 0.36)',
  },
};

function drawSphere(
  ctx: CanvasRenderingContext2D,
  radius: number,
  style: PaletteStyle
) {
  const grad = ctx.createRadialGradient(
    -radius * 0.34,
    -radius * 0.34,
    radius * 0.06,
    0,
    0,
    radius
  );
  grad.addColorStop(0, style.hi);
  grad.addColorStop(0.28, style.mid);
  grad.addColorStop(0.76, style.deep);
  grad.addColorStop(1, style.dark);

  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.fillStyle = grad;
  ctx.fill();

  // Crisp studio rim accent
  ctx.lineWidth = 1.25;
  ctx.strokeStyle = style.rim;
  ctx.stroke();

  // Soft glossy top-left specular dot
  const spec = ctx.createRadialGradient(
    -radius * 0.36,
    -radius * 0.36,
    0,
    -radius * 0.36,
    -radius * 0.36,
    radius * 0.42
  );
  spec.addColorStop(0, 'rgba(255, 255, 255, 0.55)');
  spec.addColorStop(0.5, 'rgba(255, 255, 255, 0.12)');
  spec.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.fillStyle = spec;
  ctx.fill();
}

function drawCube(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  style: PaletteStyle
) {
  const halfW = width / 2;
  const halfH = height / 2;
  const cornerRadius = Math.max(10, Math.round(Math.min(width, height) * 0.18));

  const faceGrad = ctx.createLinearGradient(-halfW, -halfH, halfW, halfH);
  faceGrad.addColorStop(0, style.hi);
  faceGrad.addColorStop(0.32, style.mid);
  faceGrad.addColorStop(0.75, style.deep);
  faceGrad.addColorStop(1, style.dark);

  ctx.beginPath();
  ctx.roundRect(-halfW, -halfH, width, height, cornerRadius);
  ctx.fillStyle = faceGrad;
  ctx.fill();

  // Beveled edge rim
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = style.rim;
  ctx.stroke();

  // Inner extruded bevel highlight (creates chunky 3D block feel)
  const inset = Math.max(5, Math.round(width * 0.08));
  const innerGrad = ctx.createLinearGradient(
    -halfW + inset,
    -halfH + inset,
    halfW - inset,
    halfH - inset
  );
  innerGrad.addColorStop(0, style.edgeHighlight);
  innerGrad.addColorStop(0.45, 'rgba(255, 255, 255, 0.04)');
  innerGrad.addColorStop(1, 'rgba(0, 0, 0, 0.25)');

  ctx.beginPath();
  ctx.roundRect(
    -halfW + inset,
    -halfH + inset,
    width - inset * 2,
    height - inset * 2,
    Math.max(6, cornerRadius - inset * 0.7)
  );
  ctx.strokeStyle = innerGrad;
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Top-left corner sheen
  const sheen = ctx.createRadialGradient(
    -halfW * 0.52,
    -halfH * 0.52,
    1,
    -halfW * 0.45,
    -halfH * 0.45,
    width * 0.55
  );
  sheen.addColorStop(0, 'rgba(255, 255, 255, 0.35)');
  sheen.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.beginPath();
  ctx.roundRect(-halfW, -halfH, width, height, cornerRadius);
  ctx.fillStyle = sheen;
  ctx.fill();
}

function drawCapsule(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  style: PaletteStyle
) {
  const halfW = width / 2;
  const halfH = height / 2;
  const pillRadius = halfH;

  // Cylindrical vertical cross-section gradient
  const cylGrad = ctx.createLinearGradient(0, -halfH, 0, halfH);
  cylGrad.addColorStop(0, style.hi);
  cylGrad.addColorStop(0.28, style.mid);
  cylGrad.addColorStop(0.75, style.deep);
  cylGrad.addColorStop(1, style.dark);

  ctx.beginPath();
  ctx.roundRect(-halfW, -halfH, width, height, pillRadius);
  ctx.fillStyle = cylGrad;
  ctx.fill();

  ctx.lineWidth = 1.25;
  ctx.strokeStyle = style.rim;
  ctx.stroke();

  // Longitudinal glossy specular streak
  const streakH = Math.max(4, height * 0.22);
  const streakW = Math.max(16, width - height * 0.65);
  const streakGrad = ctx.createLinearGradient(0, -halfH * 0.62, 0, -halfH * 0.62 + streakH);
  streakGrad.addColorStop(0, 'rgba(255, 255, 255, 0.55)');
  streakGrad.addColorStop(1, 'rgba(255, 255, 255, 0.03)');

  ctx.beginPath();
  ctx.roundRect(-streakW / 2, -halfH * 0.64, streakW, streakH, streakH / 2);
  ctx.fillStyle = streakGrad;
  ctx.fill();
}

function drawTorus(
  ctx: CanvasRenderingContext2D,
  outerR: number,
  style: PaletteStyle
) {
  const innerR = outerR * 0.44;
  const midR = (outerR + innerR) / 2;

  const ringGrad = ctx.createRadialGradient(
    -outerR * 0.28,
    -outerR * 0.28,
    innerR * 0.35,
    0,
    0,
    outerR
  );
  ringGrad.addColorStop(0, style.hi);
  ringGrad.addColorStop(0.35, style.mid);
  ringGrad.addColorStop(0.75, style.deep);
  ringGrad.addColorStop(1, style.dark);

  // Even-odd ring keeps inner hole genuinely transparent
  ctx.beginPath();
  ctx.arc(0, 0, outerR, 0, Math.PI * 2, false);
  ctx.arc(0, 0, innerR, 0, Math.PI * 2, true);
  ctx.fillStyle = ringGrad;
  ctx.fill('evenodd');

  // Outer specular rim
  ctx.beginPath();
  ctx.arc(0, 0, outerR - 0.75, 0, Math.PI * 2);
  ctx.lineWidth = 1.4;
  ctx.strokeStyle = style.rim;
  ctx.stroke();

  // Inner tube highlight band (gives tubular 3D volume)
  ctx.beginPath();
  ctx.arc(0, 0, midR, -Math.PI * 0.9, -Math.PI * 0.08);
  ctx.lineWidth = Math.max(3, (outerR - innerR) * 0.24);
  ctx.lineCap = 'round';
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.32)';
  ctx.stroke();

  // Inner hole shadow rim
  ctx.beginPath();
  ctx.arc(0, 0, innerR + 0.75, 0, Math.PI * 2);
  ctx.lineWidth = 1.25;
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
  ctx.stroke();
}

export function PhysicsPlaygroundSection({
  onSayHi,
}: PhysicsPlaygroundSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [hasDropped, setHasDropped] = useState(false);
  const [shapeCount, setShapeCount] = useState(14);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const engine = Matter.Engine.create({
      gravity: { x: 0, y: reducedMotion ? 0 : 1.05 },
    });

    const wallThickness = 120;
    let width = Math.max(320, section.clientWidth);
    let height = Math.max(540, section.clientHeight);
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const configureCanvasSize = () => {
      width = Math.max(320, section.clientWidth);
      height = Math.max(540, section.clientHeight);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    };
    configureCanvasSize();

    // Tall side walls enclose both the drop zone above top and the floor below
    const wallHeight = height + 1600;
    const wallCenterY = height / 2 - 600;

    let floor = Matter.Bodies.rectangle(
      width / 2,
      height + wallThickness / 2 - 2,
      width + wallThickness * 2,
      wallThickness,
      { isStatic: true, friction: 0.4, restitution: 0.75 }
    );
    let leftWall = Matter.Bodies.rectangle(
      -wallThickness / 2,
      wallCenterY,
      wallThickness,
      wallHeight,
      { isStatic: true, friction: 0.2, restitution: 0.75 }
    );
    let rightWall = Matter.Bodies.rectangle(
      width + wallThickness / 2,
      wallCenterY,
      wallThickness,
      wallHeight,
      { isStatic: true, friction: 0.2, restitution: 0.75 }
    );
    let ceiling = Matter.Bodies.rectangle(
      width / 2,
      -980,
      width + wallThickness * 2,
      wallThickness,
      { isStatic: true, restitution: 0.75 }
    );

    Matter.Composite.add(engine.world, [floor, leftWall, rightWall, ceiling]);

    const shapeBodies: Matter.Body[] = [];
    const bodyMetaMap = new Map<Matter.Body, RenderBodyMeta>();
    let spawned = false;

    const spawnShapes = (immediateSettle: boolean) => {
      if (spawned) return;
      spawned = true;
      setHasDropped(true);

      const descriptors = buildPhysicsShapeDescriptors(width, height);
      setShapeCount(descriptors.length);

      for (const desc of descriptors) {
        const yPos = immediateSettle ? desc.settledY : desc.dropY;
        const xPos = immediateSettle ? desc.settledX : desc.dropX;
        let body: Matter.Body;

        if (desc.kind === 'sphere' || desc.kind === 'torus') {
          body = Matter.Bodies.circle(xPos, yPos, desc.radius, {
            restitution: desc.restitution,
            friction: 0.24,
            frictionAir: 0.008,
            density: 0.0024,
            angle: desc.angle,
          });
        } else if (desc.kind === 'capsule') {
          body = Matter.Bodies.rectangle(xPos, yPos, desc.width, desc.height, {
            chamfer: { radius: Math.round(desc.height / 2) },
            restitution: desc.restitution,
            friction: 0.26,
            frictionAir: 0.008,
            density: 0.0022,
            angle: desc.angle,
          });
        } else {
          body = Matter.Bodies.rectangle(xPos, yPos, desc.width, desc.height, {
            chamfer: { radius: Math.max(8, Math.round(desc.width * 0.16)) },
            restitution: desc.restitution,
            friction: 0.28,
            frictionAir: 0.008,
            density: 0.0024,
            angle: desc.angle,
          });
        }

        if (!immediateSettle) {
          Matter.Body.setVelocity(body, { x: desc.vx, y: 1.5 });
          Matter.Body.setAngularVelocity(body, desc.vx * 0.025);
        }

        bodyMetaMap.set(body, { descriptor: desc });
        shapeBodies.push(body);
      }

      Matter.Composite.add(engine.world, shapeBodies);
    };

    // Mouse drags normally; touch drags are enabled only after a shape hit-test.
    const mouse = Matter.Mouse.create(canvas);
    mouse.pixelRatio = dpr;

    // Keep page scrolling native; the handlers below block it only for a grabbed shape.
    const mouseEl = mouse.element;
    const rawMouse = mouse as Matter.Mouse & {
      mousemove: EventListener;
      mousedown: EventListener;
      mouseup: EventListener;
      mousewheel?: EventListener;
    };

    // Matter's built-in touch handlers block scrolling even outside shapes.
    mouseEl.removeEventListener('touchmove', rawMouse.mousemove);
    mouseEl.removeEventListener('touchstart', rawMouse.mousedown);
    mouseEl.removeEventListener('touchend', rawMouse.mouseup);
    if (rawMouse.mousewheel) {
      mouseEl.removeEventListener('wheel', rawMouse.mousewheel);
      mouseEl.removeEventListener('mousewheel', rawMouse.mousewheel);
      mouseEl.removeEventListener('DOMMouseScroll', rawMouse.mousewheel);
    }

    const mouseConstraint = Matter.MouseConstraint.create(engine, {
      mouse,
      constraint: {
        stiffness: 0.25,
        damping: 0.08,
        render: { visible: false },
      },
    });
    Matter.Composite.add(engine.world, mouseConstraint);
    const touchConstraint = mouseConstraint.constraint as Omit<
      Matter.Constraint,
      'bodyB' | 'angleB'
    > & {
      bodyB: Matter.Body | null;
      angleB: number;
    };

    // Track mouse pointer down vs up for click-to-jump impulse.
    let downPoint: { x: number; y: number } | null = null;
    let grabbedBody: Matter.Body | null = null;
    let activePointerId: number | null = null;
    let activeTouch:
      | {
          identifier: number;
          body: Matter.Body;
          startPoint: { x: number; y: number };
          startedAt: number;
        }
      | null = null;

    const getCanvasPoint = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      return {
        x: clientX - rect.left,
        y: clientY - rect.top,
      };
    };

    const findTouchBody = (point: { x: number; y: number }) => {
      const directHit = Matter.Query.point(shapeBodies, point)[0];
      if (directHit) return directHit;

      const touchPadding = 10;
      for (const body of shapeBodies) {
        const { min, max } = body.bounds;
        if (
          point.x < min.x - touchPadding ||
          point.x > max.x + touchPadding ||
          point.y < min.y - touchPadding ||
          point.y > max.y + touchPadding
        ) {
          continue;
        }

        const parts = body.parts.length > 1 ? body.parts.slice(1) : body.parts;
        for (const part of parts) {
          for (let i = 0; i < part.vertices.length; i += 1) {
            const start = part.vertices[i];
            const end = part.vertices[(i + 1) % part.vertices.length];
            const segmentX = end.x - start.x;
            const segmentY = end.y - start.y;
            const segmentLengthSquared =
              segmentX * segmentX + segmentY * segmentY;
            const projection =
              segmentLengthSquared === 0
                ? 0
                : Math.max(
                    0,
                    Math.min(
                      1,
                      ((point.x - start.x) * segmentX +
                        (point.y - start.y) * segmentY) /
                        segmentLengthSquared
                    )
                  );
            const nearestX = start.x + projection * segmentX;
            const nearestY = start.y + projection * segmentY;
            if (
              Math.hypot(point.x - nearestX, point.y - nearestY) <=
              touchPadding
            ) {
              return body;
            }
          }
        }
      }

      return null;
    };

    const setTouchMousePosition = (point: { x: number; y: number }) => {
      mouse.absolute.x = point.x;
      mouse.absolute.y = point.y;
      mouse.position.x = point.x * mouse.scale.x + mouse.offset.x;
      mouse.position.y = point.y * mouse.scale.y + mouse.offset.y;
    };

    const findTouch = (touches: TouchList, identifier: number) => {
      for (let i = 0; i < touches.length; i += 1) {
        if (touches[i].identifier === identifier) return touches[i];
      }
      return null;
    };

    const releaseTouchBody = () => {
      if (!activeTouch) return null;
      const body = activeTouch.body;
      activeTouch = null;
      mouse.button = -1;
      touchConstraint.bodyB = null;
      canvas.style.cursor = 'default';
      return body;
    };

    const handleTouchStart = (event: TouchEvent) => {
      if (activeTouch) {
        event.preventDefault();
        return;
      }

      const touch = event.changedTouches[0];
      if (!touch) return;
      const point = getCanvasPoint(touch.clientX, touch.clientY);
      const body = findTouchBody(point);
      if (!body) return;

      activeTouch = {
        identifier: touch.identifier,
        body,
        startPoint: point,
        startedAt: event.timeStamp,
      };

      setTouchMousePosition(point);
      mouse.button = 0;
      mouseConstraint.body = body;
      mouseConstraint.constraint.bodyB = body;
      mouseConstraint.constraint.pointA = mouse.position;
      mouseConstraint.constraint.pointB = {
        x: point.x - body.position.x,
        y: point.y - body.position.y,
      };
      touchConstraint.angleB = body.angle;
      Matter.Sleeping.set(body, false);
      canvas.style.cursor = 'grabbing';
      event.preventDefault();
    };

    const handleTouchMove = (event: TouchEvent) => {
      if (!activeTouch) return;
      const touch =
        findTouch(event.changedTouches, activeTouch.identifier) ??
        findTouch(event.touches, activeTouch.identifier);
      if (!touch) return;

      const point = getCanvasPoint(touch.clientX, touch.clientY);
      setTouchMousePosition(point);
      event.preventDefault();
    };

    const handleTouchEnd = (event: TouchEvent) => {
      if (!activeTouch) return;
      const touch = findTouch(event.changedTouches, activeTouch.identifier);
      if (!touch) return;

      const point = getCanvasPoint(touch.clientX, touch.clientY);
      const distance = Math.hypot(
        point.x - activeTouch.startPoint.x,
        point.y - activeTouch.startPoint.y
      );
      const duration = event.timeStamp - activeTouch.startedAt;
      const body = releaseTouchBody();

      if (body && duration < 180 && distance < 10 && !reducedMotion) {
        Matter.Body.setVelocity(body, {
          x: (Math.random() - 0.5) * 6,
          y: -12,
        });
        Matter.Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.22);
      }
    };

    const handleTouchCancel = () => {
      releaseTouchBody();
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      if (activePointerId !== null) return;
      activePointerId = event.pointerId;
      const point = getCanvasPoint(event.clientX, event.clientY);
      downPoint = point;
      const hits = Matter.Query.point(shapeBodies, point);
      grabbedBody = hits[0] ?? null;
      if (grabbedBody) {
        canvas.style.cursor = 'grabbing';
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      if (grabbedBody) {
        canvas.style.cursor = 'grabbing';
        return;
      }
      const point = getCanvasPoint(event.clientX, event.clientY);
      const hits = Matter.Query.point(shapeBodies, point);
      canvas.style.cursor = hits.length > 0 ? 'grab' : 'default';
    };

    const handlePointerUp = (event: PointerEvent) => {
      if (activePointerId !== event.pointerId) return;
      canvas.style.cursor = 'default';
      if (!downPoint) {
        activePointerId = null;
        grabbedBody = null;
        return;
      }
      const upPoint = getCanvasPoint(event.clientX, event.clientY);
      const dist = Math.hypot(upPoint.x - downPoint.x, upPoint.y - downPoint.y);

      if (dist < 8 && !reducedMotion) {
        const hits = Matter.Query.point(shapeBodies, upPoint);
        const target = hits[0] ?? grabbedBody;
        if (target) {
          const horizontalKick = (Math.random() - 0.5) * 9;
          Matter.Body.setVelocity(target, {
            x: horizontalKick,
            y: -(14 + Math.random() * 5),
          });
          Matter.Body.setAngularVelocity(
            target,
            (Math.random() - 0.5) * 0.22
          );
        }
      }

      downPoint = null;
      grabbedBody = null;
      activePointerId = null;
    };

    const handlePointerCancel = (event: PointerEvent) => {
      if (activePointerId !== event.pointerId) return;
      canvas.style.cursor = 'default';
      downPoint = null;
      grabbedBody = null;
      activePointerId = null;
    };

    canvas.addEventListener('pointerdown', handlePointerDown);
    canvas.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerCancel);
    canvas.addEventListener('touchstart', handleTouchStart, { passive: false });
    canvas.addEventListener('touchmove', handleTouchMove, { passive: false });
    canvas.addEventListener('touchend', handleTouchEnd, { passive: false });
    canvas.addEventListener('touchcancel', handleTouchCancel, {
      passive: false,
    });

    // Resize sync for canvas & boundary walls
    const handleResize = () => {
      const prevWidth = width;
      configureCanvasSize();
      mouse.pixelRatio = dpr;

      const nextWallCenterY = height / 2 - 600;
      const nextWallHeight = height + 1600;

      Matter.Composite.remove(engine.world, [floor, leftWall, rightWall, ceiling]);

      floor = Matter.Bodies.rectangle(
        width / 2,
        height + wallThickness / 2 - 2,
        width + wallThickness * 2,
        wallThickness,
        { isStatic: true, friction: 0.4, restitution: 0.75 }
      );
      leftWall = Matter.Bodies.rectangle(
        -wallThickness / 2,
        nextWallCenterY,
        wallThickness,
        nextWallHeight,
        { isStatic: true, friction: 0.2, restitution: 0.75 }
      );
      rightWall = Matter.Bodies.rectangle(
        width + wallThickness / 2,
        nextWallCenterY,
        wallThickness,
        nextWallHeight,
        { isStatic: true, friction: 0.2, restitution: 0.75 }
      );
      ceiling = Matter.Bodies.rectangle(
        width / 2,
        -980,
        width + wallThickness * 2,
        wallThickness,
        { isStatic: true, restitution: 0.75 }
      );
      Matter.Composite.add(engine.world, [floor, leftWall, rightWall, ceiling]);

      // Keep existing bodies cleanly within updated horizontal & floor bounds
      const scaleRatio = prevWidth > 0 ? width / prevWidth : 1;
      for (const body of shapeBodies) {
        const meta = bodyMetaMap.get(body);
        const pad = (meta?.descriptor.radius ?? 44) + 6;
        const nextX = Math.max(
          pad,
          Math.min(width - pad, body.position.x * scaleRatio)
        );
        const nextY = Math.min(height - pad, body.position.y);
        Matter.Body.setPosition(body, { x: nextX, y: nextY });
      }
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(section);

    // Two-beat scroll-triggered drop-in: +200ms after section headline/CTAs enter view
    let observer: IntersectionObserver | null = null;
    let dropTimerId: number | null = null;
    if (reducedMotion) {
      spawnShapes(true);
    } else if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              observer?.disconnect();
              dropTimerId = window.setTimeout(() => {
                spawnShapes(false);
              }, 200);
              break;
            }
          }
        },
        { threshold: 0.18 }
      );
      observer.observe(section);
    } else {
      spawnShapes(false);
    }

    // Animation & high-DPI 3D canvas render loop (fixed <=16.667ms sub-steps for stable physics)
    let rafId = 0;
    let lastTime = performance.now();
    let accumulator = 0;
    const FIXED_STEP = 1000 / 60;

    const renderFrame = (now: number) => {
      const frameDelta = Math.min(now - lastTime, 50);
      lastTime = now;

      if (spawned && !reducedMotion) {
        accumulator += frameDelta;
        let steps = 0;
        while (accumulator >= FIXED_STEP && steps < 3) {
          Matter.Engine.update(engine, FIXED_STEP);
          accumulator -= FIXED_STEP;
          steps += 1;
        }
        if (steps === 3) {
          accumulator = 0;
        }
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      for (const body of shapeBodies) {
        const meta = bodyMetaMap.get(body);
        if (!meta) continue;
        const { kind, finish, width: w, height: h, radius } = meta.descriptor;
        const style = FINISH_STYLES[finish];

        ctx.save();
        ctx.translate(body.position.x, body.position.y);
        ctx.shadowColor = 'rgba(0, 0, 0, 0.55)';
        ctx.shadowBlur = 16;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 8;

        if (kind === 'sphere') {
          drawSphere(ctx, radius, style);
        } else if (kind === 'torus') {
          drawTorus(ctx, radius, style);
        } else if (kind === 'cube') {
          ctx.rotate(body.angle);
          drawCube(ctx, w, h, style);
        } else {
          ctx.rotate(body.angle);
          drawCapsule(ctx, w, h, style);
        }

        ctx.restore();
      }

      rafId = requestAnimationFrame(renderFrame);
    };

    rafId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(rafId);
      if (dropTimerId !== null) {
        window.clearTimeout(dropTimerId);
      }
      observer?.disconnect();
      resizeObserver.disconnect();
      canvas.removeEventListener('pointerdown', handlePointerDown);
      canvas.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerCancel);
      canvas.removeEventListener('touchstart', handleTouchStart);
      canvas.removeEventListener('touchmove', handleTouchMove);
      canvas.removeEventListener('touchend', handleTouchEnd);
      canvas.removeEventListener('touchcancel', handleTouchCancel);
      Matter.Composite.clear(engine.world, false);
      Matter.Engine.clear(engine);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="connect"
      data-testid="physics-playground"
      data-physics-dropped={hasDropped ? 'true' : 'false'}
      data-shape-count={shapeCount}
      aria-label="Interactive physics contact playground"
      className="physics-playground relative bg-[#080808] min-h-[85dvh] flex flex-col items-center justify-center overflow-hidden py-16 sm:py-20 md:py-28"
    >
      <ScrubbedDivider className="absolute top-0 inset-x-0 z-20" />

      {/* Interactive Matter.js Canvas */}
      <canvas
        ref={canvasRef}
        data-testid="physics-canvas"
        aria-label="Interactive 3D-shaded physics shapes. Drag with a mouse or touch; tap a shape to make it bounce."
        className="physics-playground-canvas absolute inset-0 w-full h-full z-10 block select-none touch-pan-y"
      />

      {/* Beat 1: Centered Editorial Headline & CTA Pills (0ms-250ms) */}
      <div className="physics-playground-content relative z-20 mx-auto max-w-7xl px-5 sm:px-8 md:px-12 lg:px-20 text-center pointer-events-none pb-32 sm:pb-24">
        <SectionHeadingReveal
          whiteText="Got a problem"
          mutedText="worth fixing?"
          copy="Tell me what you are working on. I would love to hear about it."
          headingClassName="text-[clamp(2.35rem,8.5vw,4.85rem)]"
          copyClassName="mt-5 max-w-md"
          centered
        />

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.48, delay: 0.12, ease: EXPO_EASE }}
        >
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 pointer-events-auto">
            <MagneticWrapper>
              <button
                type="button"
                onClick={onSayHi}
                className="inline-flex items-center gap-3 min-h-[44px] pl-5 pr-2 py-2 rounded-full bg-white hover:bg-white/90 text-sm font-semibold text-[#080808] transition-colors duration-150 ease-out whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F]"
              >
                <span>Say hi</span>
                <span
                  aria-hidden="true"
                  className="w-7 h-7 rounded-full bg-[#FF5A1F] text-white flex items-center justify-center shrink-0"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </button>
            </MagneticWrapper>

            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="inline-flex items-center gap-3 min-h-[44px] pl-5 pr-2 py-2 rounded-full border border-white/[0.14] bg-[#0D0D0D]/90 hover:border-[#FF5A1F]/60 text-sm font-medium text-white transition-colors duration-150 ease-out whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F]"
            >
              <span>{PERSONAL_INFO.email}</span>
              <span
                aria-hidden="true"
                className="w-7 h-7 rounded-full bg-[#FF5A1F] text-white flex items-center justify-center shrink-0"
              >
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </a>
          </div>

          <p className="mt-8 text-[11px] font-medium uppercase tracking-[0.15em] text-[#737373]">
            GRAB A SHAPE AND THROW IT
          </p>
        </motion.div>
      </div>
    </section>
  );
}
