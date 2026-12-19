import { cpSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';

// Site estático (HTML + CSS). O Vite serve o projecto em `npm run dev`.
// Em `npm run build`, os ficheiros ligados só por <a href> (o CV em PDF) não são
// copiados automaticamente para dist/, por isso este passo copia-os.
let pastaFinal = 'dist';

export default defineConfig({
  build: {
    // Todas as páginas do site: a inicial e uma por experiência (secção Experiência)
    rolldownOptions: {
      input: {
        principal: 'index.html',
        tecnico: 'trabalho/tecnico-de-comunicacao/index.html',
        fotografia: 'trabalho/fotografia-e-video/index.html',
        vendas: 'trabalho/promotor-de-vendas/index.html',
      },
    },
  },
  plugins: [
    {
      name: 'copiar-documentos',
      apply: 'build',
      configResolved(config) {
        pastaFinal = resolve(config.root, config.build.outDir);
      },
      closeBundle() {
        cpSync('assets/docs', `${pastaFinal}/assets/docs`, { recursive: true });
      },
    },
  ],
});
