import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="card result">
      <span className="tag">Erro 404</span>
      <div className="big">404</div>
      <h1 style={{ marginTop: 12 }}>Página não encontrada</h1>
      <p style={{ margin: '0 auto 20px' }}>
        O endereço acessado não existe no Nuvem Quest. Volte para o início para continuar a trilha
        de estudos.
      </p>
      <Link className="btn pri" href="/">
        Voltar para o início
      </Link>
    </section>
  );
}
