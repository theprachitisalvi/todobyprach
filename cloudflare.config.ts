import { defineConfig } from 'cf/config';

export default defineConfig({
  worker: { name: 'todoapp', compatibilityDate: '2026-09-23' },
});
