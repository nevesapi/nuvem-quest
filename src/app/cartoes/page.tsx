import { FlashcardDeck } from '@/components/cards/FlashcardDeck';

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Cartões de estudo',
  description:
    'Flashcards com repetição espaçada (caixas C1 a C4) para memorizar termos e serviços da AWS.',
};

export default function CartoesPage() {
  return <FlashcardDeck />;
}
