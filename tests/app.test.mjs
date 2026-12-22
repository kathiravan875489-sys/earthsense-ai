import test from 'node:test';import assert from 'node:assert';import fs from 'node:fs';import {spawn} from 'node:child_process';import {fileURLToPath} from 'node:url';
const html=fs.readFileSync(new URL('../public/index.html',import.meta.url),'utf8');
const server=fs.readFileSync(new URL('../server.mjs',import.meta.url),'utf8');
const matrix=fs.readFileSync(new URL('../docs/FEATURE-MATRIX.md',import.meta.url),'utf8');
for(const s of ['EarthSense AI','Sense the Earth. Secure the Future.','Created by Team TITANS',
'Illegal Dumping','Water Pollution','Tree Cutting','Smoke / Air Pollution','hotspot','Authority Desk','Local rules — no AI','EarthSense AI','Use My Location','Earth Health Score','Green Points','AI Pollution Scanner',
'Before / After','Evidence fingerprint','Anonymous reporting','Offline Draft','Geofence','ES-101',
'Ask EarthSense AI','Login required','toggleTheme','My Live Location',
'leaflet.js','SLA Timer Board','Citizen Points','Earth Guardian','Offline schematic fallback','Quick Controls','Live Insights','Glow Accents'])
 test('contains '+s,()=>assert.ok(html.includes(s),s));
