import { cpSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';

let outDir = 'dist';

export default defineConfig({
  build: {
    rolldownOptions: {
      input: {
        main: 'index.html',
        communication: 'work/communication-technician/index.html',
        photography: 'work/photography-and-video/index.html',
        sales: 'work/sales-promoter/index.html',
      },
    },
  },
  plugins: [
    {
      name: 'copy-docs',
      apply: 'build',
      configResolved(config) {
        outDir = resolve(config.root, config.build.outDir);
      },
      closeBundle() {
        cpSync('assets/docs', `${outDir}/assets/docs`, { recursive: true });
      },
    },
  ],
});
