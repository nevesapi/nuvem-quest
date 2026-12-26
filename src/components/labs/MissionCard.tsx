import { FormattedText } from '@/components/lesson/FormattedText';

export function MissionCard({
  title,
  items,
  done,
}: {
  title: string;
  items: readonly string[];
  done: readonly boolean[];
}) {
  return (
    <div className="callout exam">
      <span className="tag">{title}</span>
      <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 6 }}>
        {items.map((text, i) => {
          const isDone = Boolean(done[i]);
          return (
            <li key={text} style={{ display: 'flex', gap: 8, opacity: isDone ? 0.6 : 1 }}>
              <span className="mono">{isDone ? '[x]' : '[ ]'}</span>
              <span>
                <FormattedText text={text} />
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
