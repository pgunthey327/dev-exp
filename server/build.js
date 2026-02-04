import { build } from 'esbuild';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function buildOrchestrator() {
  // Build the orchestrator for browser
  await build({
    entryPoints: ['src/agenticOrchestration/orchestrator.js'],
    bundle: true,
    platform: 'browser',
    format: 'esm',
    outfile: 'dist/orchestrator.js',
    external: [],
  });

  // Wrap the orchestrator export
  const distPath = path.join(__dirname, 'dist', 'orchestrator.js');
  let content = fs.readFileSync(distPath, 'utf-8');
  
  // Remove duplicate exports and ensure only one default export
  content = content.replace(/export default orchestrator;/, '');
  content = content.replace(/^/, '// Browser-compatible orchestrator\n');
  
  fs.writeFileSync(distPath, content);
  console.log('✓ Built orchestrator.js for browser');

  // Build the server index
  await build({
    entryPoints: ['index.js'],
    bundle: true,
    platform: 'node',
    format: 'esm',
    outfile: 'dist/index.js',
    external: ['express', 'axios'],
  });
  console.log('✓ Built index.js for Node.js');
}

buildOrchestrator().catch(err => {
  console.error(err);
  process.exit(1);
});
