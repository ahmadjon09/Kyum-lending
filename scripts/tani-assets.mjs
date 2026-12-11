import {copyFile,mkdir} from 'node:fs/promises';
await mkdir('public/tani',{recursive:true});
for(const file of ['shazamio-core.js','shazamio-core_bg.wasm'])await copyFile(`node_modules/shazamio-core/web/${file}`,`public/tani/${file}`);
await copyFile('node_modules/shazamio-core/LICENSE','public/tani/LICENSE.txt');
await copyFile('scripts/tani-worker.mjs','public/tani/worker.mjs');
