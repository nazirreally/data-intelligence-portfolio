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
console.log('V0.5 static build: SQLite smoke test passed, '+mapped.length+' map geometries, multi-page assets ready.');


const origin=process.env.PUBLIC_SITE_URL||'https://data-intelligence-portfolio.nazirreally.workers.dev';const parsed=new URL(origin);if(parsed.protocol!=='https:'||parsed.pathname!=='/'||parsed.search||parsed.hash||parsed.username||parsed.password)throw Error('PUBLIC_SITE_URL must be a bare HTTPS origin');const canonicalOrigin=parsed.origin;const sitePages=[];
const groups=[['Portfolio',[['/','Overview'],['/projects/','Case studies'],['/demos/','Live demos'],['/skills/','Skills evidence']]],['Analytics workspaces',[['/intelligence/','Global intelligence'],['/energy/','Energy intelligence'],['/engineering/','Engineering'],['/lab/','SQL laboratory'],['/workbench/','Workbench']]],['Professional',[['/blog/','Journal'],['/about/','About'],['/cv/','CV'],['/contact/','Contact']]]];
const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
async function layout(dir){for(const item of await readdir(dir,{withFileTypes:true})){const file=dir+'/'+item.name;if(item.isDirectory()){if(item.name!=='assets')await layout(file);continue;}if(!file.endsWith('/index.html'))continue;let html=await readFile(file,'utf8');const active=file.slice(4).replace('index.html','');sitePages.push(active);const isActive=u=>u==='/'?active===u:active.startsWith(u);const sidebar='<aside class="workspace-nav" aria-label="Workspace navigation">'+groups.map(([g,links])=>'<p class="micro nav-group">'+g+'</p>'+links.map(([u,t])=>'<a href="'+u+'"'+(isActive(u)?' aria-current="'+(active===u?'page':'location')+'"':'')+'>'+t+'</a>').join('')).join('')+'</aside>';const top='<header class="nav"><div class="wrap"><a class="logo" href="/" aria-label="Home">NA<b>.</b></a><div class="top-actions"><a href="https://github.com/nazirreally">GitHub ↗</a><a class="btn" href="/cv/">CV</a><a class="btn primary" href="/contact/">Contact</a></div></div></header>';html=html.replace(/<header class="nav">[\s\S]*?<\/header>/,top).replace('<main id="main" class="wrap">','<div class="workspace-shell">'+sidebar+'<main id="main" class="wrap">').replace('</main>','</main></div>').replaceAll('· V0.3','· V0.5').replaceAll('· V0.4','· V0.5').replaceAll('portfolio · V0.2','portfolio · V0.5');const title=html.match(/<title>([^<]+)<\/title>/)?.[1]||'Nazir Ali Khan';const desc=html.match(/<meta name="description" content="([^"]*)"/)?.[1]||'Data intelligence portfolio';const url=canonicalOrigin+active;const seo='<link rel="canonical" href="'+url+'"><meta property="og:type" content="website"><meta property="og:title" content="'+title.replaceAll('"','&quot;')+'"><meta property="og:description" content="'+desc+'"><meta property="og:url" content="'+url+'"><meta property="og:image" content="'+canonicalOrigin+'/assets/social-card.svg"><meta name="twitter:card" content="summary_large_image">';html=html.replace('</head>','<link rel="stylesheet" href="/assets/v4.css"><link rel="stylesheet" href="/assets/v5.css">'+seo+'</head>');await writeFile(file,html);}}
await layout('dist');
await writeFile('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+sitePages.sort().map(p=>'<url><loc>'+escape(canonicalOrigin+p)+'</loc></url>').join('')+'</urlset>\n');
await writeFile('dist/robots.txt','User-agent: *\nAllow: /\nSitemap: '+canonicalOrigin+'/sitemap.xml\n');
console.log('V0.5: '+sitePages.length+' indexable routes generated');

const { decorateSite }=await import('./decorate-icons.mjs');
await decorateSite('dist');
