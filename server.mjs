// EarthSense AI v8 — zero-dependency Node server (offline edition).
// REST API under /api/v1 mirrors the FastAPI/Supabase contract in docs/.
// In-memory store for hackathon demo; production uses Supabase PostgreSQL+PostGIS.
import http from 'node:http';import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
const root=path.dirname(fileURLToPath(import.meta.url));const port=process.env.PORT||3760;
const reports=[
{id:'ES-101',cat:'Illegal Dumping',area:'Ukkadam Lake',risk:88,status:'Verified'},
{id:'ES-102',cat:'Water Pollution',area:'Ukkadam Lake',risk:92,status:'Assigned'},
{id:'ES-104',cat:'Smoke / Air Pollution',area:'Peelamedu',risk:84,status:'In Progress'}];
const hits=new Map();
function rateLimited(ip){const now=Date.now();const arr=(hits.get(ip)||[]).filter(t=>now-t<60000);arr.push(now);hits.set(ip,arr);return arr.length>180}
function classify(text=''){const t=text.toLowerCase();const rules=[['Water Pollution',['water','lake','foam','oil','drain']],['Tree Cutting',['tree','cut','branch']],['Smoke / Air Pollution',['smoke','burn','factory']],['Plastic Waste',['plastic','bottle']],['Illegal Dumping',['dump','garbage','waste','debris']]];
let best=['Noise / Other',0];for(const[c,ks]of rules){const s=ks.filter(k=>t.includes(k)).length;if(s>best[1])best=[c,s]}
const risk=Math.min(98,35+best[1]*14);return{category:best[0],risk,confidence:best[1]>=2?76:best[1]===1?58:34,severity:risk>=85?'Critical':risk>=70?'High':risk>=50?'Medium':'Low',model:'earthsense-local-rules v8',note:'Local rules — no trained AI'}}
function json(res,code,obj){res.writeHead(code,{'content-type':'application/json','x-content-type-options':'nosniff','x-frame-options':'DENY','referrer-policy':'no-referrer'});res.end(JSON.stringify(obj))}
http.createServer(async(req,res)=>{
 const url=new URL(req.url,'http://localhost');const p=url.pathname;
 if(rateLimited(req.socket.remoteAddress||'local'))return json(res,429,{error:'rate_limited'});
 if(p==='/health')return json(res,200,{ok:true,version:'v8-srit-ps25',app:'EarthSense AI'});
 if(p==='/api/v1/health')return json(res,200,{ok:true,version:'v8-srit-ps25'});
 if(p==='/api/v1/integrations/status')return json(res,200,{gps:'LIVE',real_map:'LIVE OpenStreetMap tiles when online, schematic fallback offline',photo_analysis:'LIVE',supabase:'CONFIGURATION REQUIRED',air_quality:'SIMULATED',weather:'LIVE via Open-Meteo when online, SIMULATED fallback',satellite:'FUTURE',government:'FUTURE'});
 if(p==='/api/v1/environment/weather-live'){try{const lat=url.searchParams.get('lat')||'11.0168',lon=url.searchParams.get('lon')||'76.9558';const r=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code`);const d=await r.json();return json(res,200,{source:'LIVE Open-Meteo',current:d.current})}catch(e){return json(res,200,{source:'SIMULATED fallback (offline)',tempC:31,humidity:68,windKmh:14})}}
 if(p==='/api/v1/environment/air-quality')return json(res,200,{aqi:104,pm25:48,pm10:86,source:'SIMULATED demo generator',updated:new Date().toISOString()});
 if(p==='/api/v1/environment/weather')return json(res,200,{tempC:31,humidity:68,windKmh:14,source:'SIMULATED demo generator'});
 if(p==='/api/v1/reports'&&req.method==='GET')return json(res,200,{reports,total:reports.length,note:'Demo in-memory store; production: Supabase'});
 if(p==='/api/v1/gis/nearby-incidents')return json(res,200,{incidents:reports.filter(r=>r.status!=='Resolved')});
 let body='';req.on('data',c=>{body+=c;if(body.length>1e6)req.destroy()});
 req.on('end',()=>{
  let data={};try{data=body?JSON.parse(body):{}}catch(e){return json(res,400,{error:'invalid_json'})}
  if(p==='/api/v1/ai/classify-pollution'&&req.method==='POST'){
   if(!data.description||typeof data.description!=='string')return json(res,422,{error:'description required'});
   return json(res,200,classify(data.description))}
  if(p==='/api/v1/reports'&&req.method==='POST'){
   if(!data.description||!data.area)return json(res,422,{error:'description and area required'});
   const c=classify(data.description);const r={id:'ES-'+(200+reports.length),cat:c.category,area:String(data.area).slice(0,60),risk:c.risk,status:'Reported'};
   reports.unshift(r);return json(res,201,r)}
  if(p==='/api/v1/sensors/readings'&&req.method==='POST'){
   if(typeof data.value!=='number'||!data.metric)return json(res,422,{error:'metric and numeric value required'});
   return json(res,202,{accepted:true,simulated:!!data.simulated,note:'Demo ingestion; production requires device authentication'})}
  if(p.startsWith('/api/'))return json(res,404,{error:'not_found',hint:'See docs/api.md'});
  const files={'/':'index.html','/index.html':'index.html','/manifest.json':'manifest.json','/sw.js':'sw.js','/vendor/leaflet.js':'vendor/leaflet.js','/vendor/leaflet.css':'vendor/leaflet.css','/bg.mp4':'bg.mp4','/bg-poster.jpg':'bg-poster.jpg'};
  const f=files[p];if(!f)return json(res,404,{error:'not_found'});
  const type=f.endsWith('.json')?'application/json':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':f.endsWith('.mp4')?'video/mp4':f.endsWith('.jpg')?'image/jpeg':'text/html; charset=utf-8';
  res.writeHead(200,{'content-type':type,'x-content-type-options':'nosniff','x-frame-options':'DENY','referrer-policy':'no-referrer',...(f.startsWith('bg.')?{'cache-control':'public, max-age=86400'}:{})});
  res.end(fs.readFileSync(path.join(root,'public',f)));
 });
}).listen(port,()=>console.log(`EarthSense AI v8 http://localhost:${port}`));
