'use client';

import { useRef, useState } from 'react';

import { useAppActions, useAppState } from '@/components/shell/AppProvider';
import { exportBackup, importBackup } from '@/lib/state';

export function BackupBox() {
  const state = useAppState();
  const { store, toast } = useAppActions();
  const [code, setCode] = useState('');
  const [message, setMessage] = useState('');
  const taRef = useRef<HTMLTextAreaElement>(null);

  const handleExport = () => {
    const exported = exportBackup(state);
    setCode(exported);
    requestAnimationFrame(() => {
      taRef.current?.focus();
      taRef.current?.select();
    });
    if (typeof navigator !== 'undefined' && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(exported).then(
        () => {
          setMessage('Código copiado. Guarde em um lugar seguro.');
        },
        () => {
          setMessage('Selecionei o código: copie com Ctrl+C.');
        },
      );
    } else {
      setMessage('Selecionei o código: copie com Ctrl+C.');
    }
  };

  const handleImport = () => {
    const res = importBackup(code);
    if (!res.ok) {
      setMessage('Código inválido. Cole o código completo, começando com NQ1:');
      return;
    }
    store.replace(res.state);
    setMessage('Progresso importado com sucesso.');
    toast('Progresso restaurado');
  };

  return (
    <div>
      <h2 style={{ marginTop: 30 }}>Seu progresso</h2>
      <p>
        O progresso fica salvo só neste navegador. Para levar para outro aparelho ou guardar uma
        cópia, exporte o código e importe lá.
      </p>
      <textarea
        ref={taRef}
        className="field"
        rows={4}
        style={{ width: '100%', font: '12px var(--f-mono)' }}
        aria-label="Código do progresso"
        placeholder="Cole aqui um código de progresso para importar"
        value={code}
        onChange={(e) => {
          setCode(e.target.value);
        }}
      />
      <div className="row" style={{ marginTop: 10 }}>
        <button className="btn" type="button" onClick={handleExport}>
          Exportar código
        </button>
        <button className="btn ghost" type="button" onClick={handleImport}>
          Importar código
        </button>
      </div>
      {message ? (
        <p className="tag" style={{ margin: '8px 0 0' }} role="status" aria-live="polite">
          {message}
        </p>
      ) : null}
    </div>
  );
}