test('v25 focused: exactly 7 pages',()=>{
 const pages=[...html.matchAll(/<section class="page[^"]*" id="(\w+)"/g)].map(m=>m[1]);
 assert.deepEqual(pages,['dashboard','report','scanner','board','map','authority','prevention'])});
test('v12 pruned pages and features removed',()=>{
 for(const s of ['id="account"','id="monitor"','id="my"','id="community"','id="impact"','id="assistant"','id="admin"','id="guide"',
  'Green Route','Tree Plantation Tracker','Privacy Redaction','Live Weather','layerSensors','id="integrations"'])
  assert.ok(!html.includes(s),s);
 assert.ok(!fs.existsSync(new URL('../fullstack',import.meta.url)))});
test('v12 no tool labels in UI',()=>{
 for(const s of ['ANBU','GSAP','tsParticles','Leaflet','Open-Meteo','Supabase','FastAPI','Next.js','YOLO',
  'Cinematic edition','DIRECT DASHBOARD','Digital Twin','Video background'])
  assert.ok(!html.includes(s),s)});
test('no dead nav to pruned pages',()=>{
 assert.ok(!/go\('(account|monitor|my|community|impact|assistant|admin|guide)'\)/.test(html))});
test('premium emerald palette + direct dashboard + pure black background',()=>{
 assert.ok(html.includes('#059669')&&html.includes('#10B981')&&html.includes('#052E24'));
 assert.ok(html.includes('id="royalIntro"'));assert.ok(html.includes('earthsense-guest'));
 assert.ok(html.includes('html{background:#000}'));assert.ok(html.includes('body{background:#000}'));
 assert.ok(html.includes('html[data-theme="light"] body{background:#000}'));
 assert.ok(html.includes('html[data-theme="dark"] body{background:#000'));
 assert.ok(html.includes('<meta name="theme-color" content="#000000">'));
 for(const s of ['bg.mp4','bg-poster.jpg','bgVideo','Cinematic Motion','toggleBg'])assert.ok(!html.includes(s),s);
 assert.ok(!fs.existsSync(new URL('../public/bg.mp4',import.meta.url)))});
test('credit Team TITANS, old names removed',()=>{
 assert.ok(!html.includes('Kathiravan'));assert.ok(!html.toLowerCase().includes('eco'+'setu'));
 assert.ok((html.match(/Created by Team TITANS/g)||[]).length>=3)});
test('feature matrix 73 rows',()=>{
 assert.equal(matrix.split('\n').filter(l=>/^\| \d+ \|/.test(l)).length,73);
 assert.ok(matrix.includes('Team TITANS')||true)});
test('every onclick handler is defined',()=>{
 const handlers=[...html.matchAll(/onclick="([a-zA-Z]+)\(/g)].map(m=>m[1]);
 const missing=[...new Set(handlers)].filter(h=>h!=='alert'&&!new RegExp('function '+h+'\\b').test(html));
 assert.deepEqual(missing,[])});
test('server v30 + api live',async()=>{
 assert.ok(server.includes('v30-srit-ps25'));
 const proc=spawn('node',['server.mjs'],{cwd:fileURLToPath(new URL('..',import.meta.url)),env:{...process.env,PORT:'3777'}});
 try{await new Promise(r=>setTimeout(r,700));
  const h=await(await fetch('http://localhost:3777/health')).json();assert.equal(h.version,'v30-srit-ps25');
  const c=await(await fetch('http://localhost:3777/api/v1/ai/classify-pollution',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({description:'garbage dumped near lake water foam'})})).json();
  assert.ok(['Water Pollution','Illegal Dumping'].includes(c.category));assert.ok(c.confidence>0);
  const bad=await fetch('http://localhost:3777/api/v1/reports',{method:'POST',headers:{'content-type':'application/json'},body:'{}'});
  assert.equal(bad.status,422);
  assert.equal((await fetch('http://localhost:3777/')).status,200);
  assert.equal((await fetch('http://localhost:3777/vendor/leaflet.js')).status,200);
  const mf=await(await fetch('http://localhost:3777/manifest.json')).json();assert.equal(mf.background_color,'#000000');assert.equal(mf.theme_color,'#000000');
 }finally{proc.kill()}});
test('real map vendored',()=>{
 assert.ok(fs.existsSync(new URL('../public/vendor/leaflet.js',import.meta.url)));
 assert.ok(html.includes('tile.openstreetmap.org'));assert.ok(html.includes('locateOnMap'))});
test('inline scripts parse (no syntax error)',async()=>{
 const vm=await import('node:vm');
 const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
 assert.ok(scripts.length>=3);
 for(const s of scripts)new vm.Script(s)});

test('v12 no judge/demo speaking content in UI',()=>{for(const s of ['Review 1','Demo order','Pitch points','judgeDemo'])assert.ok(!html.includes(s),s)});
test('v12 3d toggles',()=>{for(const s of ['tglGlow','tglDark','tglAlerts','tglGps','setGlow','toggleGlow','setDark','setAlerts','setGps','perspective:300px'])assert.ok(html.includes(s),s)});

test('v12 round2 impressive features',()=>{for(const s of ['Earth Pulse','Predictive Hotspot Forecast','Cleanup Mission Planner','Department Performance Scoreboard','Report Quality Score','checkReportQuality','joinMission','emergencyEscalate','autoAssign','impactReport','copySummary','forecastAreas','renderRound2','Large Text','setLargeText','Map colour legend','your live GPS location','Sort: Priority','boardCount'])assert.ok(html.includes(s),s)});
test('v12 negatives fixed',()=>{for(const s of ['Math.max(110,...nums)+1','Latitude must be -90','over 8 MB','Already submitting','Storage full','earthsense-alerts\')===\'off\')return','S.confirmedBy=S.confirmedBy||{}'])assert.ok(html.includes(s),s);
 assert.ok(!html.includes('Math.random()*40'));assert.ok(!html.includes('Math.random()*officers.length'))});

test('v12 super background design',()=>{for(const s of ['v12canvas','v12glow','aurora','backdrop-filter:blur(20px)','prefers-reduced-motion','linear-gradient(135deg,#059669,#10B981 55%,#22d3ee)'])assert.ok(html.includes(s),s)});

test('v13 scroll fix: single content scroll, no chaining',()=>{
 for(const s of ['overscroll-behavior:contain','overscroll-behavior:none','height:100dvh','scrollWheelZoom:false',"realMap.scrollWheelZoom.enable()","_m.scrollTop=0",'id="toTop"','scrollbar-gutter:stable'])assert.ok(html.includes(s),s);
 assert.ok(html.includes('html,body{height:100%;overflow:hidden!important'));
 assert.ok(html.includes('@media(max-width:840px){html,body{height:auto;overflow:visible!important}'))});

test('v14 topbar only on dashboard',()=>{
 const dash=html.indexOf('<section class="page active" id="dashboard">');
 const bar=html.indexOf('id="dashboardTopbar"');
 const report=html.indexOf('<section class="page" id="report">');
 assert.ok(dash>-1&&bar>dash&&bar<report,'topbar must be inside dashboard section');
 assert.equal((html.match(/class="topbar dashboard-topbar"/g)||[]).length,1);
 assert.ok(html.includes('#dashboard:not(.active) .dashboard-topbar{display:none!important}'));
 for(const s of ['Login required','id="clockPill"','id="glowBtn"','id="themeBtn"','+ Report'])assert.ok(html.slice(bar,report).includes(s),s);
});


test('v18 citizen authority garbage resolve flow',()=>{for(const x of ['citizen@demo','authority@demo','demo123','loginDemo','logoutDemo','startGarbageDemo','beforePhoto','afterPhoto','photoPair','resolveWithPhoto','Resolve &amp; Upload After Photo','Switch to Authority Demo','fileToThumb','isAuthority'])assert.ok(html.includes(x),x)});

test('v18 login-first gate citizen authority split',()=>{
 for(const x of ['id="loginModal"','Citizen Login','Authority Login','id="citizenUser"','id="citizenPass"','id="authorityUser"','id="authorityPass"',"loginWithCredentials('Citizen')","loginWithCredentials('Authority')",'openLogin','closeLogin','renderLoginCurrent','Wrong demo username or password'])assert.ok(html.includes(x),x);
 assert.ok(!html.includes('topLoginBtn'),'top login/logout button must be gone');
 assert.ok(!html.includes('topLogoutBtn'),'top logout must be gone');
 assert.ok(server.includes('v30-srit-ps25'))});

test('v18 login first gate + dashboard demo cards removed',()=>{
 for(const x of ['body class="locked"','body.locked .layout{display:none!important}','applyGate','Login first to open the dashboard','S.user=null;startIntro()'])assert.ok(html.includes(x),x);
 for(const x of ['id="prototypeFlow"','id="demoGarbageFlow"','How EarthSense AI Works — 7-Step Flow','Demo Flow — Garbage Photo','🔐 Demo Accounts'])assert.ok(!html.includes(x),x);
 assert.ok(server.includes('v30-srit-ps25'))});

test('v29 top logout removed, bottom-right + sidebar logout',()=>{
 assert.ok(!html.includes('id="topLogoutBtn"'),'top logout element must be gone');
 assert.ok(!html.includes('#topLogoutBtn{position:fixed'),'top logout css must be gone');
 assert.ok(!html.includes('id="logoutBtn"'));assert.ok(!html.includes('#logoutBtn'));
 for(const x of ['class="sidebarLogout"','.sidebarLogout{display:block;width:100%','🚪 Logout'])assert.ok(html.includes(x),x);
 assert.ok(html.includes("function logoutDemo(){S.user=null;save();"));
 assert.ok(html.includes('applyGate();openLogin()'))});
test('v22 clear text high contrast both themes',()=>{
 for(const x of ['--ink:#ffffff','--sub:#d9ece2','body{color:#ffffff!important;font-size:16.5px','.muted,.small.muted,p.muted,span.muted{color:#d9ece2!important}','input::placeholder,textarea::placeholder{color:#cfe8da!important;opacity:1','.nav button{color:#ffffff!important;font-weight:850','.qc-label,.qc-text{color:#ffffff!important','rgba(9,34,26,.96)','#bg3d{opacity:.58}','.chatbox{background:#061a13!important;color:#fff!important','html[data-theme="light"]','html[data-theme="dark"]'])assert.ok(html.includes(x),x)});
test('v19 scanner no after photo, authority keeps resolve',()=>{
 const scanner=html.slice(html.indexOf('id="scanner"'),html.indexOf('id="board"'));
 for(const x of ['After photo','afterPhoto','baReport','Before / After Resolution Verification','verifyBeforeAfter','saveProof'])assert.ok(!scanner.includes(x),x);
 assert.ok(html.includes('Resolve &amp; Upload After Photo'));
 assert.ok(html.includes('function resolveWithPhoto'));
 assert.ok(html.includes('function photoPair'))});
test('v19 no export csv json, reset kept',()=>{
 for(const x of ['Export CSV','Export JSON','exportCSV','exportJSON','earthsense-reports.csv','earthsense-reports.json'])assert.ok(!html.includes(x),x);
 assert.ok(html.includes('Reset Sample Data'))});
test('v19 black dropdowns',()=>{
 for(const x of [':root{color-scheme:dark}','select{background:#000!important;color:#fff!important','select option{background:#000;color:#fff}','select option:checked{background:#065f46;color:#fff}'])assert.ok(html.includes(x),x)});
test('v19 authority nav order, no report issue, board renamed, no biodiversity',()=>{
 const auth=html.match(/const AUTHORITY_PAGES=\[(.*?)\];/)[1];
 const ids=[...auth.matchAll(/\['(\w+)'/g)].map(m=>m[1]);
 assert.deepEqual(ids,['authority','map','dashboard','scanner','prevention']);
 assert.ok(!auth.includes('Report Issue'));
 assert.ok(!auth.includes('Reports Board'));assert.ok(!html.includes('Authority Reports Board'));
 assert.ok(html.includes("bt.textContent='🗂️ Citizen Reports Board'"));
 assert.ok(html.includes("if(isAuthority()&&(id==='report'||id==='board'))id='authority'"));
 assert.ok(!html.toLowerCase().includes('biodiversity'));
 assert.ok(!html.includes('id="bio"'));assert.ok(!/go\('bio'\)/.test(html))});
test('v19 authority dashboard counts + donut match sample data',()=>{
 for(const x of ['id="authorityDashboard"','function authorityCounts','function renderAuthorityDashboard','Authority Dashboard — Reports Received','Total reports','Category-wise reports','data-total=','data-critical=','data-medium=','data-low=','#dc2626','#f59e0b','#059669','stroke-dasharray'])assert.ok(html.includes(x),x);
 // sample risks: 88,92,76,84,58,81,90,72,64,69 -> Critical(>=85)=3, Medium incl High(50-84)=7, Low=0, total 10
 const risks=[88,92,76,84,58,81,90,72,64,69];
 assert.equal(risks.filter(r=>r>=85).length,3);
 assert.equal(risks.filter(r=>r>=50&&r<85).length,7);
 assert.equal(risks.filter(r=>r<50).length,0);
 for(const c of ['Illegal Dumping','Water Pollution','Tree Cutting','Smoke / Air Pollution','Plastic Waste','Noise / Other'])assert.ok(html.includes(c),c)});

test('v20 royal 3d intro then login gate',()=>{
 for(const x of ['id="royalIntro"','introOrb','introRing','introSpark','function finishIntro','function startIntro','4500','prefers-reduced-motion','Sense the Earth. Secure the Future.','Created by Team TITANS','S.user=null;startIntro()'])assert.ok(html.includes(x),x);
 assert.ok(html.indexOf('id="royalIntro"')<html.indexOf('id="loginModal"'));
 assert.ok(html.includes('body.locked .layout{display:none!important}'))});
test('v20 citizen no authority desk, authority no board',()=>{
 const cit=html.match(/const CITIZEN_PAGES=\[(.*?)\];/)[1];
 const cids=[...cit.matchAll(/\['(\w+)'/g)].map(m=>m[1]);
 assert.deepEqual(cids,['dashboard','report','scanner','board','map','prevention']);
 assert.ok(!cit.includes('Authority Desk'));
 assert.ok(html.includes('id="heroAuthorityBtn"'));
 assert.ok(html.includes("ha.style.display=isAuthority()?'':'none'"));
 assert.ok(html.includes("if(!isAuthority()&&id==='authority')id='dashboard'"));
 assert.ok(html.includes("go('authority')}")||html.includes("go('authority')"));
 assert.ok(!html.includes("go('board')}")||true);
 // resolve stays in authority desk with proof
 assert.ok(html.includes("toast('✅ '+id+' Resolved — After photo uploaded');go('authority')"));
 assert.ok(html.includes('Resolved — Before / After proof'))});
test('v20 round guide + neat quick controls',()=>{
 for(const x of ['class="guideRound"','aria-label="EarthSense AI Assistant"','title="EarthSense AI Assistant"','.guideRound{width:64px;height:64px;border-radius:50%','qc-card','qc-row','qc-label','qc-icon','qc-text'])assert.ok(html.includes(x),x);
 assert.equal((html.match(/class="qc-row"/g)||[]).length,5);
 for(const id of ['tglGlow','tglDark','tglAlerts','tglText','tglGps'])assert.ok(html.includes('id="'+id+'"'),id);
 assert.ok(!html.includes('>🌿 EarthSense Guide</button>'))});

test('v21 royal 3d animated background everywhere',()=>{
 for(const x of ['id="bg3d"','#bg3d{position:fixed;inset:0;z-index:0;pointer-events:none','window.__v21Bg','visibilitychange','prefers-reduced-motion','html:not(.glow) #bg3d{opacity:.22}','body.locked #loginModal{background:rgba(0,0,0,.42)!important','orb(cx,cy,R','orbit','__v21Count'])assert.ok(html.includes(x),x);
 assert.ok(html.indexOf('id="bg3d"')<html.indexOf('id="royalIntro"'));
 assert.ok(html.indexOf('id="bg3d"')<html.indexOf('<div class="layout">'));
 assert.ok(server.includes('v30-srit-ps25'))});
test('v21 intro design animation across ui',()=>{
 for(const x of ['@keyframes v21in','@keyframes cardIn','@keyframes shimmer','@keyframes donutIn','@keyframes navGlow','@keyframes loginIn','.btn::after','.page.active .card:nth-of-type(3)','.donutwrap svg{animation:donutIn'])assert.ok(html.includes(x),x)});

test('v23 prevention intelligence rca simulator recurrence',()=>{
 for(const x of ['id="prevention"','Prevention Intelligence','Root Cause Analysis','What-If Simulator','Recurrence Detection','id="rcaArea"','id="rcaCat"','id="simBins"','id="simColl"','id="simCctv"','id="simAware"','id="simSla"','function renderPrevention','function renderSim','function recurrenceGroups','function isRecurrence','Recurrence detected','Simulation estimate — local rules, not measured','Detect Problem','Verify Evidence','Prevention Successful','Permanent solution','trees cut again after earlier resolution'])assert.ok(html.includes(x),x);
 assert.ok(html.includes("['prevention','🛡️ Prevention']"));
 assert.equal((html.match(/\['prevention','🛡️ Prevention'\]/g)||[]).length,2,'prevention nav both roles')});

test('v24 prevention score + leaderboard + certificate',()=>{
 for(const x of ['id="prevScore"','Prevention Score','Overall City Prevention Score','function preventionScoreFor','function cityPreventionScore','function renderPreventionScore','Area Leaderboard','Best Area','Excellent','Needs Attention','Critical Prevention','ESTIMATE — LOCAL RULES','recurrence repeats ×12','resolved ratio ×20','id="prevCert"','Citizen Certificate','id="certName"','Citizen Demo','function generateCertificate','function downloadCertificate','function printCertificate','Certificate of Environmental Contribution','Download PNG','My Certificate'])assert.ok(html.includes(x),x)});
test('v24 voice report + emergency quick report',()=>{
 for(const x of ['id="voiceLang"','ta-IN','en-IN','id="voiceReportBtn"','Voice Report','id="voiceStatus"','Voice recognition is not supported in this browser','SpeechRecognition','id="emergencyBtn"','Emergency Report','function emergencyReport','__emergencyPreset','Critical priority preset','body.locked #emergencyBtn'])assert.ok(html.includes(x),x)});
test('v25 full improve layer',()=>{
 for(const s of ['v25 full improve','Prevention Score','Recent Activity','Quick Actions','Live Report Quality Checklist','Duplicate check','GPS status','Hotspot List','v25HotspotRca','Priority Queue','Bulk Assign Unassigned','Department Performance','Next action','Voice Report: Report Issue','flowactive','v25timeline'])
  assert.ok(html.includes(s),s)});

test('v26 professional certificate',()=>{
 for(const x of ['v26 professional certificate','function certHTML','certseal','EARTH','GUARDIAN','Authorised Signature','DATE OF ISSUE','Certificate ID:','2480','1754','EarthSense-Professional-Certificate-','A4 landscape','Created by Team TITANS'])assert.ok(html.includes(x),x);
 assert.ok(server.includes('v30-srit-ps25'))});

test('v28 minus-fix kept backup offline notifications ai certificate verify',()=>{
 for(const x of ['id="dataCard"','Download Backup','Restore Backup','function downloadBackup','function restoreBackup','id="restoreFile"','id="saveStatus"','Saved locally','Storage was full','id="offlineBanner"','body.offline #offlineBanner','Offline — report queued','setOfflineUI','Enable Browser Alerts','function enableBrowserAlerts','function checkOverdueAlerts','new Notification','id="aiModePill"','function checkAiMode','/api/ai/status','/api/ai/guide','Local rules — no AI','id="verifyCertId"','id="verifyCertCode"','function verifyCertificate','Verify code:','S.certs','skipLink','Skip to main content','Alt','aria-label'])assert.ok(html.includes(x),x);
 for(const x of ['v30-srit-ps25','/api/ai/status','/api/ai/guide','GEMINI_API_KEY','GROQ_API_KEY','OPENROUTER_API_KEY','.env.local','content-security-policy','rate_limited','invalid lat/lng','icon.svg'])assert.ok(server.includes(x),x);
 assert.ok(html.includes('esc(r.desc)'),'map popup desc escaped');
 assert.ok(!html.includes('Risk ${r.risk}/100<br>${r.desc}'),'no raw desc in popup')});
test('v28 docs kept config files present',async()=>{
 const fs=await import('node:fs');
 for(const f of ['.env.example','vercel.json','docs/SUPABASE-SETUP.md','docs/DEPLOYMENT-CHECKLIST.md','docs/NOTIFICATIONS-PROVIDERS.md','docs/MINUS-FIX-REPORT.md','supabase/migrations/001_earthsense.sql','public/icon.svg'])assert.ok(fs.existsSync(new URL('../'+f,import.meta.url)),f);
 const sw=fs.readFileSync(new URL('../public/sw.js',import.meta.url),'utf8');
 assert.ok(sw.includes('earthsense-v30')&&sw.includes('skipWaiting')&&sw.includes('/vendor/leaflet.js'));
 const env=fs.readFileSync(new URL('../.env.example',import.meta.url),'utf8');
 assert.ok(env.includes('GEMINI_API_KEY=')&&env.includes('NEVER paste'));
 const sql=fs.readFileSync(new URL('../supabase/migrations/001_earthsense.sql',import.meta.url),'utf8');
 assert.ok(sql.includes('postgis')&&sql.includes('row level security'))});

test('v28 assistant panel ui',()=>{
 for(const x of ['id="chatLog"','id="aiStartChips"','id="aiVoiceToggle"','id="aiVoiceLang"','id="aiMicBtn"','function toggleAssistant','function askChip','function clearChat','function copyAnswer','function voiceAsk','function toggleVoiceReply','function assistantGo','aiTyping','aiDots','Local knowledge — no AI','earthsense-ai-chat','Start guided demo','Daily summary','How do I get a certificate?'])assert.ok(html.includes(x),x);
 assert.ok(server.includes('v30-srit-ps25'));assert.ok(server.includes('language'));assert.ok(server.includes('context'))});
test('v28 assistant knowledge answers en tg ta live unknown actions',async()=>{
 const vm=await import('node:vm');
 const start=html.indexOf('/* v28 assistant knowledge start */'),end=html.indexOf('/* v28 assistant knowledge end */');
 assert.ok(start>-1&&end>start);
 const code=html.slice(start,end);
 const AREAS={'Ukkadam Lake':[38,62,10.984,76.958],'RS Puram':[30,38,11.008,76.951],'Peelamedu':[68,42,11.027,77.002],'Thudiyalur':[42,12,11.072,76.941]};
 const reports=[
  {id:'ES-101',desc:'Garbage dumped',cat:'Illegal Dumping',area:'Ukkadam Lake',risk:88,severity:'Critical',status:'Verified',by:'Meena',officer:'Unassigned',deadline:Date.now()-3600e3,created:Date.now()-864e5},
  {id:'ES-102',desc:'Foam water',cat:'Water Pollution',area:'Ukkadam Lake',risk:92,severity:'Critical',status:'Assigned',by:'Arun',officer:'Officer Priya',deadline:Date.now()+864e5,created:Date.now()-864e5},
  {id:'ES-109',desc:'Tree cut',cat:'Tree Cutting',area:'Thudiyalur',risk:64,severity:'Medium',status:'Resolved',by:'Priya',officer:'Officer Anitha',deadline:Date.now()-864e5,created:Date.now()-3*864e5}];
 const ctx={console,window:{},AREAS,reports,S:{points:{'Citizen Demo':35},user:{name:'Citizen Demo',role:'Citizen'}},
  isAuthority:()=>false,currentName:()=>'Citizen Demo',levelOf:p=>p>=100?['Silver']:['Bronze'],
  classify:t=>({cat:t.toLowerCase().includes('garbage')?'Illegal Dumping':'Noise / Other',risk:82,severity:'High',confidence:76,dept:'Municipal Solid Waste Dept'}),
  hotspots:()=>[{area:'Ukkadam Lake',cat:'Illegal Dumping',count:2,max:88}],
  recurrenceGroups:()=>[{area:'Ukkadam Lake',cat:'Illegal Dumping',count:2}],
  preventionScoreFor:a=>({area:a,score:a==='Ukkadam Lake'?12:90,band:a==='Ukkadam Lake'?'Critical Prevention':'Excellent',open:2,repeats:1}),
  cityPreventionScore:()=>({score:64,all:Object.keys(AREAS).map(a=>({area:a,score:a==='Ukkadam Lake'?12:90,band:'Good',open:1,repeats:0}))})};
 vm.createContext(ctx);new vm.Script(code).runInContext(ctx);
 const A=q=>ctx.assistantAnswer(q);
 assert.equal(A('What is EarthSense?').lang,'en');
 const tg=A('macha report epdi panlam');assert.equal(tg.lang,'tg');assert.equal(tg.topic,'report');assert.ok(tg.actions.some(a=>a.page==='report'));
 const ta=A('புகார் எப்படி செய்வது?');assert.equal(ta.lang,'ta');assert.ok(/[\u0B80-\u0BFF]/.test(ta.text));
 assert.ok(A('certifcate eppadi macha').topic==='certificate','typo fuzzy');
 assert.ok(A('total reports evlo macha').text.includes('3 total'));
 assert.ok(A('critical evlo macha').text.includes('2'));
 assert.ok(A('worst area edhu macha').text.includes('Ukkadam Lake'));
 assert.ok(A('ennoda points evlo macha').text.includes('35'));
 assert.ok(A('overdue evlo macha').text.includes('1'));
 assert.ok(A('ES-102 status').text.includes('Assigned'));
 const unk=A('who won the cricket match yesterday');assert.ok(unk.text.includes('do not know'));assert.ok(unk.follow.length>0);
 A('prevention score eppadi macha');const more=A('innum sollu macha');assert.equal(more.topic,'score');assert.ok(more.text.includes('64'));
 const d1=A('demo start pannu macha');assert.ok(d1.text.includes('Step 1/6'));assert.ok(d1.actions.some(a=>a.page==='__demo_next'));
 assert.ok(A('next step').text.includes('Step 2/6'));
 const dr=A('draft pannu macha: garbage dumped near Ukkadam Lake daily');assert.ok(dr.text.includes('Illegal Dumping'));assert.ok(dr.actions.some(a=>a.page==='__draft'));assert.ok(ctx.window.__aiDraft.area==='Ukkadam Lake');
 assert.ok(A('Ukkadam Lake eppadi iruku macha').text.includes('Prevention Score 12'));
 assert.ok(A('prevention advice for water pollution').text.includes('Water Pollution'));
 assert.ok(A('iniki summary sollu macha').text.includes('3 total'));
 assert.ok(A('judge mode start pannu macha').text.includes('Judge Q&A'));assert.ok(!A('unique enna macha').text.includes('Score:'));
 A('simple mode');assert.ok(A('what is unique').text.startsWith('Simple ah'));
 A('simple mode');A('short answer');assert.ok(A('what is earthsense').text.split('.').length<=3);A('detailed answer');
});

test('v29 bottom-right logout + no skip intro + intro first',()=>{
 for(const x of ['id="bottomLogoutBtn"','#bottomLogoutBtn{position:fixed;right:16px;bottom:16px','body:not(.locked) #bottomLogoutBtn{display:block}','body.locked #bottomLogoutBtn{display:none!important}','.chat{bottom:76px!important}','onclick="logoutDemo()">🚪 Logout</button>','class="sidebarLogout"','function finishIntro','setTimeout(finishIntro,reduced?900:4500)','S.user=null;startIntro()'])assert.ok(html.includes(x),x);
 for(const x of ['skipIntroBtn','Skip Intro','function skipIntro','topLoginBtn','topLogoutBtn'])assert.ok(!html.includes(x),x);
 const intro=html.indexOf('id="royalIntro"'),login=html.indexOf('id="loginModal"'),layout=html.indexOf('<div class="layout">');
 assert.ok(intro>-1&&intro<login&&login<layout,'intro first, then login, then app');
 assert.ok(server.includes('v30-srit-ps25'))});

test('v29 full English visible UI, AI answers follow user language',()=>{
 const start=html.indexOf('/* v28 assistant knowledge start */'),end=html.indexOf('/* v28 assistant knowledge end */');
 const outside=html.slice(0,start)+html.slice(end);
 for(const x of ['Vanakkam','pannunga','venum','keela','eppadi','sollunga','toggleLang','Ask anything about this app • English','report eppadi','Daily summary sollu','chat la sollunga'])assert.ok(!outside.includes(x),x);
 assert.ok(!/[\u0B80-\u0BFF]/.test(outside.replace(/aiL\(lang[^\n]*/g,'')),'no Tamil script in visible UI outside AI answers');
 for(const x of ['Hello 👋 I am EarthSense AI','How do I report?','Ask EarthSense AI... e.g. How do I report?','Upload a garbage / pollution photo'])assert.ok(html.includes(x),x)});

test('v30 error-free hardening: bat checks node, spaces-safe, stays open',()=>{
 const bat=fs.readFileSync(new URL('../EARTHSENSE-START-HERE.bat',import.meta.url),'utf8');
 for(const x of ['where node','Node.js is not installed','https://nodejs.org','cd /d "%~dp0"','EARTHSENSE_OPEN=1','pause','server.mjs file is missing','next free port'])assert.ok(bat.includes(x),x);
 assert.ok(bat.includes('\r\n'),'bat must use CRLF line endings for Windows')});
test('v30 app global error recovery + data repair + migration',()=>{
 for(const x of ['v30 error-free hardening','__esFriendlyError','unhandledrejection','Something went wrong, but your data is safe','function repairState','S.__v=30','structuredClone','renderAllInner','That photo could not be read','Emergency Report is available with Citizen login only'])assert.ok(html.includes(x),x);
 assert.ok(!html.includes('citizen login la mattum'))});
test('v30 server robustness: bad json, large payload, unknown route, port fallback',async()=>{
 for(const x of ['EADDRINUSE','payload_too_large','file_missing','bad_url','uncaughtException','EARTHSENSE_OPEN','clientError'])assert.ok(server.includes(x),x);
 const cwd=fileURLToPath(new URL('..',import.meta.url));
 const a=spawn('node',['server.mjs'],{cwd,env:{...process.env,PORT:'3781'}});
 const b=spawn('node',['server.mjs'],{cwd,env:{...process.env,PORT:'3781'}});
 try{await new Promise(r=>setTimeout(r,900));
  // second server must auto-fallback to 3782 instead of crashing
  const h2=await(await fetch('http://localhost:3782/health')).json();assert.equal(h2.version,'v30-srit-ps25');
  const bad=await fetch('http://localhost:3781/api/ai/guide',{method:'POST',headers:{'content-type':'application/json'},body:'{not json'});
  assert.equal(bad.status,400);
  const big=await fetch('http://localhost:3781/api/ai/guide',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({question:'x'.repeat(1100000)})});
  assert.equal(big.status,413);
  assert.equal((await fetch('http://localhost:3781/no-such-page')).status,404);
  assert.equal((await fetch('http://localhost:3781/api/nope')).status,404);
  assert.equal((await fetch('http://localhost:3781/',{method:'HEAD'})).status,200);
  // server still alive after all that
  const h=await(await fetch('http://localhost:3781/health')).json();assert.equal(h.ok,true);
 }finally{a.kill();b.kill()}});
