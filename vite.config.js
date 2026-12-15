import { cpSync } from 'node:fs';
import { defineConfig } from 'vite';

// Site estático (HTML + CSS). O Vite serve o projecto em `npm run dev`.
// Em `npm run build`, os ficheiros ligados só por <a href> (o CV em PDF) não são
// copiados automaticamente para dist/, por isso este passo copia-os.
export default defineConfig({
  plugins: [
    {
      name: 'copiar-documentos',
      apply: 'build',
      closeBundle() {
        cpSync('assets/docs', 'dist/assets/docs', { recursive: true });
      },
    },
  ],
});
