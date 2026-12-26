import { Inter, JetBrains_Mono, Sora } from 'next/font/google';

import { AppProvider } from '@/components/shell/AppProvider';
import { AppShell } from '@/components/shell/AppShell';

import type { Metadata } from 'next';
import type { ReactNode } from 'react';

import '@/styles/tokens.css';
import '@/styles/global.css';

const sora = Sora({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-sora',
  display: 'optional',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-inter',
  display: 'optional',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
  display: 'optional',
  preload: false,
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'https://nuvem-quest.vercel.app');

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Nuvem Quest CLF-C02',
    template: '%s · Nuvem Quest CLF-C02',
  },
  description:
    'Estudo gamificado em português para a certificação AWS Certified Cloud Practitioner (CLF-C02): 13 módulos, fluxos animados, jogos, cartões, laboratórios e simulado.',
  keywords: [
    'AWS',
    'CLF-C02',
    'AWS Certified Cloud Practitioner',
    'simulado AWS',
    'estudo nuvem',
    'Nuvem Quest',
  ],
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: SITE_URL,
    siteName: 'Nuvem Quest CLF-C02',
    title: 'Nuvem Quest CLF-C02',
    description:
      'Estudo gamificado em português para a certificação AWS Certified Cloud Practitioner (CLF-C02).',
  },
  twitter: {
    card: 'summary',
    title: 'Nuvem Quest CLF-C02',
    description:
      'Estudo gamificado em português para a certificação AWS Certified Cloud Practitioner (CLF-C02).',
  },
  robots: {
    index: true,
    follow: true,
  },
};

// Script estático executado antes da pintura para aplicar o tema salvo sem piscar.
const THEME_INIT_SCRIPT =
  "(function(){try{var r=localStorage.getItem('nuvem-quest-clf-c02-v1');var s=r?JSON.parse(r):null;var t=s&&s.theme;if(t==='light'||t==='dark'){document.documentElement.dataset.theme=t;}else if(window.matchMedia&&window.matchMedia('(prefers-color-scheme: light)').matches){document.documentElement.dataset.theme='light';}else{document.documentElement.dataset.theme='dark';}}catch(e){}})();";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="pt-BR"
      className={`${sora.variable} ${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Conteúdo estático e constante (sem entrada do usuário) para evitar flash de tema. */}
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body>
        <AppProvider>
          <AppShell>{children}</AppShell>
        </AppProvider>
      </body>
    </html>
  );
}
