// EarthSense AI v30 — zero-dependency Node server (offline-first edition).
// Optional real AI: put a free Gemini/Groq/OpenRouter key in .env.local (see .env.example).
// Without a key everything still works with honest "Local rules — no AI" labels.
// Production database path: Supabase PostgreSQL+PostGIS (see docs/SUPABASE-SETUP.md).
import http from 'node:http';import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';import {exec} from 'node:child_process';
/* v30 error-free hardening: the server must never crash on a bad request */
process.on('uncaughtException',e=>console.error('Recovered from error:',e&&e.message));
process.on('unhandledRejection',e=>console.error('Recovered from error:',e&&e.message));
const root=path.dirname(fileURLToPath(import.meta.url));let port=parseInt(process.env.PORT,10);if(!(port>0&&port<65536))port=3760;
try{for(const line of fs.readFileSync(path.join(root,'.env.local'),'utf8').split(/\r?\n/)){const m=line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);if(m&&!process.env[m[1]])process.env[m[1]]=m[2].replace(/^["']|["']$/g,'')}}catch(e){}
const AI=process.env.GEMINI_API_KEY?{provider:'Gemini',key:process.env.GEMINI_API_KEY}:process.env.GROQ_API_KEY?{provider:'Groq',key:process.env.GROQ_API_KEY}:process.env.OPENROUTER_API_KEY?{provider:'OpenRouter',key:process.env.OPENROUTER_API_KEY}:null;
const reports=[
{id:'ES-101',cat:'Illegal Dumping',area:'Ukkadam Lake',risk:88,status:'Verified'},
{id:'ES-102',cat:'Water Pollution',area:'Ukkadam Lake',risk:92,status:'Assigned'},
{id:'ES-104',cat:'Smoke / Air Pollution',area:'Peelamedu',risk:84,status:'In Progress'}];
const hits=new Map();
function rateLimited(ip,limit=180){const now=Date.now();const arr=(hits.get(ip)||[]).filter(t=>now-t<60000);arr.push(now);hits.set(ip,arr);return arr.length>limit}
const clean=(s,n=500)=>String(s??'').replace(/[<>"'`]/g,'').trim().slice(0,n);
function classify(text=''){const t=text.toLowerCase();const rules=[['Water Pollution',['water','lake','foam','oil','drain']],['Tree Cutting',['tree','cut','branch']],['Smoke / Air Pollution',['smoke','burn','factory']],['Plastic Waste',['plastic','bottle']],['Illegal Dumping',['dump','garbage','waste','debris']]];
let best=['Noise / Other',0];for(const[c,ks]of rules){const s=ks.filter(k=>t.includes(k)).length;if(s>best[1])best=[c,s]}
const risk=Math.min(98,35+best[1]*14);return{category:best[0],risk,confidence:best[1]>=2?76:best[1]===1?58:34,severity:risk>=85?'Critical':risk>=70?'High':risk>=50?'Medium':'Low',model:'earthsense-local-rules v30',note:'Local rules — no trained AI'}}
const SEC={'x-content-type-options':'nosniff','x-frame-options':'DENY','referrer-policy':'no-referrer','permissions-policy':'geolocation=(self), microphone=(self), camera=(self)','content-security-policy':"default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https://*.tile.openstreetmap.org; connect-src 'self' https://api.open-meteo.com https://*.tile.openstreetmap.org; media-src 'self' blob:; worker-src 'self'; frame-ancestors 'none'"};
function json(res,code,obj){try{if(res.writableEnded)return;res.writeHead(code,{'content-type':'application/json',...SEC});res.end(JSON.stringify(obj))}catch(e){try{res.end()}catch(x){}}}
async function aiGuide(question,context='',language='en'){
 if(!AI)return null;
 const langName=language==='ta'?'Tamil script':language==='tg'?'Tanglish (Tamil written in English letters, friendly macha tone)':'simple English';
 const prompt='You are EarthSense AI assistant inside the EarthSense AI app by Team TITANS. Closed loop: citizen photo+GPS report, category+risk, live hotspot map, authority resolve with Before/After proof, root cause, what-if simulator, prevention score, recurrence. Honesty: sample data, demo accounts local-only, classifier local rules unless real AI configured; never invent live links, government integration or trained vision. Answer ONLY about this app; if unrelated say you do not know. Reply in '+langName+', under 130 words, simple words. App context: '+context+' Question: '+question;
 const ctrl=new AbortController();const to=setTimeout(()=>ctrl.abort(),12000);
 try{
  let r;
  if(AI.provider==='Gemini'){r=await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent',{method:'POST',signal:ctrl.signal,headers:{'content-type':'application/json','x-goog-api-key':AI.key},body:JSON.stringify({contents:[{parts:[{text:prompt}]}]})});
   const d=await r.json();return d?.candidates?.[0]?.content?.parts?.[0]?.text||null}
  const base=AI.provider==='Groq'?'https://api.groq.com/openai/v1/chat/completions':'https://openrouter.ai/api/v1/chat/completions';
  const model=AI.provider==='Groq'?'llama-3.3-70b-versatile':'meta-llama/llama-3.3-70b-instruct:free';
  r=await fetch(base,{method:'POST',signal:ctrl.signal,headers:{'content-type':'application/json',authorization:'Bearer '+AI.key},body:JSON.stringify({model,messages:[{role:'user',content:prompt}],max_tokens:340})});
  const d=await r.json();return d?.choices?.[0]?.message?.content||null;
 }catch(e){return null}finally{clearTimeout(to)}
}
async function handle(req,res){
 req.on('error',()=>{});res.on('error',()=>{});
 let url;try{url=new URL(req.url,'http://localhost')}catch(e){return json(res,400,{error:'bad_url'})}const p=url.pathname;const ip=req.socket.remoteAddress||'local';
 if(rateLimited(ip,p.startsWith('/api/ai/')?40:180))return json(res,429,{error:'rate_limited',note:'Too many requests — wait a minute'});
 if(p==='/health')return json(res,200,{ok:true,version:'v30-srit-ps25',app:'EarthSense AI',ai:AI?'Real AI':'Local rules — no AI'});
 if(p==='/api/v1/health')return json(res,200,{ok:true,version:'v30-srit-ps25'});
 if(p==='/api/ai/status')return json(res,200,{configured:!!AI,provider:AI?AI.provider:null,mode:AI?'Real AI':'Local rules — no AI',setup:AI?null:'Copy .env.example to .env.local and add a free Gemini/Groq/OpenRouter key, then restart. Never paste the key in chat.'});
 if(p==='/api/v1/integrations/status')return json(res,200,{gps:'LIVE',real_map:'LIVE OpenStreetMap tiles when online, schematic fallback offline',photo_analysis:'LIVE on-device',real_ai:AI?'LIVE':'CONFIGURATION REQUIRED — free key in .env.local (see .env.example)',supabase:process.env.SUPABASE_URL?'CONFIGURED (URL set)':'CONFIGURATION REQUIRED — see docs/SUPABASE-SETUP.md',notifications:'Browser notifications LIVE locally; SMS/email CONFIGURATION REQUIRED — see docs/NOTIFICATIONS-PROVIDERS.md',air_quality:'SIMULATED',weather:'LIVE via Open-Meteo when online, SIMULATED fallback',satellite:'FUTURE',government:'FUTURE'});
 if(p==='/api/v1/environment/weather-live'){const lat=parseFloat(url.searchParams.get('lat')),lon=parseFloat(url.searchParams.get('lon'));const la=lat>=-90&&lat<=90?lat:11.0168,lo=lon>=-180&&lon<=180?lon:76.9558;try{const r=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${la}&longitude=${lo}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code`,{signal:AbortSignal.timeout?AbortSignal.timeout(6000):undefined});const d=await r.json();return json(res,200,{source:'LIVE Open-Meteo',current:d.current})}catch(e){return json(res,200,{source:'SIMULATED fallback (offline)',tempC:31,humidity:68,windKmh:14})}}
 if(p==='/api/v1/environment/air-quality')return json(res,200,{aqi:104,pm25:48,pm10:86,source:'SIMULATED demo generator',updated:new Date().toISOString()});
 if(p==='/api/v1/environment/weather')return json(res,200,{tempC:31,humidity:68,windKmh:14,source:'SIMULATED demo generator'});
 if(p==='/api/v1/reports'&&req.method==='GET')return json(res,200,{reports,total:reports.length,note:'Demo in-memory store; production: Supabase (docs/SUPABASE-SETUP.md)'});
 if(p==='/api/v1/gis/nearby-incidents')return json(res,200,{incidents:reports.filter(r=>r.status!=='Resolved')});
 let body='';let tooBig=false;req.on('data',c=>{if(tooBig)return;body+=c;if(body.length>1e6){tooBig=true;body='';json(res,413,{error:'payload_too_large',note:'Request is too large — please send a smaller request'})}});
 req.on('end',async()=>{try{
  if(tooBig)return;
  let data={};try{data=body?JSON.parse(body):{}}catch(e){return json(res,400,{error:'invalid_json'})}
  if(p==='/api/ai/guide'&&req.method==='POST'){
   const q=clean(data.question,400);if(q.length<2)return json(res,422,{error:'question required'});
   const ans=await aiGuide(q,clean(data.context,1400),clean(data.language,5)||'en');
   if(ans)return json(res,200,{mode:'Real AI',answer:ans});
   return json(res,200,{mode:'Local rules — no AI',answer:null,note:AI?'AI provider did not answer — local knowledge fallback used':'No AI key configured — local knowledge fallback used. See .env.example'})}
  if(p==='/api/v1/ai/classify-pollution'&&req.method==='POST'){
   if(!data.description||typeof data.description!=='string')return json(res,422,{error:'description required'});
   return json(res,200,classify(clean(data.description,1000)))}
  if(p==='/api/v1/reports'&&req.method==='POST'){
   const desc=clean(data.description,1000),area=clean(data.area,60);
   if(!desc||!area)return json(res,422,{error:'description and area required'});
   const lat=parseFloat(data.lat),lng=parseFloat(data.lng);
   if((data.lat!==undefined&&!(lat>=-90&&lat<=90))||(data.lng!==undefined&&!(lng>=-180&&lng<=180)))return json(res,422,{error:'invalid lat/lng'});
   const c=classify(desc);const r={id:'ES-'+(200+reports.length),cat:c.category,area,risk:c.risk,status:'Reported'};
   reports.unshift(r);return json(res,201,r)}
  if(p==='/api/v1/sensors/readings'&&req.method==='POST'){
   if(typeof data.value!=='number'||!data.metric)return json(res,422,{error:'metric and numeric value required'});
   return json(res,202,{accepted:true,simulated:!!data.simulated,note:'Demo ingestion; production requires device authentication'})}
  if(p.startsWith('/api/'))return json(res,404,{error:'not_found',hint:'See docs/ARCHITECTURE-AND-DEPLOYMENT.md'});
  const files={'/':'index.html','/index.html':'index.html','/manifest.json':'manifest.json','/sw.js':'sw.js','/icon.svg':'icon.svg','/vendor/leaflet.js':'vendor/leaflet.js','/vendor/leaflet.css':'vendor/leaflet.css'};
  const f=files[p];if(!f)return json(res,404,{error:'not_found',note:'Page not found — open http://localhost:'+port});
  const type=f.endsWith('.json')?'application/json':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':f.endsWith('.svg')?'image/svg+xml':'text/html; charset=utf-8';
  let fileData;try{fileData=fs.readFileSync(path.join(root,'public',f))}catch(e){return json(res,404,{error:'file_missing',note:'A project file is missing — please extract the zip again fully, then restart.'})}
  res.writeHead(200,{'content-type':type,...SEC,...(f.startsWith('vendor/')||f==='icon.svg'?{'cache-control':'public, max-age=86400'}:{'cache-control':'no-cache'})});
  res.end(req.method==='HEAD'?undefined:fileData);
 }catch(e){console.error('Request error recovered:',e&&e.message);json(res,500,{error:'server_error',note:'Something went wrong — please try again'})}});
}
const server=http.createServer((req,res)=>{handle(req,res).catch(e=>{console.error('Request error recovered:',e&&e.message);json(res,500,{error:'server_error',note:'Something went wrong — please try again'})})});
server.on('clientError',(e,socket)=>{try{socket.end('HTTP/1.1 400 Bad Request\r\n\r\n')}catch(x){}});
/* Port busy (old server still open)? Automatically use the next free port and open the correct URL. */
let tries=0;
function listen(){
 server.once('error',e=>{
  if(e&&e.code==='EADDRINUSE'&&tries<20){tries++;console.log('Port '+port+' is busy (old EarthSense may still be open) — trying port '+(port+1)+' ...');port++;listen()}
  else{console.error('EarthSense could not start: '+(e&&e.message));console.error('Close other EarthSense windows and run EARTHSENSE-START-HERE.bat again.');process.exitCode=1}});
 server.listen(port,()=>{
  const url='http://localhost:'+port;
  console.log('');console.log('  EarthSense AI v30 is running');console.log('  Open in browser:  '+url);
  console.log('  AI: '+(AI?AI.provider:'Local rules — no AI (add free key in .env.local)'));
  console.log('  Keep this window open. Press Ctrl+C to stop.');console.log('');
  if(process.env.EARTHSENSE_OPEN==='1'){
   const cmd=process.platform==='win32'?'start "" "'+url+'"':process.platform==='darwin'?'open "'+url+'"':'xdg-open "'+url+'"';
   exec(cmd,()=>{})}})}
listen();
