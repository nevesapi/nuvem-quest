import { Fragment, type ReactNode } from 'react';

const TOKEN_RE = /\*\*(.+?)\*\*|`(.+?)`|\n/g;

/** Renderiza `**negrito**`, `` `código` `` e quebras de linha em JSX puro, sem `dangerouslySetInnerHTML`. */
export function FormattedText({ text }: { text: string }): ReactNode {
  const parts: ReactNode[] = [];
  let lastIndex = 0;
  let key = 0;

  for (const match of text.matchAll(TOKEN_RE)) {
    const start = match.index;
    if (start > lastIndex) {
      parts.push(<Fragment key={key++}>{text.slice(lastIndex, start)}</Fragment>);
    }
    const [full, bold, code] = match;
    if (bold !== undefined) {
      parts.push(<strong key={key++}>{bold}</strong>);
    } else if (code !== undefined) {
      parts.push(<code key={key++}>{code}</code>);
    } else {
      parts.push(<br key={key++} />);
    }
    lastIndex = start + full.length;
  }

  if (lastIndex < text.length) {
    parts.push(<Fragment key={key++}>{text.slice(lastIndex)}</Fragment>);
  }

  return parts;
}
