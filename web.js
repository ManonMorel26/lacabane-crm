/* La Cabane – CRM · web app : adaptations chargées après app.js */
(function(){
const me=window.__me();
/* identité : déduite du compte de connexion (plus de question « Qui êtes-vous ? ») */
askIdentity=function(){if(!meId||!db)return;if(CFG.users[meId]!==me.agent)db.doc('config/users').set(Object.assign({},CFG.users,{[meId]:me.agent})).catch(()=>{})};
/* annonces 3G : lecture directe du flux (plus besoin d'enregistrer un fichier) */
g3Fetch=async function(){const r=await fetch(G3_URL+'?apikey='+encodeURIComponent(G3_KEY)+'&t='+Date.now(),{cache:'no-store'});if(!r.ok)throw new Error('3G '+r.status);const j=await r.json();
  if(Array.isArray(j.vendus))setTimeout(()=>import3gVendus(j.vendus).catch(()=>{}),4000);return Array.isArray(j)?j:(j.annonces||[])};
g3Photo=async function(url){return /^https:\/\//.test(url)?url:''};
/* messages Google adaptés à la web app */
Object.assign(gErr,{needs_reauth:'Connectez votre compte Google dans Paramètres → Connexion Google.',server_not_connected:'Google n\'est pas connecté : Paramètres → Connexion Google.',not_in_manifest:'Fonction Google indisponible.',approval_required:'Autorisez l\'accès Google dans Paramètres.',blocked_by_policy:'Accès Google refusé.'});
/* carte Paramètres propre à la web app */
window.__webParams=function(){const cid=(CFG.reglages&&CFG.reglages.commun&&CFG.reglages.commun.googleClientId)||window.CRM_CONFIG.googleClientId||'';
  return`<div class="card" style="margin-bottom:16px"><h3>Web app <span class="sub" style="font:500 13px Montserrat">connectée en tant que ${esc(me.email)} (${esc(me.agent)})</span> <button class="more" data-wlogout="1">Se déconnecter</button></h3>
   <div class="grid g2"><div><b>Connexion Google</b> <span class="tag">${esc(window.__gState())}</span><p class="sub">Gmail (demandes du formulaire du site), Google Agenda et Google Contacts (lecture seule). La connexion dure une heure environ : reconnectez-vous d'un clic quand c'est demandé.</p>
     <div class="form"><label class="w">Identifiant client OAuth Google<input id="wgcid" value="${esc(cid)}" placeholder="xxxxxxxx.apps.googleusercontent.com" ${canWrite?'':'disabled'}></label></div>
     <div class="acts" style="gap:8px;margin-top:8px">${canWrite?'<button class="ghost sm" data-wgsave="1">Enregistrer l\'identifiant</button>':''}<button class="pri sm" data-wgconn="1">Connecter Google</button></div></div>
    <div><b>Reprendre les données de la version Claude</b><p class="sub">Dans la version Claude du CRM : Paramètres → Sauvegardes → « Exporter tout pour la web app (ZIP) ». Importez ici le fichier obtenu : toutes les fiches et tous les fichiers (photos, documents) sont copiés. Une fiche déjà présente ici est remplacée par celle du fichier.</p>
     ${canWrite?'<button class="ghost sm" data-wzip="1">Importer le fichier ZIP</button>':''} <span class="sub" id="wzipSt"></span></div></div></div>`};
async function importZip(){const f=(await pickFiles('.zip,application/zip',false))[0];if(!f)return;const st=t=>{const e=$('#wzipSt');if(e)e.textContent=t;toast(t)};
  try{await loadLib('https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js')}catch(_){return toast('Module ZIP indisponible')}
  const z=await JSZip.loadAsync(f);const dj=z.file('donnees.json');if(!dj)return toast('Fichier non reconnu (donnees.json absent)');const data=JSON.parse(await dj.async('string'));
  const ok=await ask(`<h2>Importer les données ?</h2><p>${COLS.reduce((s,c)=>s+((data[c]||[]).length),0)} fiches et ${Object.keys(z.files).filter(k=>k.startsWith('fichiers/')&&!z.files[k].dir).length} fichiers, exportés le ${new Date(data.exporte).toLocaleString('fr-FR')}.</p><p class="sub">Les fiches portant le même identifiant sont remplacées ; les autres fiches de la web app sont conservées.</p>`,'Importer');if(!ok)return;
  const FL=Object.keys(z.files).filter(k=>k.startsWith('fichiers/')&&!z.files[k].dir);let i=0;
  for(const k of FL){const id=k.slice(9);const b=await z.file(k).async('blob');const doc=(data.documents||[]).find(d=>d.assetId===id);try{await window.claude&&(await window.claude.use('assets')).uploadWithId(id,b,(doc&&doc.mime)||'image/jpeg')}catch(e){console.warn(e)}if(++i%5===0)st(`Fichiers : ${i}/${FL.length}`)}
  let n=0;for(const c of COLS){for(const r of data[c]||[]){const{id,...rest}=r;if(!id)continue;await db.collection(c).doc(id).set(rest);if(++n%25===0)st(`Fiches : ${n}`)}}
  const cfg=data.config||{};for(const k of ['reglages','users','webImport','meta','sync3g','argumentaires']){if(cfg[k])await db.doc('config/'+k).set(cfg[k])}
  st(`Import terminé : ${n} fiches, ${i} fichiers.`)}
document.addEventListener('click',async e=>{const t=e.target.closest('[data-wlogout],[data-wgsave],[data-wgconn],[data-wzip]');if(!t)return;
  if(t.dataset.wlogout)return window.__logout();
  if(t.dataset.wzip)return importZip();
  if(t.dataset.wgsave){const v=$('#wgcid').value.trim();CFG.reglages=Object.assign({},CFG.reglages,{commun:Object.assign({},CFG.reglages.commun||{},{googleClientId:v})});await db.doc('config/reglages').set(CFG.reglages);localStorage.setItem('crm_gclient',v);toast('Identifiant enregistré');return}
  if(t.dataset.wgconn){const v=$('#wgcid')&&$('#wgcid').value.trim();if(v)localStorage.setItem('crm_gclient',v);try{await window.__gConnect();toast('Google connecté');Object.keys(gcache).forEach(k=>delete gcache[k]);importWeb();render()}catch(err){toast(err&&err.code==='no_client'?'Renseignez d\'abord l\'identifiant client Google':'Connexion Google annulée ou refusée')}}});
/* bandeau discret quand Google n'est pas connecté (agenda, tableau de bord) */
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
})();
