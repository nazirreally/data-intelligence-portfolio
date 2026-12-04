import { cp, mkdir, readFile, writeFile, rm } from 'node:fs/promises';
// Dependency-free fallback for the current static Astro page.
await rm('dist',{recursive:true,force:true}); await mkdir('dist',{recursive:true}); await cp('public','dist',{recursive:true});
const source=await readFile('src/pages/index.astro','utf8'); await writeFile('dist/index.html',source.replace(' is:inline',''));
