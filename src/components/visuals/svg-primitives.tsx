import { ModuleIconPaths, PAL } from './icons';

import type { KeyboardEvent, ReactNode } from 'react';

export type Point2D = readonly [number, number];
export type Projector = (x: number, y: number, z?: number) => Point2D;

export function ptStr(p: Point2D): string {
  return `${p[0].toFixed(1)},${p[1].toFixed(1)}`;
}

export function ptsStr(arr: readonly Point2D[]): string {
  return arr.map(ptStr).join(' ');
}

export function makeProj(ox: number, oy: number, sx = 1, sy = 0.45): Projector {
  return (x, y, z = 0) => [ox + (x - y) * sx, oy + (x + y) * sy - z];
}

export function hexPts(cx: number, cy: number, r: number, flat = false): Point2D[] {
  const arr: Point2D[] = [];
  for (let i = 0; i < 6; i++) {
    const ang = (Math.PI / 180) * (flat ? 60 * i : 60 * i - 30);
    arr.push([cx + r * Math.cos(ang), cy + r * Math.sin(ang)]);
  }
  return arr;
}

export function BaseDefs({ gid, glowId, patId }: { gid: string; glowId: string; patId?: string }) {
  return (
    <defs>
      <linearGradient id={gid} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor={PAL.lime} />
        <stop offset="52%" stopColor={PAL.cyan} />
        <stop offset="100%" stopColor={PAL.eblue} />
      </linearGradient>
      <filter id={glowId} x="-25%" y="-25%" width="150%" height="150%">
        <feGaussianBlur stdDeviation="7" result="b" />
        <feMerge>
          <feMergeNode in="b" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      {patId ? (
        <pattern id={patId} width="26" height="26" patternUnits="userSpaceOnUse">
          <path
            d="M 26 0 L 0 0 0 26"
            fill="none"
            stroke="rgba(34,211,238,0.08)"
            strokeWidth="0.7"
          />
        </pattern>
      ) : null}
    </defs>
  );
}

export function IsoPlate({
  proj,
  x,
  y,
  w,
  d,
  th,
  color = PAL.cyan,
  z = 0,
  fill = PAL.panel,
  topOp = 0.9,
  dash,
  grid = false,
  gridOp = 0.14,
  step = 24,
  glow,
  stroke,
  sw = 1.4,
}: {
  proj: Projector;
  x: number;
  y: number;
  w: number;
  d: number;
  th: number;
  color?: string;
  z?: number;
  fill?: string;
  topOp?: number;
  dash?: string;
  grid?: boolean;
  gridOp?: number;
  step?: number;
  glow?: string;
  stroke?: string;
  sw?: number;
}) {
  const p0 = proj(x, y, z);
  const p1 = proj(x + w, y, z);
  const p2 = proj(x + w, y + d, z);
  const p3 = proj(x, y + d, z);
  const b1 = proj(x + w, y, z - th);
  const b2 = proj(x + w, y + d, z - th);
  const b3 = proj(x, y + d, z - th);

  const lines: { k: string; a: Point2D; b: Point2D }[] = [];
  if (grid) {
    for (let gx = x + step; gx < x + w - 1; gx += step) {
      lines.push({ k: `gx-${gx}`, a: proj(gx, y, z), b: proj(gx, y + d, z) });
    }
    for (let gy = y + step; gy < y + d - 1; gy += step) {
      lines.push({ k: `gy-${gy}`, a: proj(x, gy, z), b: proj(x + w, gy, z) });
    }
  }

  return (
    <>
      {glow ? (
        <polygon
          points={ptsStr([
            proj(x, y, z - th - 4),
            proj(x + w, y, z - th - 4),
            proj(x + w, y + d, z - th - 4),
            proj(x, y + d, z - th - 4),
          ])}
          fill={color}
          fillOpacity={0.14}
          filter={`url(#${glow})`}
        />
      ) : null}
      <g className="iv-plate">
        <polygon
          points={ptsStr([p3, p2, b2, b3])}
          fill={color}
          fillOpacity={0.18}
          stroke={color}
          strokeOpacity={0.45}
          strokeWidth={0.85}
          strokeLinejoin="round"
        />
        <polygon
          points={ptsStr([p2, p1, b1, b2])}
          fill={color}
          fillOpacity={0.3}
          stroke={color}
          strokeOpacity={0.52}
          strokeWidth={0.85}
          strokeLinejoin="round"
        />
        <polygon
          className="iv-top"
          points={ptsStr([p0, p1, p2, p3])}
          fill={fill}
          fillOpacity={topOp}
          stroke={stroke ?? color}
          strokeWidth={sw}
          strokeLinejoin="round"
          strokeDasharray={dash}
        />
        {grid ? (
          <g className="iv-grid" stroke={color} strokeOpacity={gridOp} strokeWidth={0.7}>
            {lines.map((l) => (
              <line
                key={l.k}
                x1={l.a[0].toFixed(1)}
                y1={l.a[1].toFixed(1)}
                x2={l.b[0].toFixed(1)}
                y2={l.b[1].toFixed(1)}
              />
            ))}
          </g>
        ) : null}
      </g>
    </>
  );
}

