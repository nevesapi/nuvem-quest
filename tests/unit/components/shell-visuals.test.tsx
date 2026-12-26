import { fireEvent, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import { HomeView } from '@/components/cards/HomeView';
import { Footer } from '@/components/shell/Footer';
import { LegalPage } from '@/components/shell/LegalPage';
import { Sidebar } from '@/components/shell/Sidebar';
import { ThemeToggle } from '@/components/shell/ThemeToggle';
import { DIAGRAM_BUILDERS } from '@/components/visuals/diagrams';
import { HomeScene } from '@/components/visuals/HomeScene';
import { Honeycomb, colsForWidth } from '@/components/visuals/Honeycomb';
import { LessonDiagram } from '@/components/visuals/LessonDiagram';
import { LEGAL_SLUGS } from '@/content/legal';
import { STORAGE_KEY } from '@/lib/state';

import { renderWithApp } from './render';

describe('ThemeToggle', () => {
  it('alterna tema claro/escuro e persiste no storage', async () => {
    const user = userEvent.setup();
    const { storage } = renderWithApp(<ThemeToggle />);

    const btn = screen.getByRole('button', { name: /Alternar para o tema/ });
    expect(btn).toHaveTextContent('Escuro');

    await user.click(btn);
    expect(btn).toHaveTextContent('Claro');
    expect(document.documentElement.dataset.theme).toBe('light');
    expect(JSON.parse(storage.dados[STORAGE_KEY] ?? '{}')).toMatchObject({ theme: 'light' });

    await user.click(btn);
    expect(btn).toHaveTextContent('Escuro');
    expect(document.documentElement.dataset.theme).toBe('dark');
  });
});

describe('Páginas legais e rodapé', () => {
  it.each(LEGAL_SLUGS)('renderiza a página legal %s', (slug) => {
    renderWithApp(<LegalPage slug={slug} />);
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
  });

  it('privacidade e cookies citam fontes próprias e Vercel', () => {
    const { unmount } = renderWithApp(<LegalPage slug="privacidade" />);
    expect(screen.getByText(/Vercel/)).toBeInTheDocument();
    expect(screen.getByText(/hospedadas no próprio site/)).toBeInTheDocument();
    unmount();

    renderWithApp(<LegalPage slug="cookies" />);
    expect(screen.getByText(/hospedadas no próprio site/)).toBeInTheDocument();
    expect(screen.getByText(/Vercel/)).toBeInTheDocument();
  });

  it('rodapé contém direitos autorais e os 4 links legais', () => {
    renderWithApp(<Footer />);
    expect(screen.getByText(/© 2026 Nuvem Quest/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Termos de uso' })).toHaveAttribute('href', '/termos');
    expect(screen.getByRole('link', { name: 'Política de privacidade' })).toHaveAttribute(
      'href',
      '/privacidade',
    );
    expect(screen.getByRole('link', { name: 'Política de cookies' })).toHaveAttribute(
      'href',
      '/cookies',
    );
    expect(screen.getByRole('link', { name: 'Aviso legal' })).toHaveAttribute('href', '/aviso');
  });
});

describe('Honeycomb e diagramas SVG', () => {
  it('muda de colunas conforme a largura (7, 5 e 4)', () => {
    expect(colsForWidth(800)).toBe(7);
    expect(colsForWidth(520)).toBe(5);
    expect(colsForWidth(360)).toBe(4);
  });

  it('renderiza os 13 módulos na colmeia e atualiza status no foco', () => {
    const { container } = renderWithApp(<Honeycomb activeId="m2" initialCols={4} />);
    expect(container.querySelector('[data-cols="4"]')).toBeInTheDocument();
    const tiles = container.querySelectorAll('.hx-tile');
    expect(tiles).toHaveLength(13);

    const first = tiles[0];
    if (first) fireEvent.focus(first);
    expect(screen.getByText(/Módulo 01/)).toBeInTheDocument();
  });

  it('renderiza todos os 18 diagramas e responde ao teclado nos blocos', () => {
    for (const src of Object.keys(DIAGRAM_BUILDERS)) {
      const { unmount, container } = renderWithApp(
        <LessonDiagram src={src} cap={`Figura do curso: ${src}`} />,
      );
      const svg = container.querySelector('svg');
      expect(svg).toBeInTheDocument();
      const firstNode = container.querySelector<SVGGElement>('.iv-node');
      expect(firstNode).not.toBeNull();
      if (firstNode) fireEvent.keyDown(firstNode, { key: 'Enter' });
      expect(firstNode).toHaveAttribute('aria-pressed', 'true');
      unmount();
    }
  });

  it('renderiza fallback para diagrama desconhecido e cena da home', () => {
    renderWithApp(
      <>
        <LessonDiagram src="desconhecido.png" cap="Exemplo" />
        <HomeScene />
      </>,
    );
    expect(screen.getByText('Exemplo')).toBeInTheDocument();
  });
});

describe('Sidebar e HomeView', () => {
  it('expande módulo na sidebar e renderiza a home', async () => {
    const user = userEvent.setup();
    renderWithApp(
      <>
        <Sidebar />
        <HomeView />
      </>,
    );

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Estude praticando/);
    const mod1Btn = screen.getByRole('button', { name: /Introdução à nuvem/ });
    await user.click(mod1Btn);
    expect(mod1Btn).toHaveAttribute('aria-expanded', 'true');
  });
});
