'use client';

import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';

import { FormattedText } from '@/components/lesson/FormattedText';
import { useAppActions } from '@/components/shell/AppProvider';

import { FlowIcon } from './FlowIcon';

import type { Flow, FlowNode, FlowNodeKind } from '@/content';

const NW = 108;
const NH = 64;
const DEPTH_LAYERS: readonly (readonly [number, number, number])[] = [
  [6, 7.5, 0.34],
  [4, 5, 0.24],
  [2, 2.5, 0.16],
];

function categoryOf(kind: FlowNodeKind): string {
  switch (kind) {
    case 'ec2':
    case 'server':
    case 'fn':
    case 'gear':
      return 'compute';
    case 'db':
    case 'router':
    case 'lb':
    case 'globe':
    case 'lock':
    case 'shield':
    case 'key':
      return 'network';
    case 'bucket':
    case 'box':
    case 'cloud':
      return 'storage';
    default:
      return 'default';
  }
}

interface PacketPos {
  readonly key: string;
  readonly x: number;
  readonly y: number;
  readonly label?: string;
}

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export function AnimatedFlow({ flow, flowKey }: { flow: Flow; flowKey: string }) {
  const { awardXp } = useAppActions();
  const uid = useId().replace(/:/g, '');
  const gId = `ig-${uid}`;
  const pId = `ip-${uid}`;

  const W = flow.w ?? 640;
  const H = flow.h || 270;

  const nodeMap = useMemo(() => {
    const map = new Map<string, FlowNode>();
    for (const n of flow.nodes) map.set(n.id, n);
    return map;
  }, [flow.nodes]);

  const [stepIndex, setStepIndex] = useState(-1);
  const [playing, setPlaying] = useState(false);
  const [packets, setPackets] = useState<readonly PacketPos[]>([]);
  const rafRef = useRef<number | null>(null);

  const currentStep = stepIndex >= 0 ? flow.steps[stepIndex] : undefined;

  const goToStep = useCallback(
    (nextIdx: number) => {
      const clamped = Math.max(-1, Math.min(flow.steps.length - 1, nextIdx));
      setStepIndex(clamped);
      if (clamped === flow.steps.length - 1) {
        setPlaying(false);
        awardXp(`flow-${flowKey}`, 10, 'fluxo concluído');
      }
    },
    [awardXp, flow.steps.length, flowKey],
  );

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      setStepIndex((prev) => {
        const next = prev + 1;
        if (next >= flow.steps.length - 1) {
          setPlaying(false);
          awardXp(`flow-${flowKey}`, 10, 'fluxo concluído');
          return flow.steps.length - 1;
        }
        return next;
      });
    }, 3200);
    return () => {
      clearInterval(id);
    };
  }, [awardXp, flow.steps.length, flowKey, playing]);

  useEffect(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    const moves = currentStep?.go;
    if (!moves || moves.length === 0) {
      return;
    }

    const validMoves = moves.flatMap(([fromId, toId, label], i) => {
      const a = nodeMap.get(fromId);
      const b = nodeMap.get(toId);
      if (!a || !b) return [];
      return [{ key: `${stepIndex}-${i}-${fromId}-${toId}`, a, b, label }];
    });

    if (prefersReducedMotion()) {
      const id = requestAnimationFrame(() => {
        setPackets(validMoves.map((m) => ({ key: m.key, x: m.b.x, y: m.b.y, label: m.label })));
      });
      rafRef.current = id;
      return () => {
        cancelAnimationFrame(id);
      };
    }

    const dur = 900;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / dur);
      const ease = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      setPackets(
        validMoves.map((m) => ({
          key: m.key,
          x: m.a.x + (m.b.x - m.a.x) * ease,
          y: m.a.y + (m.b.y - m.a.y) * ease,
          label: m.label,
        })),
      );
      if (p < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
      }
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [currentStep, nodeMap, stepIndex]);

  const activeGroups = useMemo(() => new Set(currentStep?.grp ?? []), [currentStep]);
  const activeNodes = useMemo(() => new Set(currentStep?.on ?? []), [currentStep]);
  const badNodes = useMemo(() => new Set(currentStep?.bad ?? []), [currentStep]);
  const activeLinks = useMemo(() => {
    const s = new Set<string>();
    for (const [a, b] of currentStep?.go ?? []) {
      s.add(`${a}>${b}`);
      s.add(`${b}>${a}`);
    }
    return s;
  }, [currentStep]);

  const visiblePackets = currentStep?.go?.length ? packets : [];

  const handleTogglePlay = () => {
    if (playing) {
      setPlaying(false);
      return;
    }
    const startFrom = stepIndex >= flow.steps.length - 1 ? 0 : stepIndex + 1;
    goToStep(startFrom);
    if (startFrom < flow.steps.length - 1) setPlaying(true);
  };

  return (
    <div className="card flow">
      <div className="fl-stage">
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Diagrama animado: ${flow.title}`}>
          <defs>
            <linearGradient id={gId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4ade80" />
              <stop offset="52%" stopColor="#22d3ee" />
              <stop offset="100%" stopColor="#2563eb" />
            </linearGradient>
            <pattern id={pId} width="24" height="24" patternUnits="userSpaceOnUse">
              <path
                d="M 24 0 L 0 0 0 24"
                fill="none"
                stroke="rgba(34,211,238,0.09)"
                strokeWidth="0.8"
              />
            </pattern>
          </defs>

          <rect
            x={4}
            y={4}
            width={W - 8}
            height={H - 8}
            rx={16}
            fill={`url(#${pId})`}
            stroke="rgba(34,211,238,0.14)"
            strokeWidth={1}
          />

          {(flow.groups ?? []).map((grp, idx) => {
            const on = activeGroups.has(idx);
            return (
              <g key={`${grp.l}-${idx}`}>
                <rect
                  x={grp.x}
                  y={grp.y}
                  width={grp.w}
                  height={grp.h}
                  rx={12}
                  className={`fl-grp${on ? ' on' : ''}`}
                />
                <text x={grp.x + 10} y={grp.y + 15} className={`fl-gl${on ? ' on' : ''}`}>
                  {grp.l}
                </text>
              </g>
            );
          })}

          {flow.links.map(([aId, bId], idx) => {
            const a = nodeMap.get(aId);
            const b = nodeMap.get(bId);
            if (!a || !b) return null;
            const on = activeLinks.has(`${aId}>${bId}`);
            return (
              <line
                key={`${aId}-${bId}-${idx}`}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                className={`fl-l${on ? ' on' : ''}`}
              />
            );
          })}

          {flow.nodes.map((n) => {
            const cat = categoryOf(n.k);
            const on = activeNodes.has(n.id);
            const bad = badNodes.has(n.id);
            const cls = `fl-n${on ? ' on' : ''}${bad ? ' bad' : ''}`;
            return (
              <g
                key={n.id}
                className={cls}
                data-cat={cat}
                transform={`translate(${n.x - NW / 2},${n.y - NH / 2})`}
              >
                {DEPTH_LAYERS.map(([ox, oy, op], i) => (
                  <rect
                    key={i}
                    className="fl-iso-base"
                    x={ox}
                    y={oy}
                    width={NW}
                    height={NH}
                    rx={14}
                    fillOpacity={op}
                  />
                ))}
                <rect
                  className="box"
                  width={NW}
                  height={NH}
                  rx={14}
                  style={cat === 'default' ? { stroke: `url(#${gId})` } : undefined}
                />
                <g
                  className="ic"
                  transform={`translate(${NW / 2 - 11},6) scale(.92)`}
                  aria-hidden="true"
                >
                  <FlowIcon kind={n.k} />
                </g>
                <text x={NW / 2} y={43}>
                  {n.l}
                </text>
                {n.s ? (
                  <text x={NW / 2} y={55} className="s">
                    {n.s}
                  </text>
                ) : null}
              </g>
            );
          })}

          <g aria-hidden="true">
            {visiblePackets.map((pk) => (
              <g key={pk.key}>
                <circle r={7} className="pk" cx={pk.x} cy={pk.y} />
                {pk.label ? (
                  <text className="pk-t" x={pk.x} y={pk.y - 12}>
                    {pk.label}
                  </text>
                ) : null}
              </g>
            ))}
          </g>
        </svg>
      </div>

      <div
        className="ctrl"
        role="toolbar"
        aria-label={`Controles do fluxograma: ${flow.title}`}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') {
            setPlaying(false);
            goToStep(stepIndex + 1);
          } else if (e.key === 'ArrowLeft') {
            setPlaying(false);
            goToStep(stepIndex - 1);
          }
        }}
      >
        <button
          className="btn sm"
          type="button"
          aria-label="Passo anterior"
          disabled={stepIndex < 0}
          onClick={() => {
            setPlaying(false);
            goToStep(stepIndex - 1);
          }}
        >
          ◀
        </button>
        <button className="btn sm pri" type="button" onClick={handleTogglePlay}>
          {playing ? 'Pausar' : 'Reproduzir'}
        </button>
        <button
          className="btn sm"
          type="button"
          aria-label="Próximo passo"
          disabled={stepIndex >= flow.steps.length - 1}
          onClick={() => {
            setPlaying(false);
            goToStep(stepIndex + 1);
          }}
        >
          ▶
        </button>
        <button
          className="btn sm ghost"
          type="button"
          onClick={() => {
            setPlaying(false);
            goToStep(-1);
          }}
        >
          Reiniciar
        </button>
        <span className="tag">
          {stepIndex + 1} / {flow.steps.length}
        </span>
      </div>

      <div className="cap" aria-live="polite">
        {currentStep ? (
          <>
            <b>{stepIndex + 1}</b>
            <FormattedText text={currentStep.t} />
          </>
        ) : (
          <>
            <b>0</b>
            Pressione <strong>Reproduzir</strong> ou avance passo a passo.
          </>
        )}
      </div>
    </div>
  );
}