export function PerspFrame({
  x,
  y,
  w,
  h,
  color,
  label,
  th = 8,
  dash,
  fill = '#0f1826',
  op = 0.72,
  grid = false,
  step = 28,
  glow,
  lblColor,
  sw = 1.35,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  color: string;
  label?: string;
  th?: number;
  dash?: string;
  fill?: string;
  op?: number;
  grid?: boolean;
  step?: number;
  glow?: string;
  lblColor?: string;
  sw?: number;
}) {
  const gxLines: number[] = [];
  const gyLines: number[] = [];
  if (grid) {
    for (let gx = x + step; gx < x + w; gx += step) gxLines.push(gx);
    for (let gy = y + step; gy < y + h; gy += step) gyLines.push(gy);
  }
  return (
    <>
      {glow ? (
        <rect
          x={x}
          y={y + th}
          width={w}
          height={h}
          rx={16}
          fill={color}
          fillOpacity={0.12}
          filter={`url(#${glow})`}
        />
      ) : null}
      <g className="iv-frame">
        <rect
          x={x + 5}
          y={y + th}
          width={w}
          height={h}
          rx={14}
          fill={color}
          fillOpacity={0.12}
          stroke={color}
          strokeOpacity={0.35}
          strokeWidth={0.9}
        />
        <rect
          className="iv-top"
          x={x}
          y={y}
          width={w}
          height={h}
          rx={14}
          fill={fill}
          fillOpacity={op}
          stroke={color}
          strokeWidth={sw}
          strokeDasharray={dash}
        />
        {grid ? (
          <g stroke={color} strokeOpacity={0.09} strokeWidth={0.7}>
            {gxLines.map((gx) => (
              <line key={`x-${gx}`} x1={gx} y1={y} x2={gx} y2={y + h} />
            ))}
            {gyLines.map((gy) => (
              <line key={`y-${gy}`} x1={x} y1={gy} x2={x + w} y2={gy} />
            ))}
          </g>
        ) : null}
        {label ? (
          <text x={x + 14} y={y + 18} className="iv-gl-t" style={{ fill: lblColor ?? color }}>
            {label}
          </text>
        ) : null}
      </g>
    </>
  );
}

export function IsoBlock({
  proj,
  x,
  y,
  w,
  d,
  h,
  color,
  z = 0,
  op = 0.25,
}: {
  proj: Projector;
  x: number;
  y: number;
  w: number;
  d: number;
  h: number;
  color: string;
  z?: number;
  op?: number;
}) {
  const t0 = proj(x, y, z + h);
  const t1 = proj(x + w, y, z + h);
  const t2 = proj(x + w, y + d, z + h);
  const t3 = proj(x, y + d, z + h);
  const b1 = proj(x + w, y, z);
  const b2 = proj(x + w, y + d, z);
  const b3 = proj(x, y + d, z);
  return (
    <g stroke={color} strokeWidth={1.15} strokeLinejoin="round">
      <polygon points={ptsStr([t3, t2, b2, b3])} fill={color} fillOpacity={op * 0.65} />
      <polygon points={ptsStr([t2, t1, b1, b2])} fill={color} fillOpacity={op * 1.15} />
      <polygon points={ptsStr([t0, t1, t2, t3])} fill={color} fillOpacity={op * 1.75} />
    </g>
  );
}

