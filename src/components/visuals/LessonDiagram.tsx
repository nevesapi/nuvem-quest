'use client';

import { useCallback, useId, useMemo, useState } from 'react';

import { DIAGRAM_BUILDERS, TRUE_ISO_DIAGRAMS } from './diagrams';

function cleanCaption(cap: string): string {
  if (!cap) return '';
  return cap
    .replace(/^Figura do curso:\s*/i, '')
    .replace(/^O diagrama do curso:\s*/i, '')
    .replace(/^./, (ch) => ch.toUpperCase());
}

const DEFAULT_HINT = 'Passe o mouse ou clique em um bloco para ver detalhes.';

export function LessonDiagram({ src, cap }: { src: string; cap: string }) {
  const uid = useId().replace(/:/g, '');
  const [activeTip, setActiveTip] = useState<string | null>(null);
  const cleaned = cleanCaption(cap);

  const onSelect = useCallback((tip: string) => {
    setActiveTip(tip);
  }, []);

  const onReset = useCallback(() => {
    setActiveTip(null);
  }, []);

  const callbacks = useMemo(
    () => ({ activeTip, onSelect, onReset }),
    [activeTip, onReset, onSelect],
  );

  const builder = DIAGRAM_BUILDERS[src];
  if (!builder) {
    return (
      <div className="callout tip">
        <span className="tag">Diagrama</span>
        <p>{cleaned}</p>
      </div>
    );
  }

  const ariaLabel = `Diagrama interativo: ${cleaned || 'arquitetura na nuvem'}. Use Tab para percorrer os blocos.`;

  return (
    <figure className="iv-fig">
      <div className="iv-card">
        <div className="iv-badge-row">
          <span className="iv-pill">
            {TRUE_ISO_DIAGRAMS.has(src) ? 'ISOMÉTRICO 3D' : 'DIAGRAMA 3D'}
          </span>
          {cleaned ? <span className="iv-cap-inline">{cleaned}</span> : null}
        </div>
        <div className="iv-stage">{builder({ uid, ariaLabel, callbacks })}</div>
        <div className="iv-tip" aria-live="polite">
          <span className="iv-dot" />
          <span className="iv-tip-t">{activeTip ?? DEFAULT_HINT}</span>
        </div>
      </div>
    </figure>
  );
}
