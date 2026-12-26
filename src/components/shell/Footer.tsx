import Link from 'next/link';

export function Footer() {
  return (
    <footer>
      <div className="wrap foot">
        <p className="foot-c">
          © 2026 Nuvem Quest. Todos os direitos reservados. Projeto independente de estudo, sem
          afiliação com a Amazon Web Services. AWS e CLF-C02 são marcas de seus respectivos
          titulares.
        </p>
        <nav className="foot-l" aria-label="Informações legais">
          <Link href="/termos" prefetch={false}>
            Termos de uso
          </Link>
          <Link href="/privacidade" prefetch={false}>
            Política de privacidade
          </Link>
          <Link href="/cookies" prefetch={false}>
            Política de cookies
          </Link>
          <Link href="/aviso" prefetch={false}>
            Aviso legal
          </Link>
        </nav>
      </div>
    </footer>
  );
}