export function Pulse({
  d,
  color = PAL.lime,
  dur = 2.6,
  begin = 0,
  r = 3,
}: {
  d: string;
  color?: string;
  dur?: number;
  begin?: number;
  r?: number;
}) {
  return (
    <>
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeOpacity={0.6}
        strokeWidth={1.45}
        strokeDasharray="4 5"
        className="iv-dash"
      />
      <circle r={r} fill={color} stroke="#ffffff" strokeWidth={0.9} className="iv-pulse">
        <animateMotion dur={`${dur}s`} begin={`${begin}s`} repeatCount="indefinite" path={d} />
      </circle>
    </>
  );
}

export interface TipCallbacks {
  readonly activeTip: string | null;
  readonly onSelect: (tip: string) => void;
  readonly onReset: () => void;
}

export function InteractiveGroup({
  tip,
  label,
  callbacks,
  children,
}: {
  tip: string;
  label: string;
  callbacks: TipCallbacks;
  children: ReactNode;
}) {
  const pressed = callbacks.activeTip === tip;
  const onKeyDown = (e: KeyboardEvent<SVGGElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      callbacks.onSelect(tip);
    }
  };
  return (
    <g
      className="iv-node"
      tabIndex={0}
      role="button"
      aria-label={label}
      aria-pressed={pressed}
      onMouseEnter={() => {
        callbacks.onSelect(tip);
      }}
      onFocus={() => {
        callbacks.onSelect(tip);
      }}
      onClick={() => {
        callbacks.onSelect(tip);
      }}
      onMouseLeave={callbacks.onReset}
      onBlur={callbacks.onReset}
      onKeyDown={onKeyDown}
    >
      {children}
    </g>
  );
}

export function NodeCard({
  x,
  y,
  w,
  h,
  title,
  sub,
  color,
  iconKey,
  tip,
  callbacks,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  sub?: string;
  color: string;
  iconKey?: string;
  tip?: string;
  callbacks: TipCallbacks;
}) {
  const cx = x + w / 2;
  const hasIc = Boolean(iconKey);
  const ty = hasIc ? y + 44 : sub ? y + h / 2 - 2 : y + h / 2 + 4;
  const sy = ty + 14;
  const resolvedTip = tip ?? `${title}${sub ? `: ${sub}` : ''}`;

  return (
    <InteractiveGroup
      tip={resolvedTip}
      label={sub ? `${title} ${sub}` : title}
      callbacks={callbacks}
    >
      <g className="iv-depth" fill={color} stroke={color} strokeOpacity={0.4} strokeWidth={0.8}>
        <rect x={x + 6} y={y + 8} width={w} height={h} rx={11} fillOpacity={0.34} />
        <rect x={x + 4} y={y + 5.5} width={w} height={h} rx={11} fillOpacity={0.24} />
        <rect x={x + 2} y={y + 3} width={w} height={h} rx={11} fillOpacity={0.16} />
      </g>
      <rect
        className="iv-box"
        x={x}
        y={y}
        width={w}
        height={h}
        rx={11}
        fill={PAL.card}
        stroke={color}
        strokeWidth={1.45}
      />
      {iconKey ? (
        <g
          transform={`translate(${(cx - 10).toFixed(1)},${(y + 9).toFixed(1)}) scale(0.84)`}
          fill="none"
          stroke={color}
          strokeWidth={1.7}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <ModuleIconPaths id={iconKey} />
        </g>
      ) : null}
      <text x={cx} y={ty} textAnchor="middle" className="iv-t">
        {title}
      </text>
      {sub ? (
        <text x={cx} y={sy} textAnchor="middle" className="iv-s">
          {sub}
        </text>
      ) : null}
    </InteractiveGroup>
  );
}
