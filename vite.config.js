import { cpSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';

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
      writeBundle({ dir }) {
        cpSync('assets/docs', resolve(dir, 'assets/docs'), { recursive: true });
      },
    },
  ],
});
