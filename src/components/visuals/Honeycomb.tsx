'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useId, useMemo, useRef, useState, type CSSProperties } from 'react';

import { useAppState } from '@/components/shell/AppProvider';
import { moduleCatalog } from '@/content/catalog';

import { MOD_META, ModuleIconPaths, PAL } from './icons';
import { BaseDefs, hexPts, ptsStr } from './svg-primitives';

export function colsForWidth(width: number): 4 | 5 | 7 {
  if (width >= 640) return 7;
  if (width >= 470) return 5;
  return 4;
}

const R = 44;
const GAP = 7;
const W = R * Math.sqrt(3);
const DX = W + GAP;
const DY = 1.5 * R + GAP * 0.866;
const X0 = 54;
const Y0 = 64;

export function Honeycomb({
  activeId = null,
  initialCols = 7,
}: {
  activeId?: string | null;
  initialCols?: 4 | 5 | 7;
}) {
  const router = useRouter();
  const state = useAppState();
  const uid = useId().replace(/:/g, '');
  const gid = `hxG-${uid}`;
  const glowId = `hxGl-${uid}`;
  const wrapRef = useRef<HTMLDivElement>(null);
  const [cols, setCols] = useState<4 | 5 | 7>(initialCols);
  const [statusTip, setStatusTip] = useState<string | null>(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const sync = () => {
      const w = el.clientWidth;
      if (w > 0) setCols(colsForWidth(w));
    };
    sync();
    if (typeof ResizeObserver === 'undefined') return;
    let timer: ReturnType<typeof setTimeout> | null = null;
    const ro = new ResizeObserver(() => {
      if (timer) clearTimeout(timer);
      timer = setTimeout(sync, 100);
    });
    ro.observe(el);
    return () => {
      if (timer) clearTimeout(timer);
      ro.disconnect();
    };
  }, []);

  const byNum = useMemo(() => {
    const map = new Map<number, (typeof moduleCatalog)[number]>();
    for (const m of moduleCatalog) map.set(m.n, m);
    return map;
  }, []);

  const activeMod = useMemo(
    () => (activeId ? (moduleCatalog.find((m) => m.id === activeId) ?? null) : null),
    [activeId],
  );

  const defaultMsg = activeMod
    ? `Módulo ${String(activeMod.n).padStart(2, '0')} ativo · ${activeMod.title} · clique em outro hexágono para pular direto`
    : 'Colmeia interativa · passe o mouse ou clique em um hexágono para navegar entre os 13 módulos';

  const { placements, vw, vh } = useMemo(() => {
    const items: { num: number; cx: number; cy: number }[] = [];
    let num = 1;
    let r = 0;
    while (num <= 13) {
      const count = Math.min(r % 2 === 0 ? cols : cols - 1, 14 - num);
      for (let k = 0; k < count; k++) {
        items.push({
          num: num++,
          cx: X0 + (r % 2 ? DX / 2 : 0) + k * DX,
          cy: Y0 + r * DY,
        });
      }
      r++;
    }
    return {
      placements: items,
      vw: Math.round(X0 * 2 + (cols - 1) * DX),
      vh: Math.round(Y0 + (r - 1) * DY + 72),
    };
  }, [cols]);

  return (
    <div className="card hx-card" data-cols={cols}>
      <div className="hx-head">
        <span className="iv-pill">COLMEIA DE MÓDULOS</span>
        <span className="tag">13 módulos · clique para navegar</span>
      </div>
      <div className="hx-scroll" ref={wrapRef}>
        <svg
          className="hx-svg"
          viewBox={`0 0 ${vw} ${vh}`}
          style={{ maxWidth: `${Math.round(vw * 1.42)}px` }}
          role="navigation"
          aria-label="Mapa em colmeia dos 13 módulos"
        >
          <BaseDefs gid={gid} glowId={glowId} />
          <g className="hx-grid">
            {placements.map(({ num, cx, cy }) => {
              const m = byNum.get(num);
              if (!m) return null;
              const meta = MOD_META[m.id] ?? { s: m.title, c: PAL.cyan };
              const done = m.lessons.filter((l) =>
                Boolean(state.lessons[`${m.id}-${l.id}`]),
              ).length;
              const quiz = state.quiz[m.id]?.best ?? null;
              const complete = done === m.lessons.length && quiz !== null && quiz >= 70;
              const isAct = activeId === m.id;
              const c = meta.c;
              const topPts = ptsStr(hexPts(cx, cy, R, false));
              const backPts = ptsStr(hexPts(cx, cy + 8, R, false));
              const innerPts = ptsStr(hexPts(cx, cy, R - 5, false));
              const tip = `Módulo ${String(m.n).padStart(2, '0')} · ${m.title}: ${done}/${m.lessons.length} lições${quiz !== null ? ` · quiz ${quiz}%` : ' · clique para abrir'}`;
              const fillHex = isAct ? c : complete ? PAL.lime : PAL.card;
              const fillOp = isAct ? 0.22 : complete ? 0.14 : 0.96;
              const strokeCol = complete && !isAct ? PAL.lime : c;
              const sw = isAct ? 2.5 : 1.4;
              const numTxt = String(m.n).padStart(2, '0');
              const href = `/modulos/${m.id}`;

              return (
                <a
                  key={m.id}
                  href={href}
                  className={`hx-tile${isAct ? ' active' : ''}${complete ? ' done' : ''}`}
                  aria-label={`M${numTxt} ${meta.s} · Abrir Módulo ${m.n}: ${m.title}`}
                  style={{ '--hx-c': c } as CSSProperties}
                  onMouseEnter={() => {
                    setStatusTip(tip);
                  }}
                  onFocus={() => {
                    setStatusTip(tip);
                  }}
                  onMouseLeave={() => {
                    setStatusTip(null);
                  }}
                  onBlur={() => {
                    setStatusTip(null);
                  }}
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                    e.preventDefault();
                    router.push(href);
                  }}
                >
                  <g className="hx-inner">
                    <polygon
                      className="hx-depth"
                      points={backPts}
                      fill={c}
                      fillOpacity={isAct ? 0.44 : 0.19}
                      stroke={c}
                      strokeOpacity={isAct ? 0.85 : 0.36}
                      strokeWidth={0.9}
                      strokeLinejoin="round"
                    />
                    {isAct ? (
                      <polygon
                        points={topPts}
                        fill={c}
                        fillOpacity={0.18}
                        filter={`url(#${glowId})`}
                      />
                    ) : null}
                    <polygon
                      className="hx-face"
                      points={topPts}
                      fill={fillHex}
                      fillOpacity={fillOp}
                      stroke={strokeCol}
                      strokeWidth={sw}
                      strokeLinejoin="round"
                    />
                    <polygon
                      points={innerPts}
                      fill="none"
                      stroke={c}
                      strokeOpacity={isAct ? 0.48 : 0.18}
                      strokeWidth={0.8}
                    />
                    <text
                      x={cx.toFixed(1)}
                      y={(cy - 21).toFixed(1)}
                      textAnchor="middle"
                      className="hx-num"
                    >
                      M{numTxt}
                    </text>{' '}
                    <g
                      transform={`translate(${(cx - 11.5).toFixed(1)},${(cy - 16).toFixed(1)}) scale(0.96)`}
                      fill="none"
                      stroke={isAct ? '#ffffff' : c}
                      strokeWidth={1.75}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="hx-ic"
                    >
                      <ModuleIconPaths id={m.id} />
                    </g>{' '}
                    <text
                      x={cx.toFixed(1)}
                      y={(cy + 19.5).toFixed(1)}
                      textAnchor="middle"
                      className="hx-lbl"
                    >
                      {meta.s}
                    </text>
                    {complete ? (
                      <g transform={`translate(${(cx + 21).toFixed(1)},${(cy - 22).toFixed(1)})`}>
                        <circle r={7.5} fill={PAL.lime} stroke={PAL.deep} strokeWidth={1.4} />
                        <path
                          d="M-3 0.2l2 2 4-4.2"
                          fill="none"
                          stroke="#06131c"
                          strokeWidth={1.8}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </g>
                    ) : null}
                  </g>
                </a>
              );
            })}
          </g>
        </svg>
      </div>
      <div className="hx-status" aria-live="polite">
        <span className="iv-dot" />
        <span className="hx-status-t">{statusTip ?? defaultMsg}</span>
      </div>
    </div>
  );
}
