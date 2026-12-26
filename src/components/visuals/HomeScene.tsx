import { useId } from 'react';

const GRID_INDICES = [1, 2, 3, 4, 5] as const;

const DOTS: readonly (readonly [number, number])[] = [
  [150, 130],
  [162, 126],
  [174, 133],
  [186, 128],
  [214, 140],
  [226, 146],
  [238, 140],
  [170, 150],
  [196, 152],
  [250, 160],
  [120, 175],
  [132, 182],
  [146, 188],
  [230, 200],
  [244, 194],
  [258, 188],
  [100, 168],
  [200, 214],
  [188, 222],
  [212, 222],
];

function IsoCube({
  bx,
  by,
  s,
  h,
  color,
}: {
  bx: number;
  by: number;
  s: number;
  h: number;
  color: string;
}) {
  const dx = s * 0.866;
  const dy = s * 0.5;
  const p = (x: number, y: number) => `${x.toFixed(1)},${y.toFixed(1)}`;
  const top = [p(bx, by - dy - h), p(bx + dx, by - h), p(bx, by + dy - h), p(bx - dx, by - h)].join(
    ' ',
  );
  const left = [p(bx - dx, by), p(bx, by + dy), p(bx, by + dy - h), p(bx - dx, by - h)].join(' ');
  const right = [p(bx, by + dy), p(bx + dx, by), p(bx + dx, by - h), p(bx, by + dy - h)].join(' ');
  return (
    <g stroke={color} strokeWidth={1.2} strokeLinejoin="round">
      <polygon points={left} fill={color} fillOpacity={0.16} />
      <polygon points={right} fill={color} fillOpacity={0.3} />
      <polygon points={top} fill={color} fillOpacity={0.48} />
    </g>
  );
}

function ServerStack({
  bx,
  by,
  color,
  levels,
}: {
  bx: number;
  by: number;
  color: string;
  levels: number;
}) {
  return (
    <>
      {Array.from({ length: levels }, (_, i) => {
        const y = by - i * 19;
        return (
          <g key={i}>
            <IsoCube bx={bx} by={y} s={25} h={15} color={color} />
            <circle className="led" cx={bx - 15} cy={y - 5} r={1.6} fill={color} />
            <circle className="led l2" cx={bx - 9} cy={y - 2} r={1.6} fill="#fff" />
          </g>
        );
      })}
    </>
  );
}

