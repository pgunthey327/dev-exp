import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';
import { nodePolyfills } from 'vite-plugin-node-polyfills';
import path from 'path';

export default defineConfig({
  plugins: [react(), viteSingleFile(), nodePolyfills({protocolImports: true})],
  resolve: {
    alias: {
      '@dev-exp/server': path.resolve(__dirname, '../server/dist/orchestrator.js')
    }
  }
});
