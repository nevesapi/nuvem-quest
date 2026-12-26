import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { Quiz, type QuizQuestion } from '@/components/quiz/Quiz';

import { renderWithApp } from './render';

const QUESTIONS: readonly QuizQuestion[] = [
  {
    key: 't-q0',
    q: 'Qual serviço oferece servidores virtuais?',
    o: ['Amazon EC2', 'Amazon S3', 'Amazon RDS', 'AWS IAM'],
    a: 0,
    e: 'O **Amazon EC2** oferece instâncias virtuais sob demanda.',
    fix: true,
  },
  {
    key: 't-q1',
    q: 'Selecione DUAS opções de armazenamento.',
    o: ['Amazon S3', 'Amazon EBS', 'Amazon Route 53', 'AWS Shield'],
    a: [0, 1],
    e: '**S3** (objetos) e **EBS** (blocos) são serviços de armazenamento.',
    fix: true,
  },
];

describe('Quiz', () => {
  it('mostra Resposta correta e Por quê ao acertar', async () => {
    const user = userEvent.setup();
    renderWithApp(<Quiz questions={QUESTIONS} xpKey="test" pts={10} />);

    await user.click(screen.getByRole('button', { name: /Amazon EC2/ }));
    expect(screen.getByText('✓ Correto')).toBeInTheDocument();
    expect(screen.getByText('Resposta correta')).toBeInTheDocument();
    expect(screen.getByText('Por quê')).toBeInTheDocument();
    expect(screen.queryByText('Você marcou')).not.toBeInTheDocument();
  });

  it('mostra Incorreto, Resposta correta, Você marcou e Por quê ao errar e permite refazer só os erros', async () => {
    const user = userEvent.setup();
    const onFinish = vi.fn();
    renderWithApp(<Quiz questions={QUESTIONS} onFinish={onFinish} />);

    // Erra a primeira questão
    await user.click(screen.getByRole('button', { name: /Amazon S3/ }));
    expect(screen.getByText('✕ Incorreto')).toBeInTheDocument();
    expect(screen.getByText('Resposta correta')).toBeInTheDocument();
    expect(screen.getByText('Você marcou')).toBeInTheDocument();
    expect(screen.getByText('Por quê')).toBeInTheDocument();

    // Avança para a questão multi-escolha
    await user.click(screen.getByRole('button', { name: 'Próxima' }));
    const confirmBtn = screen.getByRole('button', { name: 'Confirmar resposta' });
    expect(confirmBtn).toBeDisabled();

    // Seleciona só 1: continua desabilitado
    await user.click(screen.getByRole('button', { name: /Amazon S3/ }));
    expect(confirmBtn).toBeDisabled();

    // Seleciona a 2ª: habilita
    await user.click(screen.getByRole('button', { name: /Amazon EBS/ }));
    expect(confirmBtn).toBeEnabled();

    await user.click(confirmBtn);
    expect(screen.getByText('✓ Correto')).toBeInTheDocument();
    expect(screen.getByText('Respostas corretas')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Ver resultado' }));
    expect(screen.getByText('50%')).toBeInTheDocument();
    expect(onFinish).toHaveBeenCalledWith(expect.objectContaining({ right: 1, total: 2, pct: 50 }));

    // Refazer só os erros
    await user.click(screen.getByRole('button', { name: /Refazer só os erros \(1\)/ }));
    expect(screen.getByText('Revisão 1 de 1')).toBeInTheDocument();
  });
});
