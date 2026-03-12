import { defineConfig } from 'tsup'

export default defineConfig({
  name: 'backend',
  target: 'node20',
  format: 'esm',
  platform: 'node',
  sourcemap: 'inline',
  entry: ['src/server.ts']
});