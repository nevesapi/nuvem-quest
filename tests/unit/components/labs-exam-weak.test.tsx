import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { Ec2Lab } from '@/components/labs/Ec2Lab';
import { IamLab } from '@/components/labs/IamLab';
import { LabRunner } from '@/components/labs/LabRunner';
import { LabsHub } from '@/components/labs/LabsHub';
import { S3Lab } from '@/components/labs/S3Lab';
import { ExamRunner } from '@/components/quiz/ExamRunner';
import { WeakTrainer } from '@/components/quiz/WeakTrainer';

import { renderWithApp } from './render';

describe('Laboratórios', () => {
  it('renderiza o hub com estados Não iniciado e Concluído', () => {
    renderWithApp(<LabsHub />, { labs: { ec2: 1 } });
    expect(screen.getByText('Concluído · refazer')).toBeInTheDocument();
    expect(screen.getAllByText('Não iniciado')).toHaveLength(2);
  });

  it('conclui o Lab EC2 (lançar, parar, encerrar)', async () => {
    const user = userEvent.setup();
    const onComplete = vi.fn();
    renderWithApp(<Ec2Lab onComplete={onComplete} />);

    await user.selectOptions(
      screen.getByLabelText('Grupo de segurança (firewall da instância)'),
      'me',
    );
    await user.click(screen.getByLabelText('HTTP (80) aberto para a internet'));
    await user.click(screen.getByRole('button', { name: 'Lançar instância' }));
    await user.click(screen.getByRole('button', { name: 'Parar' }));
    await user.click(screen.getByRole('button', { name: 'Encerrar' }));

    expect(onComplete).toHaveBeenCalledTimes(1);
  });

  it('conclui o Lab S3 (bucket privado, 3 objetos com Glacier, ciclo de vida)', async () => {
    const user = userEvent.setup();
    const onComplete = vi.fn();
    renderWithApp(<S3Lab onComplete={onComplete} />);

    await user.type(screen.getByLabelText('Nome do bucket'), 'meu-bucket-teste');
    await user.click(screen.getByRole('button', { name: 'Criar bucket' }));

    await user.click(screen.getByRole('button', { name: 'Enviar' }));
    await user.click(screen.getByRole('button', { name: 'Enviar' }));
    await user.selectOptions(
      screen.getByLabelText('Classe de armazenamento'),
      'Glacier Deep Archive',
    );
    await user.click(screen.getByRole('button', { name: 'Enviar' }));
    await user.click(screen.getByRole('button', { name: 'Criar regra' }));

    expect(onComplete).toHaveBeenCalledTimes(1);
  });

  it('conclui o Lab IAM ajustando recurso para privilégio mínimo', async () => {
    const user = userEvent.setup();
    const { store } = renderWithApp(<LabRunner labId="iam" />);

    await user.selectOptions(screen.getByLabelText('Recurso'), 'arn:aws:s3:::relatorios/*');
    expect(screen.getByText(/Missão cumprida/)).toBeInTheDocument();
    expect(store.getSnapshot().labs.iam).toBe(1);
    expect(store.getSnapshot().xp).toBe(40);
  });

  it('permite adicionar e remover instrução no Lab IAM', async () => {
    const user = userEvent.setup();
    renderWithApp(<IamLab onComplete={vi.fn()} />);

    await user.click(screen.getByRole('button', { name: 'Adicionar instrução' }));
    expect(screen.getByText('Instrução 2')).toBeInTheDocument();
    const removeBtns = screen.getAllByRole('button', { name: 'remover' });
    const first = removeBtns[0];
    if (first) await user.click(first);
    expect(screen.queryByText('Instrução 2')).not.toBeInTheDocument();
  });
});

describe('ExamRunner e WeakTrainer', () => {
  it('roda simulado de 20 questões, marca revisão, finaliza e exibe domínios', async () => {
    const user = userEvent.setup();
    const { store } = renderWithApp(<ExamRunner />);

    await user.click(screen.getByRole('button', { name: /20 questões/ }));
    expect(screen.getByText('Questão 1 de 20')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Finalizar simulado' })).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Marcar para revisar' }));
    expect(screen.getByRole('button', { name: 'Desmarcar revisão' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Encerrar agora' }));
    expect(screen.getByText('Resultado do simulado')).toBeInTheDocument();
    expect(screen.getByText('Por domínio')).toBeInTheDocument();
    expect(store.getSnapshot().exams).toHaveLength(1);
  });

  it('renderiza WeakTrainer com histórico e inicia treino adaptativo', async () => {
    const user = userEvent.setup();
    renderWithApp(<WeakTrainer />, {
      qstat: {
        bk0: { ok: 0, bad: 2, last: false, t: Date.now() },
        bk1: { ok: 0, bad: 2, last: false, t: Date.now() },
      },
    });

    expect(screen.getByRole('button', { name: /Treinar pontos fracos/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Refazer o que errei/ })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Treinar pontos fracos/ }));
    expect(screen.getByText(/Questão 1 de 15/)).toBeInTheDocument();
  });
});
