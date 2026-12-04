/* =========================================================
   La Cabane – CRM · web app
   Remplace l'environnement Claude (window.claude) par Supabase (données, fichiers, connexion)
   et par les API Google (Gmail, Agenda) avec la connexion Google de l'utilisateur.
   ========================================================= */
(function(){
const CF=window.CRM_CONFIG;window.__WEB=true;const NEWPW=/type=(recovery|invite|signup|magiclink)/.test(location.hash);
const sb=window.supabase.createClient(CF.supabaseUrl,CF.supabaseKey,{auth:{persistSession:true,autoRefreshToken:true}});window.__sb=sb;
let ME=null;
/* ---------- base de données (sous-ensemble de l'API utilisée par le CRM) ---------- */
const store={},loaded={},loading={},listeners={},docListeners={};
const mkDoc=(id,data)=>({id,exists:data!=null,data:()=>data==null?undefined:JSON.parse(JSON.stringify(data))});
const snap=col=>({docs:Object.entries(store[col]||{}).map(([id,d])=>mkDoc(id,d)),metadata:{fromCache:false}});
function emit(col,id){(listeners[col]||[]).forEach(f=>{try{f(snap(col))}catch(e){console.error(e)}});
  const dl=docListeners[col]||{};const fire=k=>(dl[k]||[]).forEach(f=>{try{f(Object.assign(mkDoc(k,store[col]&&store[col][k]),{metadata:{fromCache:false}}))}catch(e){console.error(e)}});
  if(id!=null)fire(id);else Object.keys(dl).forEach(fire)}
async function load(col){if(loaded[col])return;if(loading[col])return loading[col];
  loading[col]=(async()=>{const m={};for(let i=0;;i+=1000){const{data,error}=await sb.from('crm_docs').select('id,data').eq('col',col).range(i,i+999);if(error)throw error;data.forEach(r=>m[r.id]=r.data);if(data.length<1000)break}
    store[col]=Object.assign(m,store[col]&&Object.fromEntries(Object.entries(store[col]).filter(([k])=>!(k in m))));loaded[col]=true})();return loading[col]}
async function setDoc(col,id,data){const clean=JSON.parse(JSON.stringify(data));(store[col]=store[col]||{})[id]=clean;emit(col,id);
  const{error}=await sb.from('crm_docs').upsert({col,id,data:clean,updated_at:new Date().toISOString(),updated_by:ME&&ME.email});if(error){console.error(error);throw Object.assign(new Error(error.message),{code:'write_failed'})}}
async function delDoc(col,id){if(store[col])delete store[col][id];emit(col,id);const{error}=await sb.from('crm_docs').delete().eq('col',col).eq('id',id);if(error)throw Object.assign(new Error(error.message),{code:'write_failed'})}
function collection(col){return{
  onSnapshot(cb,err){(listeners[col]=listeners[col]||[]).push(cb);load(col).then(()=>cb(snap(col))).catch(e=>{console.error(e);err&&err(e)});return()=>{listeners[col]=listeners[col].filter(f=>f!==cb)}},
  async get(){await load(col);return snap(col)},
  doc(id){return{set:d=>setDoc(col,id,d),delete:()=>delDoc(col,id),async get(){await load(col);return mkDoc(id,store[col][id])},
    onSnapshot(cb,err){const dl=docListeners[col]=docListeners[col]||{};(dl[id]=dl[id]||[]).push(cb);load(col).then(()=>cb(Object.assign(mkDoc(id,store[col][id]),{metadata:{fromCache:false}}))).catch(e=>{console.error(e);err&&err(e)});return()=>{}}}}}}
const db={collection,doc(path){const[c,...r]=path.split('/');return collection(c).doc(r.join('/'))}};
function realtime(){sb.channel('crm_docs').on('postgres_changes',{event:'*',schema:'public',table:'crm_docs'},p=>{const r=p.new&&p.new.col?p.new:p.old;if(!r||!r.col)return;const col=r.col;if(!loaded[col])return;
  if(p.eventType==='DELETE'){if(store[col]&&r.id in store[col]){delete store[col][r.id];emit(col,r.id)}}else{const cur=store[col][r.id];if(JSON.stringify(cur)!==JSON.stringify(p.new.data)){store[col][r.id]=p.new.data;emit(col,r.id)}}}).subscribe()}
/* ---------- fichiers ---------- */
const urls={},pend=new Set();let tmr=null;
function signLater(id){pend.add(id);if(tmr)return;tmr=setTimeout(async()=>{tmr=null;const L=[...pend];pend.clear();if(!L.length)return;
  const{data}=await sb.storage.from(CF.bucket).createSignedUrls(L,6*3600);(data||[]).forEach(x=>{if(x.signedUrl)urls[x.path]={u:x.signedUrl,at:Date.now()}});if(typeof rerender==='function')rerender();else if(typeof render==='function')render()},80)}
window.__assetUrl=id=>{const c=urls[id];if(c&&Date.now()-c.at<5*3600e3)return c.u;signLater(id);return c?c.u:''};
const rid=()=>Array.from(crypto.getRandomValues(new Uint8Array(18)),b=>'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'[b%62]).join('');
const assets={async upload(blob,o={}){const id=rid();const type=o.type||blob.type||'application/octet-stream';const{error}=await sb.storage.from(CF.bucket).upload(id,blob,{contentType:type,upsert:false});
    if(error)throw Object.assign(new Error(error.message),{code:/size|large/i.test(error.message)?'too_large':'upload_failed'});const{data}=await sb.storage.from(CF.bucket).createSignedUrl(id,6*3600);if(data)urls[id]={u:data.signedUrl,at:Date.now()};return{id,contentType:type,sizeBytes:blob.size}},
  async delete(id){await sb.storage.from(CF.bucket).remove([id])},
  async uploadWithId(id,blob,type){const{error}=await sb.storage.from(CF.bucket).upload(id,blob,{contentType:type||blob.type,upsert:true});if(error)throw error}};
/* ---------- téléchargements ---------- */
const downloads={async save({filename,data}){const b=data instanceof Blob?data:new Blob([data]);const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=filename;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},2000);return{status:'saved'}}};
/* ---------- Google (Gmail, Agenda) ---------- */
let tok=JSON.parse(localStorage.getItem('crm_gtok')||sessionStorage.getItem('crm_gtok')||'null'),tc=null;
const gClient=()=>(typeof CFG!=='undefined'&&CFG.reglages&&CFG.reglages.commun&&CFG.reglages.commun.googleClientId)||CF.googleClientId||localStorage.getItem('crm_gclient')||'';
const SCOPES='https://www.googleapis.com/auth/gmail.readonly https://www.googleapis.com/auth/calendar.events https://www.googleapis.com/auth/contacts.readonly';
function loadGis(){return window.google&&google.accounts?Promise.resolve():new Promise((res,rej)=>{const s=document.createElement('script');s.src='https://accounts.google.com/gsi/client';s.onload=res;s.onerror=rej;document.head.appendChild(s)})}
window.__gConnect=async function(){const id=gClient();if(!id)throw Object.assign(new Error('client'),{code:'no_client'});await loadGis();
  return new Promise((res,rej)=>{tc=google.accounts.oauth2.initTokenClient({client_id:id,scope:SCOPES,callback:r=>{if(r.error)return rej(Object.assign(new Error(r.error),{code:'needs_reauth'}));tok={t:r.access_token,exp:Date.now()+(r.expires_in-60)*1000};localStorage.setItem('crm_gtok',JSON.stringify(tok));localStorage.setItem('crm_gok','1');res(true);try{window.dispatchEvent(new Event('crm-google'))}catch(_){}}});
    tc.requestAccessToken({prompt:localStorage.getItem('crm_gok')?'':'consent',login_hint:ME&&ME.email||undefined})})};
