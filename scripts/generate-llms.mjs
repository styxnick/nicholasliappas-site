// Writes public/llms.txt and public/llms-full.txt from src/data/entity.js.
// Runs before `npm run build` (see package.json "prebuild") so both files
// are copied into dist/ with the rest of public/.
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import { llmsTxt, llmsFullTxt } from '../src/data/entity.js';
import { sitePaths } from './site-paths.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const publicDir = resolve(root, 'public');

writeFileSync(resolve(publicDir, 'llms.txt'), llmsTxt());
writeFileSync(resolve(publicDir, 'llms-full.txt'), llmsFullTxt(sitePaths()));
console.log(`llms: wrote llms.txt and llms-full.txt (${sitePaths().length} pages in the full file)`);
