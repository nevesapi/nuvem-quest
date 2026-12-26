import path from 'node:path';

import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [react()],
  resolve: { alias: { '@': path.resolve(import.meta.dirname, 'src') } },
  test: {
    environment: 'jsdom',
    setupFiles: ['./vitest.setup.ts'],
    include: ['tests/unit/**/*.test.{ts,tsx}'],
    coverage: {
      provider: 'v8',
      include: ['src/lib/**', 'src/components/**', 'src/content/validate.ts'],
      exclude: [
        'src/content/modules/**',
        'src/content/bank/**',
        'src/content/official-quizzes.ts',
        'src/content/glossary.ts',
        'src/content/flows-extra.ts',
      ],
      reporter: ['text', 'lcov'],
      thresholds: {
        lines: 70,
        'src/lib/**': { lines: 90 },
      },
    },
  },
});