window.__gState=()=>tok&&tok.exp>Date.now()?'connecté':(localStorage.getItem('crm_gok')?'à reconnecter':'non connecté');
async function gfetch(url,opt={}){if(!tok||tok.exp<Date.now())throw Object.assign(new Error('google'),{code:'needs_reauth'});
  const r=await fetch(url,Object.assign({},opt,{headers:Object.assign({Authorization:'Bearer '+tok.t,'Content-Type':'application/json'},opt.headers||{})}));if(r.status===401){tok=null;localStorage.removeItem('crm_gtok');throw Object.assign(new Error('google'),{code:'needs_reauth'})}
  if(!r.ok)throw Object.assign(new Error('google '+r.status),{code:r.status===404||r.status===410?'not_found':'upstream_error'});if(r.status===204)return{};const t=await r.text();return t?JSON.parse(t):{}}
const b64=s=>{try{return decodeURIComponent(escape(atob(String(s).replace(/-/g,'+').replace(/_/g,'/'))))}catch(_){return''}};
function plain(p){if(!p)return'';if(p.mimeType==='text/plain'&&p.body&&p.body.data)return b64(p.body.data);for(const q of p.parts||[]){const t=plain(q);if(t)return t}if(p.mimeType==='text/html'&&p.body&&p.body.data)return b64(p.body.data).replace(/<br\s*\/?>/gi,'\n').replace(/<\/(p|div|tr)>/gi,'\n').replace(/<[^>]+>/g,'').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&');return''}
const isoLocal=s=>new Date(s).toISOString();
const G='https://www.googleapis.com/';
/* Google Contacts (lecture seule) : tout le carnet + libellés */
window.__gContacts=async function(){if(!tok||tok.exp<Date.now())await window.__gConnect();const P='https://people.googleapis.com/v1/';let people=[],pt='';
  do{const j=await gfetch(P+'people/me/connections?pageSize=1000&personFields=names,phoneNumbers,emailAddresses,addresses,organizations,biographies,memberships'+(pt?'&pageToken='+encodeURIComponent(pt):''));people=people.concat(j.connections||[]);pt=j.nextPageToken||''}while(pt);
  let groups=[];try{groups=(await gfetch(P+'contactGroups?pageSize=200')).contactGroups||[]}catch(_){}return{people,groups}};
const mcp={async callTool(server,tool,a={}){
  if(server==='Gmail'&&tool==='search_threads'){const j=await gfetch(G+`gmail/v1/users/me/threads?q=${encodeURIComponent(a.query||'')}&maxResults=${a.pageSize||20}`);return{payload:{threads:(j.threads||[]).map(t=>({id:t.id,snippet:t.snippet}))}}}
  if(server==='Gmail'&&tool==='get_thread'){const j=await gfetch(G+`gmail/v1/users/me/threads/${encodeURIComponent(a.threadId)}?format=full`);
    return{payload:{messages:(j.messages||[]).map(m=>{const h=n=>((m.payload&&m.payload.headers)||[]).find(x=>x.name.toLowerCase()===n);return{id:m.id,subject:(h('subject')||{}).value||'',from:(h('from')||{}).value||'',date:(h('date')||{}).value||'',snippet:m.snippet||'',plaintextBody:plain(m.payload)}})}}}
  if(server==='Google Calendar'&&tool==='list_events'){const cal=encodeURIComponent(a.calendarId||'primary');const q=new URLSearchParams({singleEvents:'true',orderBy:'startTime',maxResults:String(a.pageSize||250)});if(a.startTime)q.set('timeMin',isoLocal(a.startTime));if(a.endTime)q.set('timeMax',isoLocal(a.endTime));
    const j=await gfetch(G+`calendar/v3/calendars/${cal}/events?`+q);return{payload:{events:j.items||[]}}}
  if(server==='Google Calendar'&&tool==='create_event'){const cal=encodeURIComponent(a.calendarId||'primary');const body={summary:a.summary,description:a.description||'',location:a.location||''};
    if(a.allDay){body.start={date:a.startTime.slice(0,10)};body.end={date:a.endTime.slice(0,10)}}else{body.start={dateTime:a.startTime,timeZone:'Europe/Paris'};body.end={dateTime:a.endTime,timeZone:'Europe/Paris'}}
    const j=await gfetch(G+`calendar/v3/calendars/${cal}/events`,{method:'POST',body:JSON.stringify(body)});return{payload:j}}
  if(server==='Google Calendar'&&tool==='update_event'){const cal=encodeURIComponent(a.calendarId||'primary');const body={summary:a.summary,description:a.description||'',location:a.location||''};
    if(a.allDay){body.start={date:a.startTime.slice(0,10),dateTime:null};body.end={date:a.endTime.slice(0,10),dateTime:null}}else{body.start={dateTime:a.startTime,timeZone:'Europe/Paris',date:null};body.end={dateTime:a.endTime,timeZone:'Europe/Paris',date:null}}
    const j=await gfetch(G+`calendar/v3/calendars/${cal}/events/${encodeURIComponent(a.eventId)}`,{method:'PATCH',body:JSON.stringify(body)});return{payload:j}}
  if(server==='Google Calendar'&&tool==='delete_event'){const cal=encodeURIComponent(a.calendarId||'primary');try{await gfetch(G+`calendar/v3/calendars/${cal}/events/${encodeURIComponent(a.eventId)}`,{method:'DELETE'})}catch(e){if(e.code!=='not_found')throw e}return{payload:{}}}
  throw Object.assign(new Error('outil'),{code:'not_in_manifest'})}};
/* reconnexion Google automatique : au premier clic après expiration du jeton (Google exige un geste) */
let gReco=0;document.addEventListener('click',()=>{if(!localStorage.getItem('crm_gok')||(tok&&tok.exp>Date.now()+90e3)||Date.now()-gReco<60e3)return;gReco=Date.now();window.__gConnect().catch(()=>{})},true);
setInterval(()=>{if(localStorage.getItem('crm_gok')&&tok&&tok.exp<Date.now()+90e3){const b=document.getElementById('gExp');if(!b&&document.body){const d=document.createElement('div');d.id='gExp';d.style.cssText='position:fixed;bottom:84px;left:50%;transform:translateX(-50%);z-index:70;background:#232D52;color:#fff;padding:10px 16px;border-radius:999px;font:500 13px Montserrat,sans-serif;box-shadow:0 8px 24px #0004;cursor:pointer';d.textContent='Touchez ici pour garder Google Agenda relié';d.onclick=()=>d.remove();document.body.appendChild(d)}}else{const b=document.getElementById('gExp');if(b)b.remove()}},30e3);
/* ---------- connexion ---------- */
const user={async can(){return true},async id(){return ME&&ME.email}};
const caps={db,assets,downloads,mcp,user};
function startApp(){window.claude={use:async n=>{if(caps[n])return caps[n];throw Object.assign(new Error('indisponible'),{code:'unavailable'})}};realtime();
  for(const f of ['app.js','web.js']){const s=document.createElement('script');s.src=f+'?v='+(window.CRM_VERSION||'1');s.async=false;document.body.appendChild(s)}}
const box=document.getElementById('login');
function showLogin(msg,mode){box.hidden=false;box.innerHTML=`<form class="lg" autocomplete="on"><img src="logo.png" alt="La Cabane Immobilière"><h1>CRM</h1>
  ${mode==='new'?`<p>Choisissez votre nouveau mot de passe.</p><input type="password" name="p" placeholder="Nouveau mot de passe" minlength="8" required autocomplete="new-password"><button>Enregistrer</button>`:
  `<input type="email" name="e" placeholder="E-mail" required autocomplete="username"><input type="password" name="p" placeholder="Mot de passe" required autocomplete="current-password"><button>Se connecter</button><a href="#" data-forgot>Mot de passe oublié ?</a><a href="#" data-first>Première connexion : recevoir mon lien</a>`}
  <p class="msg">${msg||''}</p></form>`;
  const f=box.querySelector('form');f.onsubmit=async ev=>{ev.preventDefault();const m=f.querySelector('.msg');m.textContent='…';
    if(mode==='new'){const{error}=await sb.auth.updateUser({password:f.p.value});if(error){m.textContent=error.message;return}location.hash='';return check()}
    const{error}=await sb.auth.signInWithPassword({email:f.e.value.trim(),password:f.p.value});if(error){m.textContent='E-mail ou mot de passe incorrect.';return}check()};
  const fs=box.querySelector('[data-first]');if(fs)fs.onclick=async ev=>{ev.preventDefault();const e=f.e.value.trim().toLowerCase();const m=f.querySelector('.msg');if(!e){m.textContent='Saisissez d\'abord votre e-mail.';return}
    const{error}=await sb.auth.signInWithOtp({email:e,options:{emailRedirectTo:location.origin+location.pathname,shouldCreateUser:true}});m.textContent=error?error.message:'Un lien de connexion vient d\'être envoyé à '+e+'. Ouvrez-le, puis choisissez votre mot de passe.'};
  const fg=box.querySelector('[data-forgot]');if(fg)fg.onclick=async ev=>{ev.preventDefault();const e=f.e.value.trim();if(!e){f.querySelector('.msg').textContent='Saisissez d\'abord votre e-mail.';return}
    await sb.auth.resetPasswordForEmail(e,{redirectTo:location.origin+location.pathname});f.querySelector('.msg').textContent='Si ce compte existe, un lien vient d\'être envoyé par e-mail.'}}
let started=false;
async function check(){const{data:{session}}=await sb.auth.getSession();if(!session)return showLogin();
  ME={email:session.user.email};const{data,error}=await sb.from('crm_membres').select('agent').eq('email',ME.email).maybeSingle();
  if(error||!data){await sb.auth.signOut();return showLogin('Ce compte n\'a pas accès au CRM.')}ME.agent=data.agent;box.hidden=true;if(!started){started=true;startApp()}}
window.__logout=async()=>{await sb.auth.signOut();sessionStorage.clear();location.reload()};window.__me=()=>ME;
sb.auth.onAuthStateChange((ev)=>{if(ev==='PASSWORD_RECOVERY')showLogin('','new')});
if(NEWPW)showLogin('Bienvenue ! ','new');else check();
})();