/** Cena isométrica neon do topo da home (100% SVG vetorial). */
export function HomeScene() {
  const uid = useId().replace(/:/g, '');
  const gradId = `scg-${uid}`;
  const p1 = `p1-${uid}`;
  const p2 = `p2-${uid}`;
  const p3 = `p3-${uid}`;
  const p4 = `p4-${uid}`;
  const p5 = `p5-${uid}`;

  return (
    <svg className="art" viewBox="0 0 380 270" aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="0" x2="1">
          <stop offset="0" stopColor="#4cc9ff" />
          <stop offset=".5" stopColor="#a07bff" />
          <stop offset="1" stopColor="#ff4fa3" />
        </linearGradient>
        <path id={p1} d="M190 62 C150 100 120 120 112 150" />
        <path id={p2} d="M190 62 C200 110 205 150 198 180" />
        <path id={p3} d="M190 62 C240 90 262 120 268 148" />
        <path id={p4} d="M62 92 C100 70 150 62 178 56" />
        <path id={p5} d="M322 94 C290 72 240 62 204 56" />
      </defs>

      <polygon
        points="190,100 340,175 190,250 40,175"
        fill="#7b5cff"
        fillOpacity={0.08}
        stroke={`url(#${gradId})`}
        strokeWidth={1.6}
        className="plane"
      />
      <g stroke="#7b5cff" strokeOpacity={0.35} strokeWidth={0.8}>
        {GRID_INDICES.map((i) => {
          const t = i / 6;
          return (
            <g key={i}>
              <line
                x1={190 - 150 * t}
                y1={100 + 75 * t}
                x2={190 + 150 * (1 - t)}
                y2={250 - 75 * t}
              />
              <line
                x1={190 + 150 * t}
                y1={100 + 75 * t}
                x2={190 - 150 * (1 - t)}
                y2={250 - 75 * t}
              />
            </g>
          );
        })}
      </g>
      <g fill="#4cc9ff" fillOpacity={0.9}>
        {DOTS.map(([cx, cy], i) => (
          <circle
            key={`${cx}-${cy}`}
            className="nd"
            style={{ animationDelay: `${(i % 7) * 0.35}s` }}
            cx={cx}
            cy={cy}
            r={1.7}
          />
        ))}
      </g>
      <g fill="none" strokeWidth={1.6} strokeLinecap="round">
        <use href={`#${p1}`} className="sl a" />
        <use href={`#${p2}`} className="sl b" />
        <use href={`#${p3}`} className="sl c" />
        <use href={`#${p4}`} className="sl b" />
        <use href={`#${p5}`} className="sl a" />
      </g>

      <ServerStack bx={112} by={178} color="#ff4fa3" levels={3} />
      <ServerStack bx={196} by={214} color="#4cc9ff" levels={3} />

      <g stroke="#a07bff" strokeWidth={1.3}>
        <path d="M250 158v34c0 8 10 14 22 14s22-6 22-14v-34z" fill="#a07bff" fillOpacity={0.22} />
        <path
          d="M250 170c0 8 10 14 22 14s22-6 22-14M250 181c0 8 10 14 22 14s22-6 22-14"
          fill="none"
        />
        <ellipse cx={272} cy={158} rx={22} ry={9} fill="#a07bff" fillOpacity={0.5} />
      </g>

      <g className="cl">
        <path
          d="M158 64a14 14 0 010-28 20 20 0 0138-4 17 17 0 0114 32z"
          fill="#4cc9ff"
          fillOpacity={0.18}
          stroke="#4cc9ff"
          strokeWidth={1.6}
        />
        <text x={188} y={56} textAnchor="middle" className="sc-t">
          CLOUD
        </text>
      </g>
      <g className="mon">
        <rect
          x={34}
          y={70}
          width={52}
          height={34}
          rx={8}
          fill="#ff4fa3"
          fillOpacity={0.15}
          stroke="#ff4fa3"
          strokeWidth={1.5}
        />
        <path d="M52 112h16M60 104v8" stroke="#ff4fa3" strokeWidth={1.5} strokeLinecap="round" />
        <text x={60} y={92} textAnchor="middle" className="sc-t p">
          {'</>'}
        </text>
      </g>
      <g className="mon m2">
        <rect
          x={306}
          y={72}
          width={30}
          height={46}
          rx={8}
          fill="#a07bff"
          fillOpacity={0.15}
          stroke="#a07bff"
          strokeWidth={1.5}
        />
        <text x={321} y={99} textAnchor="middle" className="sc-t v">
          API
        </text>
      </g>
      <text x={276} y={232} className="sc-t j">
        {'{ JSON }'}
      </text>

      <circle r={3.4} fill="#fff" className="pkt">
        <animateMotion dur="3.2s" repeatCount="indefinite">
          <mpath href={`#${p1}`} />
        </animateMotion>
      </circle>
      <circle r={3.4} fill="#fff" className="pkt">
        <animateMotion dur="2.6s" begin=".6s" repeatCount="indefinite">
          <mpath href={`#${p2}`} />
        </animateMotion>
      </circle>
      <circle r={3.4} fill="#fff" className="pkt">
        <animateMotion dur="3.6s" begin="1.1s" repeatCount="indefinite">
          <mpath href={`#${p3}`} />
        </animateMotion>
      </circle>
      <circle r={3} fill="#ff4fa3" className="pkt">
        <animateMotion dur="2.8s" repeatCount="indefinite">
          <mpath href={`#${p4}`} />
        </animateMotion>
      </circle>
      <circle r={3} fill="#a07bff" className="pkt">
        <animateMotion dur="3s" begin=".4s" repeatCount="indefinite">
          <mpath href={`#${p5}`} />
        </animateMotion>
      </circle>
    </svg>
  );
}
