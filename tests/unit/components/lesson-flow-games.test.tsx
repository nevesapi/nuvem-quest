import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import { AnimatedFlow } from '@/components/flow/AnimatedFlow';
import { LessonGame } from '@/components/games/LessonGame';
import { BlockRenderer } from '@/components/lesson/BlockRenderer';
import { FormattedText } from '@/components/lesson/FormattedText';
import { LessonView } from '@/components/lesson/LessonView';
import { ModuleQuizView } from '@/components/lesson/ModuleQuizView';
import { ModuleView } from '@/components/lesson/ModuleView';
import { modules, type Flow } from '@/content';

import { renderWithApp } from './render';

describe('FormattedText e BlockRenderer', () => {
  it('converte negrito, código e quebra de linha sem HTML inseguro', () => {
    const { container } = renderWithApp(
      <FormattedText text={'**AWS** usa `EC2`\nnova linha <script>alert(1)</script>'} />,
    );
    expect(container.querySelector('strong')).toHaveTextContent('AWS');
    expect(container.querySelector('code')).toHaveTextContent('EC2');
    expect(container.querySelector('script')).toBeNull();
  });

  it('renderiza todos os tipos de bloco de uma lição', () => {
    const m1 = modules[0];
    const l1 = m1?.lessons[0];
    if (!l1) throw new Error('m1-l1 ausente');
    renderWithApp(<BlockRenderer blocks={l1.blocks} />);
    expect(screen.getByText(/Três modelos de implantação/)).toBeInTheDocument();
  });
});

describe('AnimatedFlow', () => {
  const sampleFlow: Flow = {
    title: 'Teste',
    h: 200,
    w: 400,
    groups: [{ l: 'VPC', x: 10, y: 10, w: 380, h: 180 }],
    nodes: [
      { id: 'a', l: 'Cliente', k: 'user', x: 90, y: 100 },
      { id: 'b', l: 'Servidor', s: 'EC2', k: 'ec2', x: 300, y: 100 },
    ],
    links: [['a', 'b']],
    steps: [
      { t: 'Passo **um**', on: ['a'], grp: [0] },
      { t: 'Passo **dois**', on: ['a', 'b'], go: [['a', 'b', 'req']] },
    ],
  };

  it('avança, volta, reinicia e concede 10 XP no último passo', async () => {
    const user = userEvent.setup();
    const { store } = renderWithApp(<AnimatedFlow flow={sampleFlow} flowKey="t-1" />);

    expect(screen.getByText('0 / 2')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Próximo passo' }));
    expect(screen.getByText('1 / 2')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Próximo passo' }));
    expect(screen.getByText('2 / 2')).toBeInTheDocument();
    expect(store.getSnapshot().xp).toBe(10);

    await user.click(screen.getByRole('button', { name: 'Passo anterior' }));
    expect(screen.getByText('1 / 2')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Reiniciar' }));
    expect(screen.getByText('0 / 2')).toBeInTheDocument();
  });
});

describe('LessonGame', () => {
  it('completa jogo classify e concede XP + bônus perfeito', async () => {
    const user = userEvent.setup();
    const { store } = renderWithApp(
      <LessonGame
        game={{
          t: 'classify',
          title: 'Classificar',
          buckets: ['Nuvem', 'Local'],
          items: [
            ['EC2', 0],
            ['Rack próprio', 1],
          ],
        }}
        gameKey="g-c"
      />,
    );

    await user.click(screen.getByRole('button', { name: 'EC2' }));
    await user.click(screen.getByRole('button', { name: 'Grupo Nuvem' }));
    await user.click(screen.getByRole('button', { name: 'Rack próprio' }));
    await user.click(screen.getByRole('button', { name: 'Grupo Local' }));

    expect(screen.getByText(/Rodada perfeita/)).toBeInTheDocument();
    expect(store.getSnapshot().xp).toBe(30);
  });

  it('completa jogo match e jogo order', async () => {
    const user = userEvent.setup();
    const { unmount, store } = renderWithApp(
      <LessonGame
        game={{
          t: 'match',
          title: 'Combinar',
          pairs: [
            ['S3', 'Objetos'],
            ['EBS', 'Blocos'],
          ],
        }}
        gameKey="g-m"
      />,
    );

    await user.click(screen.getByRole('button', { name: 'S3' }));
    await user.click(screen.getByRole('button', { name: 'Objetos' }));
    await user.click(screen.getByRole('button', { name: 'EBS' }));
    await user.click(screen.getByRole('button', { name: 'Blocos' }));
    expect(store.getSnapshot().xp).toBe(30);
    unmount();

    const r2 = renderWithApp(
      <LessonGame
        game={{
          t: 'order',
          title: 'Ordenar',
          items: ['Primeiro', 'Segundo'],
        }}
        gameKey="g-o"
      />,
    );
    await user.click(screen.getByRole('button', { name: 'Primeiro' }));
    await user.click(screen.getByRole('button', { name: 'Segundo' }));
    expect(r2.store.getSnapshot().xp).toBe(30);
  });
});

describe('ModuleView, LessonView e ModuleQuizView', () => {
  it('renderiza módulo, conclui lição ganhando 15 XP e abre quiz do módulo', async () => {
    const user = userEvent.setup();
    const m1 = modules[0];
    const l1 = m1?.lessons[0];
    if (!m1 || !l1) throw new Error('m1 ausente');

    const { unmount } = renderWithApp(<ModuleView mod={m1} />);
    expect(screen.getByRole('heading', { name: /1\. Introdução à nuvem/ })).toBeInTheDocument();
    unmount();

    const r2 = renderWithApp(<LessonView mod={m1} lesson={l1} index={0} />);
    await user.click(screen.getByRole('button', { name: /Concluir lição/ }));
    expect(r2.store.getSnapshot().xp).toBe(15);
    expect(r2.store.getSnapshot().lessons['m1-l1']).toBe(1);
    r2.unmount();

    renderWithApp(<ModuleQuizView mod={m1} />);
    expect(screen.getByRole('heading', { name: 'Quiz do módulo 1' })).toBeInTheDocument();
  });
});
