import Link from 'next/link';

import { LEGAL_DOCS, LEGAL_SLUGS, LEGAL_UPDATED, type LegalSlug } from '@/content/legal';

import { Breadcrumbs } from './Breadcrumbs';

export function LegalPage({ slug }: { slug: LegalSlug }) {
  const doc = LEGAL_DOCS[slug];
  const others = LEGAL_SLUGS.filter((s) => s !== slug);

  return (
    <>
      <Breadcrumbs items={[{ label: 'Início', href: '/' }, { label: doc.title }]} />
      <h1>{doc.title}</h1>
      <div className="prose legal">
        {doc.sections.map(([heading, body]) => (
          <section key={heading}>
            <h2>{heading}</h2>
            <p>{body}</p>
          </section>
        ))}
        <p className="tag">Última atualização: {LEGAL_UPDATED}</p>
      </div>
      <div className="row" style={{ marginTop: 20 }}>
        {others.map((otherSlug) => (
          <Link key={otherSlug} className="btn sm" href={`/${otherSlug}`}>
            {LEGAL_DOCS[otherSlug].title}
          </Link>
        ))}
      </div>
    </>
  );
}
