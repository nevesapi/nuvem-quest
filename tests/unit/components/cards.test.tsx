import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { BackupBox } from '@/components/cards/BackupBox';
import { Flashcard } from '@/components/cards/Flashcard';
import { FlashcardDeck } from '@/components/cards/FlashcardDeck';
import { ServicesCatalog } from '@/components/cards/ServicesCatalog';
import { StudyPlan } from '@/components/cards/StudyPlan';
import { blankState, exportBackup } from '@/lib/state';

import { renderWithApp } from './render';

describe('Flashcard', () => {
  it('vira por clique e por teclado e aciona avaliação', async () => {
    const user = userEvent.setup();
    const onFlip = vi.fn();
    const onRate = vi.fn();

    const { rerender } = renderWithApp(
      <Flashcard
        term="Amazon S3"
        definition="Armazenamento de objetos."
        box={0}
        flipped={false}
        onFlip={onFlip}
        onRate={onRate}
      />,
    );

    const cardBtn = screen.getByRole('button', { name: /Virar cartão: Amazon S3/ });
    cardBtn.focus();
    await user.keyboard('{Enter}');
    expect(onFlip).toHaveBeenCalledTimes(1);

    await user.click(cardBtn);
    expect(onFlip).toHaveBeenCalledTimes(2);

    rerender(
      <Flashcard
        term="Amazon S3"
        definition="Armazenamento de objetos."
        box={1}
        flipped
        onFlip={onFlip}
        onRate={onRate}
      />,
    );

    await user.click(screen.getByRole('button', { name: 'Acertei' }));
    expect(onRate).toHaveBeenCalledWith(true, expect.anything());
  });
});

describe('FlashcardDeck', () => {
  it('filtra, vira e avalia cartões atualizando o progresso', async () => {
    const user = userEvent.setup();
    const { store } = renderWithApp(<FlashcardDeck />);

    expect(screen.getByRole('heading', { name: 'Cartões de estudo' })).toBeInTheDocument();
    await user.selectOptions(screen.getByLabelText('Filtrar cartões'), 'm1');
    await user.click(screen.getByRole('button', { name: /Virar cartão/ }));
    await user.click(screen.getByRole('button', { name: 'Acertei' }));
    expect(Object.keys(store.getSnapshot().cards).length).toBeGreaterThan(0);
  });
});

describe('ServicesCatalog', () => {
  it('lista os 114 serviços e filtra por busca e categoria', async () => {
    const user = userEvent.setup();
    renderWithApp(<ServicesCatalog />);

    expect(screen.getByText('114 de 114 serviços')).toBeInTheDocument();
    await user.type(screen.getByLabelText('Buscar serviço'), 'DynamoDB');
    expect(screen.getByText('Amazon DynamoDB')).toBeInTheDocument();

    await user.clear(screen.getByLabelText('Buscar serviço'));
    await user.selectOptions(screen.getByLabelText('Filtrar por categoria'), 'Custos');
    expect(screen.getByText(/de 114 serviços/)).toBeInTheDocument();
  });
});

describe('BackupBox e StudyPlan', () => {
  it('exporta e importa código NQ1 válido e rejeita código inválido', async () => {
    const user = userEvent.setup();
    const { store } = renderWithApp(<BackupBox />, { xp: 120, got: { 'les-m1-l1': 15 } });

    await user.click(screen.getByRole('button', { name: 'Exportar código' }));
    const ta = screen.getByLabelText<HTMLTextAreaElement>('Código do progresso');
    expect(ta.value.startsWith('NQ1:')).toBe(true);

    // Código inválido
    await user.clear(ta);
    await user.type(ta, 'invalido');
    await user.click(screen.getByRole('button', { name: 'Importar código' }));
    expect(screen.getByText(/Código inválido/)).toBeInTheDocument();

    // Código válido
    const valid = exportBackup({ ...blankState(), xp: 500, got: { k: 500 } });
    await user.clear(ta);
    await user.type(ta, valid);
    await user.click(screen.getByRole('button', { name: 'Importar código' }));
    expect(store.getSnapshot().xp).toBe(500);
  });

  it('renderiza as 6 semanas do plano de estudo', () => {
    renderWithApp(<StudyPlan />, { start: Date.now() });
    expect(screen.getByRole('heading', { name: 'Plano de 6 semanas' })).toBeInTheDocument();
    expect(screen.getByText('você está aqui')).toBeInTheDocument();
  });
});
