import test from 'node:test';import assert from 'node:assert';import fs from 'node:fs';import {spawn} from 'node:child_process';
const html=fs.readFileSync(new URL('../public/index.html',import.meta.url),'utf8');
const server=fs.readFileSync(new URL('../server.mjs',import.meta.url),'utf8');
const matrix=fs.readFileSync(new URL('../docs/FEATURE-MATRIX.md',import.meta.url),'utf8');
const demo=fs.readFileSync(new URL('../docs/REVIEW1-DEMO.md',import.meta.url),'utf8');
for(const s of ['EarthSense AI','Sense the Earth. Secure the Future.','Created by Team TITANS',
'Illegal Dumping','Water Pollution','Tree Cutting','Smoke / Air Pollution','hotspot','Biodiversity',
'UNCERTAIN OBSERVATION','Authority Desk','Judge Demo','PS 25','Local rules — no AI','Export CSV',
'EarthSense Guide','Use My Location','Earth Health Score','Green Points','AI Pollution Scanner',
'Before / After','SHA-256','Anonymous reporting','Offline Draft','Geofence','ES-101',
'earthsense-reports.csv','Ask EarthSense Guide','Guest session','toggleTheme','My Live Location',
'leaflet.js','SLA Timer Board','Citizen Points','Earth Guardian','Save Proof to Complaint',
'Citizen Confirm Resolved','Offline schematic fallback','Review 1 — 60-Second Demo','Demo order:'])
 test('contains '+s,()=>assert.ok(html.includes(s),s));
test('v8 focused: exactly 8 hero pages',()=>{
 const pages=[...html.matchAll(/<section class="page[^"]*" id="(\w+)"/g)].map(m=>m[1]);
 assert.deepEqual(pages,['dashboard','report','scanner','board','map','bio','authority','judge'])});
test('v8 pruned pages and features removed',()=>{
 for(const s of ['id="account"','id="monitor"','id="my"','id="community"','id="impact"','id="assistant"','id="admin"','id="guide"',
  'Green Route','Tree Plantation Tracker','Privacy Redaction','Live Weather','layerSensors','id="integrations"'])
  assert.ok(!html.includes(s),s);
 assert.ok(!fs.existsSync(new URL('../fullstack',import.meta.url)))});
test('v8 no tool labels in UI',()=>{
 for(const s of ['ANBU','GSAP','tsParticles','Leaflet','Open-Meteo','Supabase','FastAPI','Next.js','YOLO',
  'Cinematic edition','DIRECT DASHBOARD','Digital Twin','Video background'])
  assert.ok(!html.includes(s),s)});
test('no dead nav to pruned pages',()=>{
 assert.ok(!/go\('(account|monitor|my|community|impact|assistant|admin|guide)'\)/.test(html))});
test('premium emerald palette + direct dashboard + video bg',()=>{
 assert.ok(html.includes('#059669')&&html.includes('#10B981')&&html.includes('#052E24'));
 assert.ok(!html.includes('id="intro"'));assert.ok(html.includes('earthsense-guest'));
 for(const s of ['bg.mp4','bg-poster.jpg','autoplay muted loop','toggleBg','🎬 Motion'])assert.ok(html.includes(s),s);
 assert.ok(fs.existsSync(new URL('../public/bg.mp4',import.meta.url)))});
test('credit Team TITANS, old names removed',()=>{
 assert.ok(!html.includes('Kathiravan'));assert.ok(!html.toLowerCase().includes('eco'+'setu'));
 assert.ok((html.match(/Created by Team TITANS/g)||[]).length>=3)});
test('feature matrix 73 rows + review1 demo doc',()=>{
 assert.equal(matrix.split('\n').filter(l=>/^\| \d+ \|/.test(l)).length,73);
 assert.ok(demo.includes('60-second demo order'));assert.ok(demo.includes('Created by Team TITANS'))});
test('every onclick handler is defined',()=>{
 const handlers=[...html.matchAll(/onclick="([a-zA-Z]+)\(/g)].map(m=>m[1]);
 const missing=[...new Set(handlers)].filter(h=>h!=='alert'&&!new RegExp('function '+h+'\\b').test(html));
 assert.deepEqual(missing,[])});
test('server v8 + api live',async()=>{
 assert.ok(server.includes('v8-srit-ps25'));
 const proc=spawn('node',['server.mjs'],{cwd:new URL('..',import.meta.url).pathname,env:{...process.env,PORT:'3770'}});
 try{await new Promise(r=>setTimeout(r,700));
  const h=await(await fetch('http://localhost:3770/health')).json();assert.equal(h.version,'v8-srit-ps25');
  const c=await(await fetch('http://localhost:3770/api/v1/ai/classify-pollution',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({description:'garbage dumped near lake water foam'})})).json();
  assert.ok(['Water Pollution','Illegal Dumping'].includes(c.category));assert.ok(c.confidence>0);
  const bad=await fetch('http://localhost:3770/api/v1/reports',{method:'POST',headers:{'content-type':'application/json'},body:'{}'});
  assert.equal(bad.status,422);
  assert.equal((await fetch('http://localhost:3770/')).status,200);
  assert.equal((await fetch('http://localhost:3770/vendor/leaflet.js')).status,200);
  const bg=await fetch('http://localhost:3770/bg.mp4');assert.equal(bg.status,200);await bg.arrayBuffer();
 }finally{proc.kill()}});
test('real map vendored',()=>{
 assert.ok(fs.existsSync(new URL('../public/vendor/leaflet.js',import.meta.url)));
 assert.ok(html.includes('tile.openstreetmap.org'));assert.ok(html.includes('locateOnMap'))});
test('inline scripts parse (no syntax error)',async()=>{
 const vm=await import('node:vm');
 const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
 assert.ok(scripts.length>=3);
 for(const s of scripts)new vm.Script(s)});
