export type PhysicsShapeKind = 'sphere' | 'cube' | 'capsule' | 'torus';
export type PhysicsShapeFinish = 'orange' | 'white' | 'silver' | 'obsidian';
export type PhysicsCluster = 'left' | 'right';

export interface PhysicsShapeDescriptor {
  id: string;
  kind: PhysicsShapeKind;
  finish: PhysicsShapeFinish;
  cluster: PhysicsCluster;
  width: number;
  height: number;
  radius: number;
  dropX: number;
  dropY: number;
  settledX: number;
  settledY: number;
  angle: number;
  vx: number;
  restitution: number;
}

interface BlueprintItem {
  id: string;
  kind: PhysicsShapeKind;
  finish: PhysicsShapeFinish;
  cluster: PhysicsCluster;
  baseWidth: number;
  baseHeight: number;
  xRatio: number;
  dropOrder: number;
  settledRow: number;
  angle: number;
  vx: number;
}

const DESKTOP_BLUEPRINTS: BlueprintItem[] = [
  // Left corner cluster (7 shapes)
  {
    id: 'left-torus-obsidian',
    kind: 'torus',
    finish: 'obsidian',
    cluster: 'left',
    baseWidth: 88,
    baseHeight: 88,
    xRatio: 0.06,
    dropOrder: 0,
    settledRow: 0,
    angle: -0.25,
    vx: 0.5,
  },
  {
    id: 'left-cube-orange',
    kind: 'cube',
    finish: 'orange',
    cluster: 'left',
    baseWidth: 94,
    baseHeight: 94,
    xRatio: 0.13,
    dropOrder: 2,
    settledRow: 0,
    angle: 0.22,
    vx: -0.4,
  },
  {
    id: 'left-cube-obsidian',
    kind: 'cube',
    finish: 'obsidian',
    cluster: 'left',
    baseWidth: 88,
    baseHeight: 88,
    xRatio: 0.21,
    dropOrder: 1,
    settledRow: 0,
    angle: -0.18,
    vx: 0.3,
  },
  {
    id: 'left-sphere-white',
    kind: 'sphere',
    finish: 'white',
    cluster: 'left',
    baseWidth: 88,
    baseHeight: 88,
    xRatio: 0.16,
    dropOrder: 4,
    settledRow: 1,
    angle: 0,
    vx: 0.6,
  },
  {
    id: 'left-sphere-obsidian',
    kind: 'sphere',
    finish: 'obsidian',
    cluster: 'left',
    baseWidth: 84,
    baseHeight: 84,
    xRatio: 0.08,
    dropOrder: 5,
    settledRow: 1,
    angle: 0.1,
    vx: 0.2,
  },
  {
    id: 'left-capsule-silver',
    kind: 'capsule',
    finish: 'silver',
    cluster: 'left',
    baseWidth: 132,
    baseHeight: 54,
    xRatio: 0.28,
    dropOrder: 3,
    settledRow: 0,
    angle: 0.14,
    vx: -0.5,
  },
  {
    id: 'left-torus-orange',
    kind: 'torus',
    finish: 'orange',
    cluster: 'left',
    baseWidth: 74,
    baseHeight: 74,
    xRatio: 0.24,
    dropOrder: 6,
    settledRow: 1,
    angle: 0.35,
    vx: -0.3,
  },

  // Right corner cluster (7 shapes)
  {
    id: 'right-torus-silver',
    kind: 'torus',
    finish: 'silver',
    cluster: 'right',
    baseWidth: 96,
    baseHeight: 96,
    xRatio: 0.69,
    dropOrder: 1,
    settledRow: 0,
    angle: 0.28,
    vx: -0.4,
  },
  {
    id: 'right-cube-obsidian',
    kind: 'cube',
    finish: 'obsidian',
    cluster: 'right',
    baseWidth: 88,
    baseHeight: 88,
    xRatio: 0.76,
    dropOrder: 0,
    settledRow: 0,
    angle: -0.15,
    vx: 0.3,
  },
  {
    id: 'right-cube-white',
    kind: 'cube',
    finish: 'white',
    cluster: 'right',
    baseWidth: 92,
    baseHeight: 92,
    xRatio: 0.83,
    dropOrder: 2,
    settledRow: 0,
    angle: 0.18,
    vx: -0.5,
  },
  {
    id: 'right-sphere-silver',
    kind: 'sphere',
    finish: 'silver',
    cluster: 'right',
    baseWidth: 78,
    baseHeight: 78,
    xRatio: 0.89,
    dropOrder: 3,
    settledRow: 0,
    angle: 0,
    vx: -0.6,
  },
  {
    id: 'right-capsule-silver',
    kind: 'capsule',
    finish: 'silver',
    cluster: 'right',
    baseWidth: 136,
    baseHeight: 56,
    xRatio: 0.81,
    dropOrder: 4,
    settledRow: 1,
    angle: 0.36,
    vx: -0.3,
  },
  {
    id: 'right-torus-white',
    kind: 'torus',
    finish: 'white',
    cluster: 'right',
    baseWidth: 78,
    baseHeight: 78,
    xRatio: 0.9,
    dropOrder: 5,
    settledRow: 1,
    angle: -0.32,
    vx: -0.2,
  },
  {
    id: 'right-sphere-orange',
    kind: 'sphere',
    finish: 'orange',
    cluster: 'right',
    baseWidth: 108,
    baseHeight: 108,
    xRatio: 0.94,
    dropOrder: 6,
    settledRow: 1,
    angle: 0.1,
    vx: -0.7,
  },
];

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

export function buildPhysicsShapeDescriptors(
  canvasWidth: number,
  canvasHeight: number
): PhysicsShapeDescriptor[] {
  const safeWidth = Math.max(320, canvasWidth);
  const safeHeight = Math.max(460, canvasHeight);
  const isCompact = safeWidth < 640;
  const scale = clamp(safeWidth / 1360, 0.52, 1.06);

  const selected = isCompact
    ? [
        ...DESKTOP_BLUEPRINTS.filter((item) => item.cluster === 'left').slice(0, 5),
        ...DESKTOP_BLUEPRINTS.filter((item) => item.cluster === 'right').slice(0, 5),
      ]
    : DESKTOP_BLUEPRINTS;

  return selected.map((item) => {
    const width = Math.round(item.baseWidth * scale);
    const height = Math.round(item.baseHeight * scale);
    const radius = Math.round(Math.max(width, height) / 2);
    const halfSpan = Math.max(width, height) / 2 + 12;

    const rawX = item.xRatio * safeWidth;
    const dropX = clamp(rawX, halfSpan, safeWidth - halfSpan);
    const dropY = -(90 + item.dropOrder * 72);

    const floorMargin = Math.max(height / 2, radius) + 6;
    const rowLift = item.settledRow * (height * 0.9 + 12);
    const settledY = Math.max(floorMargin, safeHeight - floorMargin - rowLift);

    return {
      id: item.id,
      kind: item.kind,
      finish: item.finish,
      cluster: item.cluster,
      width,
      height,
      radius,
      dropX,
      dropY,
      settledX: dropX,
      settledY,
      angle: item.angle,
      vx: item.vx,
      restitution: 0.78,
    };
  });
}
