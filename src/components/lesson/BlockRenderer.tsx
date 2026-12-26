import { LessonDiagram } from '@/components/visuals/LessonDiagram';

import { FormattedText } from './FormattedText';

import type { Block } from '@/content';

const CALLOUT_LABELS = {
  tip: 'Analogia',
  exam: 'Cai na prova',
  warn: 'Atenção',
} as const;

export function BlockRenderer({ blocks }: { blocks: readonly Block[] }) {
  return (
    <div className="prose">
      {blocks.map((block, index) => {
        if (typeof block === 'string') {
          if (block.startsWith('### ')) {
            return (
              <h3 key={index} style={{ marginTop: '1.2em' }}>
                {block.slice(4)}
              </h3>
            );
          }
          return (
            <p key={index}>
              <FormattedText text={block} />
            </p>
          );
        }

        switch (block.t) {
          case 'ul':
            return (
              <ul key={index}>
                {block.items.map((item, j) => (
                  <li key={j}>
                    <FormattedText text={item} />
                  </li>
                ))}
              </ul>
            );
          case 'table':
            return (
              <div key={index} className="tbl">
                <table>
                  <thead>
                    <tr>
                      {block.head.map((col, j) => (
                        <th key={j} scope="col">
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row, r) => (
                      <tr key={r}>
                        {row.map((cell, c) => (
                          <td key={c}>
                            <FormattedText text={cell} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          case 'img':
            return <LessonDiagram key={index} src={block.src} cap={block.cap} />;
          case 'tip':
          case 'exam':
          case 'warn':
            return (
              <div key={index} className={`callout ${block.t}`}>
                <span className="tag">{CALLOUT_LABELS[block.t]}</span>
                <p>
                  <FormattedText text={block.x} />
                </p>
              </div>
            );
        }
      })}
    </div>
  );
}
