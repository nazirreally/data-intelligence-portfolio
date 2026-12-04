import { cp, mkdir, readFile, writeFile, rm, readdir } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import {feature} from 'topojson-client';
import {geoNaturalEarth1,geoPath} from 'd3-geo';
import countries from 'i18n-iso-countries';
import initSqlJs from 'sql.js';
for(const file of await readdir('public/assets'))if(file.endsWith('.js'))execFileSync(process.execPath,['--check','public/assets/'+file],{stdio:'inherit'});
const SQL=await initSqlJs();const db=new SQL.Database();db.run('CREATE TABLE t(v INTEGER);INSERT INTO t VALUES(2),(3);');if(db.exec('SELECT SUM(v) FROM t')[0].values[0][0]!==5)throw Error('SQLite smoke test failed');db.close();
await rm('dist',{recursive:true,force:true});await mkdir('dist',{recursive:true});await cp('public','dist',{recursive:true});
const source=await readFile('src/pages/index.astro','utf8');await writeFile('dist/index.html',source.replaceAll(' is:inline',''));
await mkdir('dist/assets/vendor',{recursive:true});await mkdir('dist/assets/data',{recursive:true});
for(const file of ['sql-wasm.js','sql-wasm.wasm'])await cp('node_modules/sql.js/dist/'+file,'dist/assets/vendor/'+file);
const topo=JSON.parse(await readFile('node_modules/world-atlas/countries-110m.json','utf8'));
const geo=feature(topo,topo.objects.countries);
const projection=geoNaturalEarth1().fitExtent([[10,10],[950,500]],geo);
const path=geoPath(projection);
const mapped=geo.features.map(f=>({iso:f.id?countries.numericToAlpha3(String(f.id).padStart(3,'0'))||'':'',name:f.properties?.name||'Unmatched geography',path:path(f)})).filter(f=>f.path);
if(mapped.length<100)throw Error('World map geometry unexpectedly incomplete');
await writeFile('dist/assets/data/world-map.json',JSON.stringify({countries:mapped}));
const land=feature(topo,topo.objects.land);
const rings=[];function collect(g){if(g.type==='FeatureCollection')g.features.forEach(collect);else if(g.type==='Feature')collect(g.geometry);else if(g.type==='MultiPolygon')g.coordinates.forEach(p=>p.forEach(r=>rings.push(r.map(([lon,lat])=>[lat,lon]))));else if(g.type==='Polygon')g.coordinates.forEach(r=>rings.push(r.map(([lon,lat])=>[lat,lon])));}
collect(land);if(!rings.length)throw Error('Globe geography missing');await writeFile('dist/assets/data/globe-land.json',JSON.stringify(rings));
const codes=['NY.GDP.PCAP.CD','SP.POP.TOTL','EG.ELC.RNEW.ZS','EG.ELC.FOSL.ZS','EG.ELC.ACCS.ZS'];
await Promise.all(codes.map(async code=>{try{const url='https://api.worldbank.org/v2/country/all/indicator/'+code+'?date=2023&format=json&per_page=400';const r=await fetch(url,{signal:AbortSignal.timeout(10000)});if(!r.ok)throw Error('HTTP '+r.status);const payload=await r.json();if(!Array.isArray(payload?.[1]))throw Error('invalid API response');await writeFile('dist/assets/data/wb-'+code+'-2023.json',JSON.stringify({fetchedAt:new Date().toISOString(),payload}));}catch(e){console.warn('Optional World Bank snapshot unavailable:',code,e.message);}}));
console.log('V0.4 static build: SQLite smoke test passed, '+mapped.length+' map geometries, multi-page assets ready.');

// Apply shared navigation to every generated HTML page.
async function layout(dir){for(const item of await readdir(dir,{withFileTypes:true})){const file=dir+'/'+item.name;if(item.isDirectory()){if(item.name!=='assets')await layout(file);continue;}if(!file.endsWith('/index.html'))continue;let html=await readFile(file,'utf8');const active=file.slice(4).replace('index.html','');const links=[['/','Overview'],['/projects/','Projects'],['/intelligence/','Global intelligence'],['/energy/','Energy intelligence'],['/engineering/','Engineering'],['/lab/','SQL laboratory'],['/workbench/','Workbench'],['/blog/','Journal'],['/about/','About'],['/cv/','CV']];const sidebar='<aside class="workspace-nav" aria-label="Workspace navigation"><p class="micro">WORKSPACES</p>'+links.map(([u,t])=>'<a href="'+u+'"'+(active===u?' aria-current="page"':'')+'>'+t+'</a>').join('')+'</aside>';html=html.replace('</head>','<link rel="stylesheet" href="/assets/v4.css"></head>').replace('<main id="main" class="wrap">','<div class="workspace-shell">'+sidebar+'<main id="main" class="wrap">').replace('</main>','</main></div>').replaceAll('· V0.3','· V0.4');html=html.replace(/<a href="\/intelligence\/"([^>]*)>Intelligence<\/a>/,'<a href="/intelligence/">Intelligence</a><a href="/energy/"'+(active==='/energy/'?' aria-current="page"':'')+'>Energy</a>');await writeFile(file,html);}}await layout('dist');
