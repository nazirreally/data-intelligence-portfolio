import { cp, mkdir, readFile, writeFile, rm } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
for (const path of ['public/assets/site.js','public/assets/experience.js']) execFileSync(process.execPath,['--check',path],{stdio:'inherit'});
await rm('dist',{recursive:true,force:true});
await mkdir('dist',{recursive:true});
await cp('public','dist',{recursive:true});
const source=await readFile('src/pages/index.astro','utf8');
await writeFile('dist/index.html',source.replaceAll(' is:inline',''));
