'use strict';
/* =========================================================
   La Cabane Immobilière – CRM
   1. Constantes, outils, schémas des rubriques
   ========================================================= */
const DIST_QUI=['Le vendeur','Les vendeurs','L\'acquéreur','Les acquéreurs'];
const AG=['Manon','Nathalie'];
const CAT_CONTACT=['Vendeur','Acquéreur','Vendeur et acquéreur','Prospect vendeur','Prospect acquéreur','Estimation','Ancien client','3G IMMO','Notaires','Courtiers','Diagnostiqueurs','Syndics','Artisans','Confrères','Archivé'];
const ORIGINES=['Site web','Recommandation','Pige DPE','Apport (réseau perso)','Panneau','Portail immobilier','Appel entrant','Prospection téléphonique','Boîtage','Réseau / Dynabuy','Notaire','Réseaux sociaux','Autre'];
const TYPES_ACQ=['Maison','Appartement','Terrain'];
const SECTEURS_SUG=['La Baule-Escoublac','La Baule – Centre','La Baule – Les Pins','La Baule – Escoublac','Pornichet','Pornichet – Sainte-Marguerite','Pornichet – Bonne-Source','Le Pouliguen','Batz-sur-Mer','Le Croisic','Guérande','Guérande – Intra-muros','Guérande – Saillé','La Turballe','Piriac-sur-Mer','Mesquer','Mesquer – Quimiac','Saint-Molf','Saint-Lyphard','Saint-André-des-Eaux','Saint-Nazaire','Saint-Nazaire – Centre','Saint-Nazaire – Saint-Marc-sur-Mer','Herbignac','Assérac','La Chapelle-des-Marais','Trignac','Montoir-de-Bretagne','Saint-Brevin-les-Pins'];
const TYPES_BIEN=['Maison','Appartement','Villa','Longère','Terrain','Immeuble','Local commercial','Autre'];
const STATUTS_BIEN=['À estimer','Estimé','Mandat à signer','En commercialisation','Sous offre','Compromis signé','Acte authentique prévu','Vendu','Retiré de la vente','Mandat expiré'];
const HORS_PORTEFEUILLE=['Vendu','Retiré de la vente','Mandat expiré'];
const A_VENDRE=['En commercialisation','Mandat à signer'];
const VENDABLE=['À estimer','Estimé','Mandat à signer','En commercialisation'];
const SUIVI_VENDEUR=['En commercialisation','Sous offre','Compromis signé','Acte authentique prévu'];
const LETTRES=['','A','B','C','D','E','F','G'];
const PG_TRANCHES=['Moins de 200 000 €','200 000 à 300 000 €','300 000 à 400 000 €','400 000 à 600 000 €','600 000 à 900 000 €','Plus de 900 000 €'];const pgTranche=v=>{v=n(v);if(!v)return'';return v<2e5?PG_TRANCHES[0]:v<3e5?PG_TRANCHES[1]:v<4e5?PG_TRANCHES[2]:v<6e5?PG_TRANCHES[3]:v<9e5?PG_TRANCHES[4]:PG_TRANCHES[5]};
const PG_STATUTS=['À traiter','Message envoyé','Relancé','Répondu','Rendez-vous','Estimation faite','Mandat obtenu','Pas intéressé','Ne pas contacter','Vendu / retiré'],PG_FINIS=['Mandat obtenu','Pas intéressé','Ne pas contacter','Vendu / retiré','Plus en ligne'];
const PV_STATUTS=['À contacter','En réflexion','Estimation prévue','Estimation faite','Mandat obtenu','Vendu par un autre','Abandonné'],PV_FINIS=['Mandat obtenu','Vendu par un autre','Abandonné'];
const EQUIP=['Jardin','Terrasse','Balcon','Piscine','Garage','Parking','Cave','Ascenseur','Vue mer','Proche plage','Plain-pied','Cheminée','Climatisation','Dépendance'];
const ETAPES=['Bien en commercialisation','Offre reçue','Offre en négociation','Offre acceptée','Compromis en préparation','Compromis signé','Conditions suspensives en cours','Acte authentique programmé','Vente réalisée'];
const ETAPES_ALL=[...ETAPES,'Annulée'];
const OFFRES_EN_COURS=['Offre reçue','Offre en négociation','Offre acceptée'];
const EST_STATUTS=['Demande reçue','Rendez-vous programmé','Estimation réalisée','Avis de valeur à transmettre','Avis de valeur transmis','En attente de décision','Mandat obtenu','Sans suite'];
const INTERETS=['','Très intéressé','Intéressé','À revoir','Pas intéressé'];
const RDV_TYPES=['Estimation','Rendez-vous vendeur','Visite','Contre-visite','Signature compromis','Signature acte authentique','Autre'];
const T_STATUTS=['À faire','En cours','Terminé'];
const PRIOS=['Haute','Normale','Basse'];
const DOC_CATS=['Mandats','Diagnostics','Copropriété','Plans','Fiches générées','Titres de propriété','Avis de valeur','Comptes rendus de visite','Offres d\'achat','Compromis','Documents notariés','Documents acquéreurs','Documents vendeurs','Autre'];
const ACT_TYPES=['Appel entrant','Prospection téléphonique','Demande d\'estimation','Recommandation','Panneau','Portail immobilier','Site web','Pige DPE','Boîtage','Réseau / Dynabuy','Porte-à-porte','Autre'];
const ACT_RES=['À relancer','Rendez-vous obtenu','Estimation obtenue','Mandat obtenu','Pas intéressé','Sans réponse'];
const SITU_FAM=['','Célibataire','Marié(e)','Pacsé(e)','Divorcé(e)','Veuf / veuve','En concubinage'];
const CIVILITES=['','Monsieur','Madame','Monsieur et Madame','Madame et Monsieur','Mesdames','Messieurs'];
const ECHANGES=['Appel','E-mail','SMS','Rendez-vous','Visite','Courrier','Note'];
const DEF_REG={sigNom:'',sigTel:'',sigEmail:'contact@lacabane-immo.com',lienGoogle:'',lienImmodvisor:'',depart:'',objMandats:0,objVentes:0,objEstimations:0,regime:'micro',part3g:0,tauxTva:20,cv:5,taux:25.6,seuil:83600,tva:37500,objectif:0,mention:'',acreFin:'',acrePct:25};
const DEF_AG={Manon:{regime:'micro',part3g:20,sigNom:'Manon Morel',sigTel:'06 44 16 80 54',cv:5},Nathalie:{regime:'reel',part3g:5,sigNom:'Nathalie Chaudet-Morel',sigTel:'06 48 38 43 75',cv:8}};
const STR_REG=new Set(['acreFin','mention','regime','sigNom','sigTel','sigEmail','lienGoogle','lienImmodvisor','depart']);
const DEF_MENTION={Manon:"Manon MOREL – Agent commercial - EI, du réseau 3G IMMO, immatriculé sous le n°131 051 831 au RSAC de Saint-Nazaire, agissant pour le compte de la SAS 3G IMMO-CONSULTANT – 4 bis avenue d’Aléry – 74000 ANNECY – au capital de 10 000 € – RCS ANNECY 491 726 915 – Carte professionnelle CPI 7401 2016 000 012 709 délivrée par la CCI de Haute-Savoie",Nathalie:"Nathalie CHAUDET MOREL – Agent commercial - EI, du réseau 3G IMMO, agissant pour le compte de la SAS 3G IMMO-CONSULTANT – 4 bis avenue d’Aléry – 74000 ANNECY – RCS ANNECY 491 726 915 – Carte professionnelle CPI 7401 2016 000 012 709 délivrée par la CCI de Haute-Savoie"};
const BAREME={3:[[.529,0],[.316,1065],[.37,0]],4:[[.606,0],[.34,1330],[.407,0]],5:[[.636,0],[.357,1395],[.427,0]],6:[[.665,0],[.374,1457],[.447,0]],7:[[.697,0],[.394,1515],[.47,0]]};

/* ---------- outils ---------- */
const $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nf=new Intl.NumberFormat('fr-FR',{maximumFractionDigits:0});
const eur=v=>(v===''||v==null)?'':nf.format(+v||0)+' €';
const n=v=>+v||0;
const pad=x=>String(x).padStart(2,'0');
const ymd=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const today=()=>ymd(new Date());
const addTo=(d,k)=>{const x=new Date(d+'T12:00:00');x.setDate(x.getDate()+k);return ymd(x)};
const addDays=k=>addTo(today(),k);
const ecart=(a,b)=>Math.round((Date.parse(b+'T12:00:00')-Date.parse(a+'T12:00:00'))/864e5);
const dfr=d=>d?String(d).slice(8,10)+'/'+String(d).slice(5,7)+'/'+String(d).slice(0,4):'';
const dcourt=d=>d?String(d).slice(8,10)+'/'+String(d).slice(5,7):'';
const enJ=d=>{if(!d)return'';const k=ecart(today(),d);return k===0?'aujourd\'hui':k===1?'demain':k===-1?'hier':k>0?'dans '+k+' j':'il y a '+(-k)+' j'};
const norm=s=>String(s??'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/\s+/g,' ').trim();
const telN=s=>String(s||'').replace(/\D/g,'').replace(/^33/,'0');
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);
const jourLong=d=>new Date(d+'T12:00:00').toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'});
const MOIS=['janv.','févr.','mars','avr.','mai','juin','juil.','août','sept.','oct.','nov.','déc.'];
function toast(t,ms=2600){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),ms)}
const ICON={
 plans:'<rect x="3.5" y="4.5" width="17" height="15"/><path d="M3.5 12h8V4.5M11.5 16v3.5M15 12h5.5"/>',
 avis:'<path d="m12 3.8 2.5 5.1 5.6.8-4 3.9.9 5.6-5-2.6-5 2.6.9-5.6-4-3.9 5.6-.8z"/>',
 eye:'<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
 tableau:'<path d="M4 13h6V4H4zM14 20h6v-9h-6zM4 20h6v-4H4zM14 4v4h6V4z"/>',
 argumentaires:'<path d="M4 5h16v10H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',
 partenaires:'<path d="M3 12.5 7.5 8l3 2.5L14 7l7 5.5"/><path d="M7.5 13.5 10 16l2-1.5 2.5 2 2.5-2"/><path d="M3 12.5V18M21 12.5V18"/>',
 contacts:'<circle cx="9" cy="8" r="3.2"/><path d="M3.5 19c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5"/><path d="M16 5.2a3 3 0 0 1 0 5.6M18 14.4c1.4.8 2.2 2.4 2.5 4.6"/>',
 biens:'<path d="M3.5 11 12 4l8.5 7"/><path d="M5.5 9.5V20h13V9.5"/><path d="M10 20v-5h4v5"/>',
 croisements:'<circle cx="8" cy="12" r="5"/><circle cx="16" cy="12" r="5"/>',
 pige:'<path d="M4 5h16v14H4z"/><path d="M8 9h8M8 13h5"/><circle cx="17" cy="15" r="2"/>',
 vendeurs:'<path d="M4 11l8-6 8 6"/><path d="M6 10v9h12v-9"/><path d="M10 19v-4h4v4"/>',
 acquereurs:'<circle cx="10.5" cy="10.5" r="5.5"/><path d="m15 15 5 5"/><path d="M8 10.5h5M10.5 8v5"/>',
 estimations:'<path d="M5 20h14M7 16l3-4 3 2 4-6"/><circle cx="17" cy="8" r="1.4"/>',
 mandats:'<path d="M7 3.5h7l4 4V20H7z"/><path d="M14 3.5V8h4M9.5 12h6M9.5 15.5h6"/>',
 visites:'<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>',
 ventes:'<path d="M4 6h4v12H4zM10 10h4v8h-4zM16 4h4v14h-4z"/>',
 agenda:'<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
 taches:'<path d="m4.5 7 2 2 3.5-4M4.5 15l2 2 3.5-4M13 8h7M13 16h7"/>',
 documents:'<path d="M4 6.5h6l2 2h8V19H4z"/>',
annonces:'<path d="M5 4.5h10l4 4V19.5H5z"/><path d="M15 4.5v4h4M8 12h8M8 15.5h8M8 8.5h4"/>',
notaires:'<path d="M12 4l8 4H4z"/><path d="M6 10v7M10 10v7M14 10v7M18 10v7M4 19.5h16"/>',
reseaux:'<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r="0.8"/>',
 prospection:'<path d="M4 15V9l12-5v16L4 15z"/><path d="M7 15.5 8.5 20"/><path d="M19 9.5a3 3 0 0 1 0 5"/>',
 statistiques:'<path d="M4 20V4M4 20h16"/><path d="m7 15 4-4 3 3 5-6"/>',
 repartition:'<path d="M12 4v16M5 8h14M5 8l-2.5 6a3 3 0 0 0 5 0L5 8zM19 8l-2.5 6a3 3 0 0 0 5 0L19 8z"/>',
 finances:'<circle cx="12" cy="12" r="8.5"/><path d="M15 8.8c-.7-.8-1.7-1.3-3-1.3-2 0-3.3 1-3.3 2.3 0 3.2 6.6 1.6 6.6 4.6 0 1.3-1.4 2.3-3.3 2.3-1.4 0-2.6-.5-3.3-1.4M12 5.5v13"/>',
 parametres:'<circle cx="12" cy="12" r="3"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M5.5 18.5l1.7-1.7M16.8 7.2l1.7-1.7"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',xls:'<path d="M6 3.5h8l4 4V20.5H6z"/><path d="m9 11 5 6M14 11l-5 6"/>',pdf:'<path d="M6 3.5h8l4 4V20.5H6z"/><path d="M9 14h6M9 17h4"/>',up:'<path d="M12 16V4M7 9l5-5 5 5M5 20h14"/>',mail:'<rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="m4 7 8 6 8-6"/>',phone:'<path d="M6.5 3.5h3l1.5 4-2 1.3a10 10 0 0 0 6.2 6.2l1.3-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7a2 2 0 0 1 2-2.2z"/>'
};
const AV={Manon:'manon.jpg',Nathalie:'nathalie.jpg'};
const av=(g,c='')=>AV[g]?`<img class="av ${c}" src="${AV[g]}" alt="${esc(g)}">`:'';
const ico=k=>`<svg viewBox="0 0 24 24" aria-hidden="true">${ICON[k]||''}</svg>`;

/* ---------- schémas ---------- */
const F=(k,l,t='text',o,x={})=>Object.assign({k,l,t,o},x);
const SEP=l=>({t:'sep',l});
const ETATS_BIEN_=['','Neuf','Très bon état','Bon état','À rafraîchir','À rénover'];
const E={
 contacts:{one:'contact',un:'un contact',title:'Contacts',icon:'contacts',
  fields:[SEP('Identité'),F('civilite','Civilité','select',CIVILITES),F('nom','Nom','text',null,{req:1}),F('prenom','Prénom'),F('suffixe','Suffixe'),F('categorie','Catégorie','select',CAT_CONTACT),F('agent','Agent responsable','select',AG),F('specialite','Spécialité (partenaires)'),F('secteur','Secteur (partenaires)'),
   F('tel','Téléphone','tel'),F('email','E-mail','email'),F('adresse','Adresse postale','text',null,{w:1}),F('cp','Code postal'),F('ville','Ville'),
   SEP('État civil (vendeurs et acquéreurs, pour le notaire)'),F('dateNaissance','Date de naissance','date'),F('lieuNaissance','Lieu de naissance'),F('situationFamiliale','Situation familiale','select',SITU_FAM),F('regimeMatrimonial','Régime matrimonial / PACS'),F('profession','Profession','text',null,{w:1}),
   SEP('Suivi'),F('origine','Origine du contact','select',['',...ORIGINES]),F('recommandePar','Recommandé par (apporteur ou partenaire)','ref','contacts'),F('partenaires','Partenaires du dossier (notaire, courtier…)','refs','contacts',{w:1}),F('relance','Prochaine relance','date'),F('dernierContact','Dernier contact','date'),F('creeLe','Date de création','date',null,{ro:1}),
   SEP('Avis clients'),F('avisDemande','Demande d\'avis envoyée le','date'),F('avisLaisse','Avis laissé','bool'),F('rgpd','A accepté d\'être recontacté (RGPD)','bool',null,{w:1}),F('notes','Notes et commentaires','textarea')]},
 biens:{one:'bien',un:'un bien',title:'Biens immobiliers',icon:'biens',
  fields:[SEP('Le bien'),F('ref','Référence','text',null,{ro:1}),F('statut','Statut','select',STATUTS_BIEN),F('type','Type de bien','select',TYPES_BIEN),F('agent','Agent responsable','select',AG),
   F('adresse','Adresse complète','text',null,{w:1,req:1}),F('adresseComplement','Complément d\'adresse (bâtiment, étage, lot)','text',null,{w:1}),F('adresseSource','Adresse trouvée via','text',null,{ro:1}),F('cp','Code postal'),F('ville','Ville'),F('prix','Prix de vente honoraires inclus (€)','number'),F('honoPct','Honoraires (% du site 3G, 4 par défaut)','number'),F('honoraires','Honoraires TTC (€, calculés si vide)','number'),
   F('vendeurs','Vendeur(s)','refs','contacts',{w:1}),F('partenaires','Partenaires du dossier (notaire, diagnostiqueur, artisan…)','refs','contacts',{w:1}),
   SEP('Vente et partage des honoraires'),F('dateVente','Date de vente (acte signé)','date'),F('partage','Honoraires partagés entre Manon et Nathalie','bool',null,{w:1}),F('partPct','Part de l\'agent responsable (%)','number'),
   SEP('Caractéristiques'),F('surface','Surface habitable (m²)','number'),F('terrain','Surface du terrain (m²)','number'),F('pieces','Pièces','number'),F('chambres','Chambres','number'),F('sdb','Salles de bains','number'),F('annee','Année de construction','number'),
   F('etatBien','État du bien','select',ETATS_BIEN_),F('renoCoef','Rénovation : part à refaire (%)','number'),F('dpe','DPE','select',LETTRES),F('ges','GES','select',LETTRES),F('taxeFonciere','Taxe foncière (€/an)','number'),F('charges','Charges de copropriété (€/an)','number'),
   F('equipements','Équipements et prestations','tags',EQUIP,{w:1}),F('description','Description commerciale','textarea'),
   SEP('Commercialisation et suivi vendeur'),F('dateEnLigne','Annonce en ligne depuis le','date'),F('freqPoint','Point vendeur tous les','select',['15 jours','7 jours','21 jours','30 jours']),F('dernierPoint','Dernier point vendeur','date'),F('journal','Journal des échanges avec le vendeur','textarea')]},
 recherches:{one:'prospect acquéreur',un:'un prospect acquéreur',title:'Prospects acquéreurs',icon:'acquereurs',
  fields:[SEP('Acquéreur'),F('contactId','Contact acquéreur','ref','contacts',{req:1}),F('statut','Statut','select',['Actif','En pause','A acheté','Abandonné']),F('agent','Agent responsable','select',AG),F('origine','D\'où vient ce contact ?','select',['',...ORIGINES]),F('origineDetail','Précision sur l\'origine'),
   SEP('Budget et secteur'),F('budget','Budget','jauge2',null,{w:1,min:0,max:1500000,step:10000,k1:'budgetMin',k2:'budgetMax',u:'€'}),F('villes','Secteurs recherchés','multi',null,{w:1}),F('secteurs','Précisions sur le secteur (proche mer, quartier…)','text',null,{w:1}),
   SEP('Le bien recherché'),F('types','Type(s) de bien','tags',TYPES_ACQ,{w:1}),F('surfaceMin','Surface minimale','jauge',null,{w:1,min:0,max:300,step:5,u:'m²'}),F('piecesMin','Pièces minimum','number'),F('chambresMin','Chambres minimum','number'),
   F('terrain','Terrain souhaité','select',['Indifférent','Oui']),F('terrainMin','Terrain minimum','jauge',null,{w:1,min:0,max:3000,step:50,u:'m²'}),F('exterieur','Extérieur souhaité','select',['Indifférent','Jardin','Terrasse ou balcon','Jardin ou terrasse']),
   F('garage','Garage','select',['Indifférent','Oui']),F('stationnement','Stationnement','select',['Indifférent','Oui']),
   F('indispensables','Critères indispensables','textarea'),F('secondaires','Critères secondaires','textarea'),
   SEP('Projet'),F('delai','Délai d\'acquisition','select',['','Immédiat','Moins de 3 mois','3 à 6 mois','6 à 12 mois','Plus d\'un an']),
   F('financement','Type(s) de financement','tags',['Comptant','Apport personnel','Prêt immobilier','Prêt – accord de principe','Prêt en cours','Prêt relais','PTZ','Vente à réaliser avant','À vérifier'],{w:1}),
   F('avancement','État d\'avancement','select',['Découverte','Recherche active','Visites en cours','Offre faite','Financement validé']),F('notes','Notes','textarea')]},
 pvendeurs:{one:'prospect vendeur',un:'un prospect vendeur',title:'Prospects vendeurs',icon:'vendeurs',
  fields:[SEP('Vendeur'),F('contactId','Contact vendeur','ref','contacts',{req:1}),F('statut','Statut','select',PV_STATUTS),F('agent','Agent responsable','select',AG),
   F('origine','Origine','select',['','Recommandation','Information donnée','Démarche / porte-à-porte','DPE','Boîtage / courrier','Appel entrant','Site web','Panneau','Réseau','Ancien client','Autre'],),F('dateContact','Premier contact le','date'),F('donnePar','Info donnée par (contact)','ref','contacts'),
   SEP('Le bien'),F('adresse','Adresse','text',null,{w:1}),F('cp','Code postal'),F('ville','Ville'),F('type','Type de bien','select',['',...TYPES_BIEN]),F('surface','Surface (m²)','number'),F('pieces','Pièces','number'),F('terrain','Terrain (m²)','number'),F('dpe','DPE','select',LETTRES),
   SEP('Projet de vente'),F('maturite','Maturité','select',['','Chaud','Tiède','Froid']),F('delai','Délai de vente','select',['','Immédiat','Moins de 3 mois','3 à 6 mois','6 à 12 mois','Plus d\'un an','Pas encore décidé']),
   F('motivation','Motivation','select',['','Achat d\'un autre bien','Mutation','Succession','Séparation','Retraite / changement de vie','Agrandissement','Investissement','Autre']),F('prixSouhaite','Prix souhaité (€)','number'),
   F('autreAgence','Déjà en vente ailleurs ?','select',['','Non','Oui, en agence','Oui, entre particuliers','Ne sait pas']),F('relance','Prochaine relance','date'),F('notes','Notes','textarea')]},
 pige:{one:'annonce de particulier',un:'une annonce de particulier',title:'Annonces de particuliers',icon:'pige',
  fields:[SEP('Suivi'),F('statut','Où j\'en suis','select',PG_STATUTS),F('agent','Agent','select',AG),F('dateMessage','Message envoyé le','date'),F('relance','Relance','date'),F('notes','Notes','textarea'),
   SEP('L\'annonce'),F('etatAnnonce','Annonce','select',['En ligne','Retirée']),F('dateRetrait','Retirée le (constaté)','date'),F('aBaisse','Baisse de prix','select',['Non','Oui']),F('tranchePrix','Tranche de prix','select',PG_TRANCHES),F('nbParutions','Nombre de parutions','number'),
   F('description','Description complète','textarea',null,{w:1}),
   SEP('Le bien (relevé sur Taktikimmo)'),F('type','Type de bien','select',['',...TYPES_BIEN]),F('ville','Ville'),F('cp','Code postal'),F('adresse','Adresse (si connue)','text',null,{w:1}),F('surface','Surface (m²)','number'),F('terrain','Terrain (m²)','number'),F('pieces','Pièces','number'),
   F('prix','Prix actuel (€)','number'),F('prixInitial','Prix de départ (€)','number'),F('dpe','DPE','select',LETTRES),F('ges','GES','select',LETTRES),
   F('demarchage','Démarchage','select',['','Autorisé','Refusé']),F('support','Site de l\'annonce'),F('url','Lien de l\'annonce','text',null,{w:1}),F('premiere','1re parution','date'),F('derniere','Dernière parution','date'),F('dpeKwh','Consommation (kWh/m²/an)','number'),F('gesCo2','Émissions (kg CO2/m²/an)','number'),F('titre','Début de l\'annonce','textarea',null,{w:1})]},
 estimations:{one:'estimation',un:'une estimation',title:'Estimations',icon:'estimations',
  fields:[SEP('Rendez-vous'),F('contactId','Contact vendeur','ref','contacts',{req:1}),F('bienId','Bien concerné','ref','biens'),F('adresse','Adresse','text',null,{w:1}),F('ville','Ville'),F('type','Type de bien (si pas de fiche bien)','select',['',...TYPES_BIEN]),F('surface','Surface (m², si pas de fiche bien)','number'),F('statut','Statut','select',EST_STATUTS),
   F('dateRdv','Date du rendez-vous','date'),F('heureRdv','Heure','time'),F('agent','Agent responsable','select',AG),F('gcal','Ajouter à mon Google Agenda','bool'),
   SEP('Résultat'),F('prixMin','Prix estimé minimum (€)','number'),F('prixMax','Prix estimé maximum (€)','number'),F('prixConseille','Prix de commercialisation conseillé (€)','number'),F('dateAvis','Avis de valeur envoyé le','date'),
   F('commentaires','Commentaires','textarea'),F('suite','Suite donnée','textarea')]},
 mandats:{one:'mandat',un:'un mandat',title:'Mandats',icon:'mandats',
  fields:[SEP('Mandat'),F('numero','Numéro de mandat'),F('type','Type de mandat','select',['Exclusif','Semi-exclusif','Simple']),F('etat','État','select',['À signer','Signé','Terminé','Résilié']),F('agent','Agent responsable','select',AG),
   F('bienId','Bien associé','ref','biens',{req:1}),F('vendeurId','Vendeur associé','ref','contacts'),F('mandants','Mandant(s)','refs','contacts',{w:1}),F('recommandePar','Recommandé par (apporteur d\'affaires)','ref','contacts'),
   SEP('Dates et conditions'),F('dateSignature','Date de signature','date'),F('dateDebut','Date de début','date'),F('dateFin','Date de fin','date'),F('prix','Prix de vente (€)','number'),F('honoraires','Honoraires (€)','number'),F('notes','Notes','textarea')]},
 visites:{one:'visite',un:'une visite',title:'Visites',icon:'visites',
  fields:[SEP('Visite'),F('bienId','Bien visité','ref','biens',{req:1}),F('acquereurId','Acquéreur','ref','contacts'),F('origineAcq','D\'où vient ce contact ?','select',['',...ORIGINES]),F('origineDetail','Précision (ex. : Leboncoin, SeLoger, recommandé par…)'),F('adresseBien','Adresse du bien (lieu de la visite)','text',null,{w:1}),F('date','Date','date',null,{req:1}),F('heure','Heure','time'),F('agent','Agent responsable','select',AG),F('type','Type','select',['Visite','Contre-visite']),
   F('gcal','Ajouter à mon Google Agenda','bool'),
   SEP('Visiteur et pièce d\'identité'),F('email','E-mail du visiteur','email'),F('tel','Téléphone du visiteur','tel'),F('adresseVisiteur','Adresse du visiteur','text',null,{w:1}),
   F('pieceRecue','Pièce d\'identité reçue','bool'),F('pieceType','Pièce d\'identité','select',['','Carte nationale d\'identité','Passeport','Permis de conduire','Titre de séjour']),F('pieceNumero','N° de la pièce'),F('pieceDate','Délivrée le','date'),F('coVisiteurs','Autre(s) visiteur(s)','text'),
   SEP('Compte rendu'),F('interet','Intérêt de l\'acquéreur (chaud = très intéressé, tiède = intéressé, froid = pas intéressé)','select',INTERETS),F('prixEvoque','Prix évoqué (€)','number'),F('relance','Relance prévue le','date'),F('positifs','Points positifs','textarea'),F('negatifs','Points négatifs','textarea'),F('commentaires','Commentaires','textarea'),F('suite','Suite à donner','text',null,{w:1}),F('dictee','Compte rendu dicté (texte brut)','textarea')]},
 transactions:{one:'transaction',un:'une offre / vente',title:'Offres et ventes',icon:'ventes',
  fields:[SEP('Transaction'),F('bienId','Bien concerné','ref','biens',{req:1}),F('etape','Étape','select',ETAPES_ALL),F('vendeurId','Vendeur','ref','contacts'),F('acquereurId','Acquéreur','ref','contacts'),F('coAcquereurs','Autre(s) acquéreur(s)','refs','contacts',{w:1}),F('agent','Agent responsable','select',AG),
   SEP('Prix et honoraires'),F('prixAffiche','Prix affiché (€)','number'),F('prixOffre','Prix de l\'offre (€)','number'),F('prixAccepte','Prix de vente accepté (€)','number'),F('honoraires','Honoraires de la vente (€)','number'),F('part3gPct','Part 3G Immo (%)','number',null,{ro:1}),F('part3g','Part reversée au réseau 3G Immo (€)','number',null,{ro:1}),F('commission','Commission nette de l\'agent (€)','number',null,{ro:1}),
   SEP('Dates'),F('dateOffre','Date de l\'offre','date'),F('datePromesse','Date de la promesse','date'),F('dateCompromis','Date du compromis','date'),
   SEP('Financement de l\'acquéreur'),F('apportPerso','Apport personnel (€)','number'),F('montantPret','Emprunt (€)','number'),F('dureePret','Durée du prêt (années)','number'),F('tauxPret','Taux maximum (%)','number'),F('financementOk','Financement accepté','bool',null,{w:1,sw:1}),
   SEP('Signature du compromis'),F('compDist','Signature à distance ?','select',['','Non, tout le monde sur place','Oui']),F('compDistQui','Qui sera à distance ?','tags',DIST_QUI,{dep:'compDist'}),
   SEP('Acte authentique'),F('dateSignature','Date de l\'acte authentique','date'),F('acteDist','Signature à distance ?','select',['','Non, tout le monde sur place','Oui']),F('acteDistQui','Qui sera à distance ?','tags',DIST_QUI,{dep:'acteDist'}),
   SEP('Notaires'),F('notaireVendeur','Notaire du vendeur','text',null,{w:1}),F('notVendTel','Téléphone'),F('notVendMail','E-mail'),F('notVendAdr','Adresse','text',null,{w:1}),
   F('notaireAcquereur','Notaire de l\'acquéreur','text',null,{w:1}),F('notAcqTel','Téléphone'),F('notAcqMail','E-mail'),F('notAcqAdr','Adresse','text',null,{w:1}),
   SEP('Conditions et commentaires'),F('conditions','Conditions suspensives','textarea'),F('commentaires','Commentaires','textarea'),F('partenaires','Partenaires du dossier (notaires, courtier…)','refs','contacts',{w:1}),
   SEP('Commission de recommandation (apporteur)'),F('commRecoA','Apporteur','ref','contacts'),F('commRecoMontant','Montant (€)','number'),F('commRecoStatut','Statut','select',['','À verser','Versée']),F('commRecoDate','Versée le','date')]},
 rdv:{one:'rendez-vous',un:'un rendez-vous',title:'Agenda',icon:'agenda',
  fields:[F('type','Type','select',RDV_TYPES),F('agent','Agent responsable','select',AG),F('typeAutre','Intitulé du rendez-vous (type « Autre »)','text',null,{w:1}),F('date','Date','date',null,{req:1,w:1}),F('heure','Heure de début','time',null,{hh:1}),F('heureFin','Heure de fin','time',null,{hh:1}),
   F('rappel','Rappel','select',['Aucun','15 min avant','1 h avant','La veille'],{w:1}),
   F('vendeurId','Vendeur','ref','contacts',{hh:1}),F('acquereurId','Acquéreur','ref','contacts',{hh:1}),F('bienId','Bien (choisi automatiquement d\'après le vendeur ou l\'acquéreur)','ref','biens',{w:1}),F('titre','Titre (généré automatiquement, modifiable)','text',null,{w:1}),F('lieu','Lieu (adresse exacte : sert aussi au calcul des kilomètres)','text',null,{w:1}),F('pieceRecue','Pièce d\'identité reçue','bool',null,{w:1,vis:1}),F('pieceType','Pièce d\'identité','select',['','Carte nationale d\'identité','Passeport','Permis de conduire','Titre de séjour'],{vis:1}),F('pieceNumero','N° de la pièce','text',null,{vis:1}),F('pieceDate','Délivrée le','date',null,{vis:1}),F('coVisiteurs','Autre(s) visiteur(s)','text',null,{vis:1}),
   F('gcal','Ajouter à mon Google Agenda','bool',null,{w:1}),F('notes','Notes','textarea')]},
 taches:{one:'tâche',un:'une tâche',title:'Tâches et relances',icon:'taches',
  fields:[F('titre','Titre','text',null,{w:1,req:1}),F('statut','Statut','select',T_STATUTS),F('priorite','Priorité','select',['Normale','Haute','Basse']),F('echeance','Échéance','date'),F('agent','Agent responsable','select',AG),
   F('contactId','Contact associé','ref','contacts'),F('bienId','Bien associé','ref','biens'),F('description','Description','textarea')]},
 documents:{one:'document',un:'un document',title:'Documents',icon:'documents',
  fields:[F('nom','Nom du document','text',null,{w:1,req:1}),F('categorie','Catégorie','select',DOC_CATS),F('agent','Déposé par','select',AG),
   F('contactId','Contact','ref','contacts'),F('bienId','Bien','ref','biens'),F('transactionId','Transaction','ref','transactions'),F('notes','Notes','textarea')]},
 actions:{one:'action',un:'une action de prospection',title:'Prospection',icon:'prospection',
  fields:[F('date','Date','date',null,{req:1}),F('type','Type d\'action','select',ACT_TYPES),F('contactId','Contact','ref','contacts'),F('agent','Agent','select',AG),
   F('resultat','Résultat','select',ACT_RES),F('relance','Relance programmée','date'),F('adresse','Adresse / secteur','text',null,{w:1}),F('notes','Notes','textarea')]},
 avis:{one:'avis',un:'un avis',title:'Avis clients',icon:'avis',
  fields:[F('date','Date','date',null,{req:1}),F('plateforme','Plateforme','select',['Google','Immodvisor','Facebook','Pages Jaunes','Autre']),F('agent','Avis sur la fiche de','select',AG),F('note','Note','select',['5','4','3','2','1']),
   F('auteur','Auteur'),F('contactId','Contact (si client connu)','ref','contacts'),F('texte','Texte de l\'avis','textarea',null,{w:1}),F('lien','Lien vers l\'avis','text',null,{w:1}),
   SEP('Réponse'),F('statut','Statut','select',['À répondre','Répondu','À vérifier','Sans réponse nécessaire']),F('dateReponse','Répondu le','date'),F('notes','Notes','textarea')]},
 posts:{one:'publication',un:'une publication',title:'Publications',icon:'reseaux',
  fields:[F('date','Date','date',null,{req:1}),F('reseau','Réseau','select',['Instagram','Facebook','TikTok','LinkedIn']),F('type','Type','select',['','Nouveau bien','Sous offre','Sous compromis','Vendu','Conseil','Coulisses','Témoignage','Autre']),F('bienId','Bien concerné','ref','biens'),F('agent','Agent','select',AG),F('lien','Lien de la publication','text',null,{w:1}),
   SEP('Statistiques'),F('vues','Vues','number'),F('likes','J\'aime','number'),F('commentaires','Commentaires','number'),F('partages','Partages / envois','number'),F('notes','Notes','textarea')]},
 adresses:{one:'adresse',un:'une adresse',title:'Registre d\'adresses',icon:'prospection',
  fields:[SEP('Adresse'),F('adresse','Adresse','text',null,{w:1,req:1}),F('cp','Code postal'),F('ville','Ville'),F('origine','Origine','select',['Adresse donnée','Démarche (porte-à-porte, repérage)','DPE (ADEME)']),F('donneePar','Donnée par','select',['','Client','Voisin','Commerçant','Partenaire','Autre']),F('donneeParId','Qui (contact ou partenaire)','ref','contacts'),
   F('proprietaire','Propriétaire (si connu)'),F('typeBien','Type de bien','select',['',...TYPES_BIEN]),F('dpe','Classe énergie','select',LETTRES),F('ges','Classe GES','select',LETTRES),F('dpeDate','Date du DPE','date'),F('date','Date','date'),F('agent','Agent','select',AG),
   SEP('Suivi'),F('statut','Statut','select',['À contacter','Courrier envoyé','Relancé','Rendez-vous obtenu','Mandat obtenu','Sans suite']),F('campagne','Campagne'),F('dateEnvoi','Courrier envoyé le','date'),F('retour','Retour','select',['','Pas de réponse','Appel','E-mail','SMS','Rencontre','Courrier']),F('resultat','Résultat','select',['','Rendez-vous','Estimation','Mandat','Pas intéressé']),F('opposition','Opposition (RGPD) : ne plus contacter','bool',null,{w:1}),F('notes','Notes','textarea')]},
 depenses:{one:'dépense',un:'une dépense',title:'Dépenses',icon:'finances',
  fields:[F('date','Date','date',null,{req:1}),F('agent','Agent','select',AG),F('libelle','Libellé','text',null,{w:1}),F('montant','Montant (€)','number'),
   F('categorie','Catégorie','select',['Publicité','Abonnements / logiciels','Réseau 3G','Téléphone / internet','Véhicule / carburant','Formation','Fournitures','Repas pro','Assurance','Autre']),F('notes','Notes','textarea')]},
 trajets:{one:'trajet',un:'un trajet',title:'Kilomètres',icon:'finances',
  fields:[F('date','Date','date',null,{req:1}),F('agent','Agent','select',AG),F('motif','Motif','text',null,{w:1}),F('km','Kilomètres','number'),F('depart','Départ'),F('arrivee','Arrivée'),F('ar','Aller-retour (compte double)','bool'),F('corrige','Corrigé à la main (ne plus recalculer depuis l\'agenda)','bool',null,{w:1})]}
};
const COLS=Object.keys(E).concat(['activite']);
/* =========================================================
   2. État, base de données, liens entre rubriques
   ========================================================= */
const S={};COLS.forEach(c=>S[c]=[]);
const CFG={reglages:{},users:{},webImport:null,meta:null,sync3g:null,argumentaires:null};
let db=null,userCap=null,mcp=null,assets=null,downloads=null,desk=null;
let canWrite=true,loaded=false,meId=null;
const ui={sel:{},agent:'Tout',f:{},q:{},cal:{mode:matchMedia('(max-width:700px)').matches?'jour':'semaine',d:today()},stat:{p:'annee'},fin:{y:String(new Date().getFullYear()),tab:'depenses'},pv:{}};
try{const a=localStorage.getItem('lc_agent');if(a)ui.agent=a}catch(e){}
const byId=(c,id)=>id?S[c].find(r=>r.id===id):null;
const mine=r=>ui.agent==='Tout'||!r.agent||r.agent===ui.agent;
const meAgent=()=>CFG.users[meId]||null;
const defAgent=()=>ui.agent!=='Tout'?ui.agent:(meAgent()||'Manon');
const rg=a=>{const st=Object.assign({},(CFG.reglages||{})[a]||{});Object.keys(st).forEach(k=>{if(st[k]===''||st[k]==null)delete st[k]});const r=Object.assign({},DEF_REG,DEF_AG[a]||{},st);if(!r.mention)r.mention=DEF_MENTION[a]||'';return r};

/* ---------- libellés ---------- */
const lieuVisite=v=>{const a=String(v&&v.adresseBien||'').trim(),b=adrBien(v&&v.bienId);if(!a)return b;return/\d/.test(a.replace(/\b\d{5}\b/g,''))||!b?a:b};
const adrBien=id=>{const b=byId('biens',id);if(!b)return'';const nz=x=>String(x||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'');let a=String(b.adresse||'');if(nz(a)===nz(b.ville))a='';if(!a&&b.annonce&&b.annonce.adr)a=b.annonce.adr;return[a,[b.cp,b.ville].filter(x=>x&&!a.includes(x)).join(' ')].filter(Boolean).join(', ')};
const honoCalc=(prix,pct,net)=>{prix=n(prix);if(!prix)return 0;net=n(net);if(net>0&&net<prix)return Math.round(prix-net);const p=n(pct)||4;return Math.round(prix-prix/(1+p/100))};
const honoBien=(b,prix)=>!b?0:(n(b.honoraires)&&!b.honoAuto)?n(b.honoraires):honoCalc(prix||b.prix,b.honoPct,prix&&n(prix)!==n(b.prix)?0:b.prixNet);
const autreAg=g=>AG.find(x=>x!==g)||g;
function sharesOf(b,ag){ag=ag||(b&&b.agent)||defAgent();if(!b||!b.partage)return[[ag,100]];const p=b.partPct===''||b.partPct==null?50:Math.min(100,Math.max(0,n(b.partPct)));return[[ag,p],[autreAg(ag),100-p]].filter(x=>x[1]>0)}
const shareOf=(bienId,g)=>{const b=byId('biens',bienId);if(!b||!b.partage)return 100;const sh=sharesOf(b,b.agent);const f=sh.find(x=>x[0]===g);return f?f[1]:0};
const isReel=g=>rg(g).regime==='reel';
const pct3g=x=>x&&x.part3gPct!=null&&x.part3gPct!==''?n(x.part3gPct):n(rg(x&&x.agent||defAgent()).part3g);
const r2=v=>Math.round(v*100)/100;
const honAg=x=>n(x.honoraires)*(x.bienId?shareOf(x.bienId,x.agent||defAgent()):100)/100;
const part3gOf=x=>n(x.honoraires)?r2(honAg(x)*pct3g(x)/100):0;
const netOf=x=>n(x.honoraires)?r2(honAg(x)-part3gOf(x)):n(x.commission);
/* affaires : biens vendus, sous compromis, sous offre (montants par agent, partage compris) */
const ET_COMP=['Compromis signé','Conditions suspensives en cours','Acte authentique programmé'],ET_OFFRE=['Offre reçue','Offre en négociation','Offre acceptée','Compromis en préparation'];
function affaires(){const out=[],done=new Set();
  const trOf=id=>S.transactions.filter(t=>t.bienId===id&&t.etape!=='Annulée').sort((a,b)=>ETAPES.indexOf(b.etape)-ETAPES.indexOf(a.etape))[0];
  const push=(b,t,etat,date)=>{const hon=n(t&&t.honoraires)||honoBien(b,n(t&&t.prixAccepte));const ag=(b&&b.agent)||(t&&t.agent)||defAgent();
    for(const[g,p]of(b?sharesOf(b,ag):[[ag,100]])){const h=r2(hon*p/100);const pc=t&&t.agent===g&&t.part3gPct!=null&&t.part3gPct!==''?n(t.part3gPct):n(rg(g).part3g);const p3=r2(h*pc/100);
      out.push({bienId:b?b.id:(t&&t.bienId),trId:t&&t.id,etat,date:date||'',agent:g,pct:p,honTot:hon,hon:h,pc,p3,net:r2(h-p3),partage:!!(b&&b.partage)})}};
  for(const b of S.biens){const t=trOf(b.id);let etat='';
    if(b.statut==='Vendu'||(t&&t.etape==='Vente réalisée'))etat='Vendu';else if(['Compromis signé','Acte authentique prévu'].includes(b.statut)||(t&&ET_COMP.includes(t.etape)))etat='Compromis';else if(b.statut==='Sous offre'||(t&&ET_OFFRE.includes(t.etape)))etat='Sous offre';
    if(!etat)continue;done.add(b.id);
    push(b,t,etat,etat==='Vendu'?(t&&t.dateActe)||b.dateVente||(t&&t.dateSignature)||'':(t&&(t.dateSignature||t.dateCompromis||t.dateOffre))||'')}
  for(const t of S.transactions){if(done.has(t.bienId)||t.etape==='Annulée')continue;const etat=t.etape==='Vente réalisée'?'Vendu':ET_COMP.includes(t.etape)?'Compromis':ET_OFFRE.includes(t.etape)?'Sous offre':'';if(!etat)continue;done.add(t.bienId);
    push(byId('biens',t.bienId),t,etat,etat==='Vendu'?t.dateActe||t.dateSignature:t.dateSignature||t.dateCompromis||t.dateOffre)}
  return out}
const agOk=g=>ui.agent==='Tout'||ui.agent===g;
const cName=c=>c?[c.nom,c.prenom,c.suffixe].filter(Boolean).join(' ')||'Sans nom':'';
function nomsBien(b){let ids=(b.vendeurs||[]).filter(Boolean);if(!ids.length){const m=S.mandats.find(x=>x.bienId===b.id);if(m)ids=(m.mandants&&m.mandants.length?m.mandants:[m.vendeurId]).filter(Boolean)}
  return[...new Set(ids.map(id=>{const c=byId('contacts',id);return c&&c.nom?String(c.nom).toUpperCase():''}).filter(Boolean))].join(' / ')}
const LBL={
 contacts:r=>cName(r),
 biens:r=>[r.ref,nomsBien(r),r.adresse||r.ville].filter(Boolean).join(' · ')||'Bien sans adresse',
 recherches:r=>{const c=byId('contacts',r.contactId);return(c?cName(c):'Acquéreur')+(r.budgetMax?' · '+eur(r.budgetMax):'')},
 pige:r=>[r.type,r.surface?r.surface+' m²':'',r.ville,eur(r.prix)].filter(Boolean).join(' · ')||'Annonce de particulier',
 pvendeurs:r=>(lbl('contacts',r.contactId)||'Prospect vendeur')+(r.ville?' · '+r.ville:''),
 estimations:r=>'Estimation '+(r.adresse||cName(byId('contacts',r.contactId))||''),
 mandats:r=>'Mandat '+(r.numero||'')+' · '+(lbl('biens',r.bienId)||''),
 visites:r=>'Visite '+dfr(r.date)+' · '+(lbl('biens',r.bienId)||''),
 transactions:r=>(lbl('biens',r.bienId)||'Vente')+' · '+(cName(byId('contacts',r.acquereurId))||''),
 rdv:r=>r.titre||r.type||'Rendez-vous',taches:r=>r.titre||'Tâche',documents:r=>r.nom||'Document',
 actions:r=>(r.type||'Action')+' · '+(cName(byId('contacts',r.contactId))||dfr(r.date)),
 avis:r=>'Avis '+(r.plateforme||'')+' · '+(r.auteur||'')+(r.note?' · '+r.note+'/5':''),
 depenses:r=>r.libelle||'Dépense',trajets:r=>r.motif||'Trajet'};
function bTag(id,big){const b=id&&byId('biens',id);const l=esc(lbl('biens',id));if(!b)return l;const u=b.photos&&b.photos[0]?photoUrl(b.photos[0]):'';const w=big?64:36,h=big?48:28;
  return`<span class="btag" style="display:inline-flex;align-items:center;gap:8px;vertical-align:middle">${u?`<img src="${u}" alt="" loading="lazy" style="width:${w}px;height:${h}px;border-radius:6px;object-fit:cover;flex:none;background:var(--soft)">`:`<span style="width:${w}px;height:${h}px;border-radius:6px;background:var(--soft);flex:none;display:inline-block"></span>`}<span>${l}${b.type||b.surface?`<span class="sub" style="display:block;font-weight:400">${esc([b.type,b.surface?b.surface+' m²':'',n(b.prix)?nf.format(n(b.prix))+' €':''].filter(Boolean).join(' · '))}</span>`:''}</span></span>`}
function lbl(c,id){if(!id)return'';const r=byId(c,id);return r?LBL[c](r):'(supprimé)'}

/* ---------- écriture ---------- */
async function logAct(verbe,c,id,label,who){
  const a={t:new Date().toISOString(),agent:who||meAgent()||'',verbe,col:c,refId:id||'',label:String(label||'').slice(0,140)};
  if(!db){S.activite.unshift(Object.assign({id:uid()},a));return}
  try{await db.collection('activite').doc().set(a)}catch(_){}
  if(S.activite.length>1500){const old=[...S.activite].sort((x,y)=>String(x.t).localeCompare(y.t)).slice(0,60);for(const o of old){try{await db.collection('activite').doc(o.id).delete()}catch(_){}}}
}
async function put(c,id,data,opt={}){
  const old=id?byId(c,id):null;
  const d=Object.assign({},old||{},data);delete d.id;
  const now=new Date().toISOString();
  if(!old){d.creeLe=d.creeLe||today();d.creePar=meAgent()||''}
  d.maj=now;d.majPar=meAgent()||'';
  const newId=id||(opt.id)||uid();
  if(!db){const i=S[c].findIndex(r=>r.id===newId);const rec=Object.assign({id:newId},d);if(i>=0)S[c][i]=rec;else S[c].push(rec);rerender()}
  else{try{await db.collection(c).doc(newId).set(d)}catch(e){toast(e&&e.code==='quota_exceeded'?'Base pleine : supprimez d\'anciens éléments.':'Enregistrement impossible. Réessayez.');if(e&&e.code==='invalid_argument'){canWrite=false;rerender()}throw e}}
  if(c==='visites'&&d.acquereurId&&!opt.noRech)setTimeout(()=>rechDepuisVisite(Object.assign({id:newId},d)).catch(()=>{}),300);
  if(opt.log!==false)logAct(old?'a modifié':'a ajouté',c,newId,LBL[c]?LBL[c](Object.assign({id:newId},d)):'');
  return newId}
async function removeRec(c,id){
  if(c==='rdv'&&byId('visites','rv-'+id))await removeRec('visites','rv-'+id);
  if(['rdv','visites','estimations'].includes(c)){const r0=byId(c,id);if(r0&&r0.gcalId)await gDelete(r0)}
  if(c==='rdv'&&byId('taches','rprev-'+id)){try{if(db)await db.collection('taches').doc('rprev-'+id).delete()}catch(_){}}
  if(c==='visites'){for(const t of ['vprev-'+id,'vret-'+id,'vveil-'+id,'vpiece-'+id,'vrel-'+id,'avis-v-'+id])if(byId('taches',t)){try{if(db)await db.collection('taches').doc(t).delete();else S.taches=S.taches.filter(x=>x.id!==t)}catch(_){}}}
  const r=byId(c,id);const label=r&&LBL[c]?LBL[c](r):'';
  if(!db){S[c]=S[c].filter(x=>x.id!==id);rerender()}else await db.collection(c).doc(id).delete();
  logAct('a supprimé',c,id,label)}

/* ---------- rapprochement acquéreurs ↔ biens ---------- */
function matchInfo(a,b){
  const ok=[],ko=[],uk=[];const eq=b.equipements||[];
  const crit=(name,cond,known=true)=>{if(!known)uk.push(name);else(cond?ok:ko).push(name)};
  if(n(a.budgetMax)||n(a.budgetMin)){const p=n(b.prix);crit('Budget',(!n(a.budgetMax)||p<=n(a.budgetMax)*1.05)&&(!n(a.budgetMin)||p>=n(a.budgetMin)*0.85),!!p)}
  const villes=String(a.villes||'').split(/[,;\/]/).map(x=>norm(x.split(/\s[–-]\s/)[0])).filter(Boolean);
  if(villes.length){const v=norm(b.ville),cp=String(b.cp||'');crit('Ville',villes.some(s=>(v&&(v.includes(s)||s.includes(v)))||(cp&&s===cp)),!!(v||cp))}
  if((a.types||[]).length)crit('Type',a.types.includes(b.type)||(a.types.includes('Maison')&&['Villa','Longère'].includes(b.type)),!!b.type);
  if(n(a.surfaceMin))crit('Surface',n(b.surface)>=n(a.surfaceMin),!!n(b.surface));
  if(n(a.piecesMin))crit('Pièces',n(b.pieces)>=n(a.piecesMin),!!n(b.pieces));
  if(n(a.chambresMin))crit('Chambres',n(b.chambres)>=n(a.chambresMin),!!n(b.chambres));
  if(a.terrain==='Oui')crit('Terrain',n(b.terrain)>=Math.max(1,n(a.terrainMin)),b.terrain!==''&&b.terrain!=null);
  if(a.exterieur&&a.exterieur!=='Indifférent'){const need=a.exterieur==='Jardin'?['Jardin']:a.exterieur==='Terrasse ou balcon'?['Terrasse','Balcon']:['Jardin','Terrasse','Balcon'];crit('Extérieur',need.some(x=>eq.includes(x)),eq.length>0)}
  if(a.garage==='Oui')crit('Garage',eq.includes('Garage'),eq.length>0);
  if(a.stationnement==='Oui')crit('Stationnement',eq.includes('Garage')||eq.includes('Parking'),eq.length>0);
  const tot=ok.length+ko.length;const score=tot?Math.round(ok.length/tot*100):(uk.length?50:0);
  return{score,ok,ko,uk,budgetKo:ko.includes('Budget')}}
const finTxt=r=>Array.isArray(r.financement)?r.financement.join(', '):(r.financement||'');
const actifR=a=>!a.statut||a.statut==='Actif';
function matchesForBien(b,min=60){if(!VENDABLE.includes(b.statut))return[];return S.recherches.filter(actifR).map(a=>({a,m:matchInfo(a,b)})).filter(x=>x.m.score>=min&&!x.m.budgetKo).sort((x,y)=>y.m.score-x.m.score)}
function matchesForRech(a,min=60){if(!actifR(a))return[];return S.biens.filter(b=>VENDABLE.includes(b.statut)).map(b=>({b,m:matchInfo(a,b)})).filter(x=>x.m.score>=min&&!x.m.budgetKo).sort((x,y)=>y.m.score-x.m.score)}
function rechMatchCard(r,ms,live){const vus=Array.isArray(r.matchVus)?new Set(r.matchVus):null;
  const isNew=x=>!live&&r.id&&vus&&x.m.score>=60&&!vus.has(x.b.id);const nNew=ms.filter(isNew).length;
  const empty=live&&!r._touched?'Renseignez les critères (budget, villes, type, surface…) : les biens en vente qui correspondent s\'affichent ici au fur et à mesure.':'Aucun bien en commercialisation ne correspond pour l\'instant. Vous serez prévenue dès qu\'un bien correspondra.';
  const item=x=>{const b=x.b,ph=b.photos&&b.photos[0]?`<img class="thumb" src="${photoUrl(b.photos[0])}" alt="">`:'<span class="thumb"></span>';
    return`<div class="it" ${live?'':`data-open="biens" data-id="${esc(b.id)}"`}>${ph}<div class="g"><span class="b">${esc([b.type,b.surface?b.surface+' m²':'',b.ville].filter(Boolean).join(' · '))}</span> <span class="sub">${eur(b.prix)}${b.g3mandat||b.ref?' · réf. '+esc(b.g3mandat||b.ref):''}${b.agent?' · bien de '+esc(b.agent):''}${!A_VENDRE.includes(b.statut)?' · pas encore en vente ('+esc(b.statut)+')':''}</span>${isNew(x)?' <span class="tag al">Nouveau</span>':''}<div>${matchHTML(x.m)}</div></div></div>`};
  return`<div class="card" id="rmCard" style="margin-bottom:12px"><h3>Biens qui pourraient lui correspondre <span class="sub" style="font:500 13px Montserrat">${ms.length||''}</span>${nNew&&canWrite?` <button class="ghost sm" data-mvu="${esc(r.id)}" style="float:right">Marquer comme vus (${nNew})</button>`:''}</h3>${ms.length?`<div class="list">${ms.map(item).join('')}</div>`:`<div class="sub">${empty}</div>`}${live&&ms.length?'<div class="sub" style="margin-top:8px">Mis à jour en direct selon les critères saisis. Après enregistrement, vous serez prévenue de chaque nouveau bien qui correspond.</div>':''}</div>`}
let rmT=null;function rechLive(){clearTimeout(rmT);rmT=setTimeout(()=>{if(!D||D.c!=='recherches'||!$('#dForm'))return;const card=$('#rmCard');if(!card)return;
  let d;try{d=Object.assign({},D.r,readForm('recherches'),{_touched:true})}catch(_){return}
  const live=!D.id;card.outerHTML=rechMatchCard(Object.assign({},d,{id:D.id,matchVus:D.r.matchVus}),matchesForRech(d,50),live)},250)}
['input','change','click'].forEach(ev=>document.addEventListener(ev,e=>{if(D&&D.c==='recherches'&&e.target.closest&&e.target.closest('#dForm'))setTimeout(rechLive,0)},true));
/* ---------- annonces de particuliers (Taktikimmo) ---------- */
const pigeBien=p=>({id:p.id,prix:p.prix,ville:p.ville,cp:p.cp,type:p.type,surface:p.surface,pieces:p.pieces,terrain:p.terrain,equipements:p.equip||[]});
const pigeActive=p=>p.enLigne!==false&&!PG_FINIS.includes(p.statut);
function pigeForRech(r){if(!actifR(r)||!S.pige)return[];return S.pige.filter(pigeActive).map(p=>({p,m:matchInfo(r,pigeBien(p))})).filter(x=>x.m.score>=60&&!x.m.budgetKo&&!x.m.ko.some(k=>k==='Ville'||k==='Type')).sort((a,b)=>b.m.score-a.m.score)}
function pigeAcq(p){return S.recherches.filter(actifR).map(a=>({a,m:matchInfo(a,pigeBien(p))})).filter(x=>x.m.score>=60&&!x.m.budgetKo&&!x.m.ko.some(k=>k==='Ville'||k==='Type')).sort((x,y)=>y.m.score-x.m.score)}
const pigeJours=p=>p.premiere?Math.round((Date.parse(today())-Date.parse(p.premiere))/864e5):0;
const pigeBaisse=p=>n(p.prixInitial)>n(p.prix)&&n(p.prix)>0?n(p.prixInitial)-n(p.prix):0;
const PG_REFUS_RE=/((agences?|professionnels?|interm[ée]diaires?|mandataires?|pros?)\b[^.!\n]{0,40}(s['’]?\s?abst|merci de ne pas|ne pas (nous )?(contacter|d[ée]marcher|appeler)|non merci|inutile de)|pas d['’]?\s?agen|sans agen|ni agen|aucune? agen|pas de d[ée]marchage|d[ée]marchage (interdit|refus)|refuse (tout )?(le )?d[ée]marchage)/i;
function pigeRefus(p){return p.mentionRefus===true||PG_REFUS_RE.test(p.titre||'')}
function pigeNoMsg(p){if(p.enLigne===false)return'Annonce plus en ligne : pas de message à envoyer.';if(pigeRefus(p))return'L\'annonce précise « agences s\'abstenir » (ou équivalent) : aucun message n\'est préparé.';if(PG_FINIS.includes(p.statut))return'Annonce classée « '+p.statut+' ».';if(p.statut&&p.statut!=='À traiter')return'Déjà contacté ('+p.statut+(p.dateMessage?' le '+dfr(p.dateMessage):'')+').';return''}
function pigeMsg(p){if(pigeNoMsg(p))return null;const ag=p.agent||defAgent(),R=rg(ag);
  const bien=(p.type==='Appartement'?'votre appartement':p.type==='Maison'?'votre maison':'votre bien')+(p.ville?' à '+p.ville.replace(/ \(.*/,''):'')+(p.surface?' ('+p.surface+' m²)':'');
  const sig=['Bien cordialement,',R.sigNom||ag,'La Cabane Immobilière – Réseau 3G Immo',R.sigTel].filter(Boolean).join('\n');
  const acq=pigeAcq(p),b0=pigeBaisse(p),j=pigeJours(p);let kind,label,L;
  if(acq.length){kind='acq';label=acq.length>1?acq.length+' acquéreurs correspondent':'Un acquéreur correspond';
    L=[`Bonjour,`,`Je me permets de vous contacter au sujet de l'annonce de ${bien}.`,`Nous accompagnons actuellement ${acq.length>1?'des acquéreurs qui recherchent':'un acquéreur qui recherche'} ce type de bien sur ce secteur, avec un budget compatible avec votre prix.`,`Seriez-vous d'accord pour que nous en parlions ? Je peux vous présenter ${acq.length>1?'leur':'son'} projet et, si vous le souhaitez, organiser une visite rapidement.`]}
  else if(b0){kind='baisse';label='Baisse de prix de '+eur(b0);
    L=[`Bonjour,`,`J'ai vu que le prix de ${bien} a été ajusté${pigeJours(p)<=45?' récemment':''}.`,`Nous connaissons bien le marché de la presqu'île et accompagnons des acquéreurs sur ce secteur. Si vous le souhaitez, nous pouvons vous proposer une estimation gratuite et sans engagement, appuyée sur les ventes réelles du quartier, et vous donner notre avis sur la meilleure façon de vendre rapidement au bon prix.`]}
  else if(j>=60){kind='ancienne';label='En ligne depuis '+Math.round(j/30)+' mois';
    L=[`Bonjour,`,`Je vois que ${bien} est en vente depuis quelque temps.`,`Si la vente prend plus de temps que prévu, nous pouvons en parler : nous connaissons bien le secteur et accompagnons des acquéreurs qui cherchent sur la presqu'île. Je vous propose un point gratuit et sans engagement sur le prix et la présentation de votre bien.`]}
  else{kind='nouvelle';label='Nouvelle annonce';
    L=[`Bonjour,`,`Je découvre l'annonce de ${bien}.`,`Nous accompagnons des acquéreurs sur la presqu'île et serions ravies de vous aider dans votre vente si vous le souhaitez : estimation gratuite, diffusion auprès de nos acquéreurs, organisation des visites et suivi jusqu'à la signature.`,`N'hésitez pas à me dire si vous souhaitez en discuter.`]}
  return{kind,label,text:L.join('\n\n')+'\n\n'+sig}}
function pigePrio(p){if(pigeNoMsg(p))return p.enLigne===false?-2:-1;const m=pigeMsg(p);return m.kind==='acq'?400+pigeAcq(p).length:m.kind==='baisse'?300:m.kind==='nouvelle'?(pigeJours(p)<=7?250:100):200}
function pigeEvo(p){return String(p.evo||'').split('|').map(x=>{const [d,v]=x.split(':');return{d,v:+v}}).filter(x=>x.d&&x.v)}
function pigeDetailHTML(r){const E2=pigeEvo(r).filter((x,i,A)=>i===0||x.v!==A[i-1].v);let ev='';if(E2.length>1){ev=`<div class="card" style="margin:14px 0"><h3>Historique des prix</h3><div class="list">${E2.map((x,i)=>{const dv=i?x.v-E2[i-1].v:0;return`<div class="it"><div class="g"><span class="b">${eur(x.v)}</span> <span class="sub">${dfr(x.d)}${i===0?' · prix de départ':dv<0?' · <span class="late">'+eur(dv)+'</span>':dv>0?' · +'+eur(dv):' · republiée au même prix'}</span></div></div>`}).join('')}</div></div>`}
  const ph=(r.photos||[]).slice(1,6);
  return`${ph.length?`<div style="display:flex;gap:6px;overflow-x:auto;margin:12px 0">${ph.map(u=>`<img src="${esc(u)}" alt="" loading="lazy" style="height:84px;border-radius:8px">`).join('')}</div>`:''}
   ${r.description||r.titre?`<div class="card" style="margin:14px 0"><h3>Description de l'annonce</h3><div style="white-space:pre-wrap;font-size:14px;line-height:1.5">${esc(r.description||r.titre)}</div><div class="sub" style="margin-top:8px">${[r.premiere?'1re parution le '+dfr(r.premiere):'',r.derniere?'dernière parution le '+dfr(r.derniere):'',r.nbParutions?r.nbParutions+' parution'+(r.nbParutions>1?'s':''):'',r.enLigne===false?'retirée'+(r.dateRetrait?' le '+dfr(r.dateRetrait):''):'toujours en ligne'].filter(Boolean).join(' · ')}</div></div>`:''}${ev}`}
function pigeTags(p){const t=[];const acq=pigeAcq(p).length;if(acq)t.push(`<span class="tag al">${acq} acquéreur${acq>1?'s':''}</span>`);const b0=pigeBaisse(p);if(b0)t.push(`<span class="tag">Baisse ${eur(b0)}</span>`);
  const j=pigeJours(p);if(j<=7&&p.premiere)t.push('<span class="tag">Nouvelle</span>');else if(j>=60)t.push(`<span class="tag">${Math.round(j/30)} mois</span>`);
  if(pigeRefus(p))t.push('<span class="tag" title="L\'annonce demande aux agences de s\'abstenir">Agences s\'abstenir</span>');else if(p.demarchage==='Refusé')t.push('<span class="tag" title="Case « refus du démarchage » cochée sur le site de l\'annonce">Refus coché sur le site</span>');if(p.enLigne===false)t.push('<span class="tag">Plus en ligne</span>');return t.join(' ')}
function vPige(){const P=S.pige.filter(mine),t=today();const act=P.filter(p=>p.enLigne!==false);const ready=act.filter(p=>pigeMsg(p));
  const k0=[['En ligne',act.length,'etatAnnonce|En ligne'],['Retirées',P.length-act.length,'etatAnnonce|Retirée'],['Avec baisse de prix',P.filter(p=>p.aBaisse==='Oui').length,'aBaisse|Oui']];
  const k=[['Nouvelles (7 jours)',act.filter(p=>pigeJours(p)<=7&&p.premiere).length],['Pour vos acquéreurs',act.filter(p=>pigeAcq(p).length).length],['Baisses de prix',act.filter(p=>pigeBaisse(p)).length],['Messages prêts',ready.length],['Messages envoyés',P.filter(p=>p.dateMessage).length],['Agences s\'abstenir',act.filter(pigeRefus).length]].filter(x=>x[0]!=='Baisses de prix');
  const top5=ready.sort((a,b)=>pigePrio(b)-pigePrio(a)).slice(0,25);
  const maj=P.reduce((m,p)=>p.releve>m?p.releve:m,'');
  const pr=top5.length?`<div class="card" style="margin-bottom:18px"><h3>À contacter en priorité <span class="sub" style="font:500 13px Montserrat">${ready.length} message${ready.length>1?'s':''} prêt${ready.length>1?'s':''}</span></h3><div class="list">${top5.map(p=>{const m=pigeMsg(p);return`<div class="it" data-open="pige" data-id="${esc(p.id)}">${p.photo?`<img class="thumb" src="${esc(p.photo)}" alt="" loading="lazy">`:'<span class="thumb"></span>'}<div class="g"><span class="b">${esc([p.type,p.surface?p.surface+' m²':'',p.ville].filter(Boolean).join(' · '))}</span> <span class="sub">${eur(p.prix)} · ${esc(p.support||'')}</span><div><span class="tag al">${esc(m.label)}</span> ${pigeTags(p)}</div></div></div>`}).join('')}</div></div>`:'';
  return pageHead('Annonces de particuliers','Relevées chaque jour sur Taktikimmo (vos recherches), analysées et rapprochées de vos acquéreurs, avec le message adapté prêt à envoyer.'+(maj?' Dernière mise à jour : '+dfr(String(maj).slice(0,10))+'.':''),'')
   +`<div class="kpis">${k0.map(x=>`<div class="kpi" data-fset="pige|${x[2]}" style="cursor:pointer"><b>${x[1]}</b><span>${x[0]}</span></div>`).join('')}${k.map(x=>`<div class="kpi"><b>${x[1]}</b><span>${x[0]}</span></div>`).join('')}</div>`+pr
   +`<div class="banner i" style="margin-bottom:14px"><span class="g">Aucun message n'est préparé quand l'annonce précise « agences s'abstenir » (ou équivalent). L'étiquette « Refus coché sur le site » signale les vendeurs qui ont coché le refus du démarchage sur Leboncoin, PAP… : un message est tout de même préparé. Les messages ne partent jamais seuls : vous les copiez et les envoyez vous-même depuis le site de l'annonce.</span></div>`+listBlock('pige')}
/* import des annonces Taktikimmo : lignes compactes [id,date,1re,dernière,enLigne,ville,cp,M|A,surf,terrain,pièces,prix,prixDépart,dpe,ges,site,url,photo,A|R,adresse,équip,extrait] */
async function pigeImportRows(rows){const EQ={Ja:'Jardin',Te:'Terrasse',Ba:'Balcon',Ga:'Garage',Pa:'Parking',Pi:'Piscine'};const t=today();const res={nouvelles:0,majs:0,horsLigne:0,pourAcquereurs:[]};
  const one=async r=>{const [id,date,prem,der,on,ville,cp,ty,surf,ter,pcs,prix,p0,dpe,ges,sup,url,photo,dem,adr,eq,txt,mr,desc,evo,kwh,co2,nbp,photos]=r;const pid='tk-'+id;const old=byId('pige',pid);
    if(!on&&old&&old.enLigne===false)return;if(!on&&old){await put('pige',pid,{enLigne:false,etatAnnonce:'Retirée',dateRetrait:t,releve:t,journal:[...(old.journal||[]),{d:t,statut:'',txt:'Annonce retirée des sites (constaté sur Taktikimmo)',par:''}]},{log:false});res.horsLigne++;return}
    const d={tkId:String(id),date,premiere:prem,derniere:der,enLigne:true,ville,cp:String(cp||''),type:ty==='M'?'Maison':ty==='A'?'Appartement':'',surface:surf||'',terrain:ter||'',pieces:pcs||'',prix:prix||'',prixInitial:p0||'',dpe,ges,support:sup,url,photo,demarchage:dem==='A'?'Autorisé':dem==='R'?'Refusé':'',adresse:adr||((old&&old.adresse)||''),equip:(String(eq||'').match(/../g)||[]).map(c=>EQ[c]).filter(Boolean),titre:txt,releve:t};if(mr!=null)d.mentionRefus=mr==='S';
    if(!on&&!old)res.nouvelles--;
    d.enLigne=!!on;d.etatAnnonce=on?'En ligne':'Retirée';if(!on)d.dateRetrait=der||t;else d.dateRetrait='';d.aBaisse=n(p0)>n(prix)?'Oui':'Non';d.tranchePrix=pgTranche(prix);if(desc)d.description=desc;if(evo)d.evo=evo;if(kwh)d.dpeKwh=kwh;if(co2)d.gesCo2=co2;if(nbp)d.nbParutions=nbp;if(Array.isArray(photos)&&photos.length)d.photos=photos;
    if(old&&old.enLigne===false&&on)d.journal=[...(old.journal||[]),{d:t,statut:'',txt:'Annonce de nouveau en ligne',par:''}];
    if(old&&n(old.prix)&&n(prix)&&n(prix)<n(old.prix))d.journal=[...(d.journal||old.journal||[]),{d:t,statut:'',txt:'Baisse de prix : '+eur(old.prix)+' → '+eur(prix),par:''}];
    if(!old){d.statut=on?'À traiter':'Vendu / retiré';d.agent=defAgent()||'Manon';res.nouvelles++}else res.majs++;
    await put('pige',pid,d,{id:pid,log:false});if(!old&&on&&pigeAcq(byId('pige',pid)||d).length)res.pourAcquereurs.push(pid)};
  for(let i=0;i<rows.length;i+=10)await Promise.all(rows.slice(i,i+10).map(one));window.__pigeImpRes=res;return res}
(async function pigeHashImp(){const h=location.hash;if(!/^#pige\?/.test(h))return;const iz=h.indexOf('impz='),i=h.indexOf('imp=');if(iz<0&&i<0)return;let rows=null;
  history.replaceState(null,'',location.pathname+'#pige');window.__pigeImpRes=null;
  try{if(iz>=0){const b64=h.slice(iz+5).replace(/-/g,'+').replace(/_/g,'/');const bin=Uint8Array.from(atob(b64),c=>c.charCodeAt(0));const txt=await new Response(new Blob([bin]).stream().pipeThrough(new DecompressionStream('gzip'))).text();rows=JSON.parse(txt)}else rows=JSON.parse(decodeURIComponent(h.slice(i+4)))}catch(_){window.__pigeImpRes={erreur:'données illisibles'};return}
  const go=()=>{if(!loaded||!S.pige){setTimeout(go,500);return}if(!canWrite){window.__pigeImpRes={erreur:'lecture seule'};return}
    pigeImportRows(rows).then(r=>{toast(`Annonces de particuliers : ${r.nouvelles} nouvelle(s), ${r.majs} mise(s) à jour${r.horsLigne?`, ${r.horsLigne} retirée(s)`:''}`,6000);render()}).catch(e=>{window.__pigeImpRes={erreur:String(e&&e.message||e)}})};go()})();
/* alertes : nouveaux biens correspondant aux acquéreurs */
function newMatches(){const R=[];S.recherches.filter(actifR).forEach(r=>{if(!Array.isArray(r.matchVus))return;const v=new Set(r.matchVus);const me=mine(r);
  matchesForRech(r).forEach(x=>{if(!v.has(x.b.id)&&!x.m.ko.some(k=>k==='Ville'||k==='Type')&&(me||mine(x.b)))R.push({r,b:x.b,m:x.m,pre:!A_VENDRE.includes(x.b.statut)})});
  if(me)pigeForRech(r).forEach(x=>{if(!v.has(x.p.id))R.push({r,b:x.p,m:x.m,pige:1})});
  pvForRech(r).forEach(x=>{if(!v.has(x.pv.id)&&(me||mine(x.pv)))R.push({r,b:pvBien(x.pv),m:x.m,pv:x.pv})})});return R.sort((a,b)=>b.m.score-a.m.score)}
const allMatchIds=r=>matchesForRech(r).map(x=>x.b.id).concat(pigeForRech(r).map(x=>x.p.id),pvForRech(r).map(x=>x.pv.id));
/* visite → prospect acquéreur automatique (origine du contact conservée) */
async function rechDepuisVisite(v){if(!canWrite)return;const ct=byId('contacts',v.acquereurId);if(!ct)return;if(v.date&&v.date<addDays(-180))return;if((S.transactions||[]).some(t=>t.acquereurId===ct.id))return;const ori=v.origineAcq||ct.origine||'',det=v.origineDetail||'';
  const cu={};if(!ct.origine&&ori)cu.origine=ori;if(!ct.categorie||ct.categorie==='Estimation')cu.categorie='Prospect acquéreur';else if(ct.categorie==='Vendeur')cu.categorie='Vendeur et acquéreur';else if(ct.categorie==='Prospect vendeur')cu.categorie='Prospect acquéreur';
  if(Object.keys(cu).length)await put('contacts',ct.id,cu,{log:false});
  const ex=S.recherches.find(r=>r.contactId===ct.id);
  if(ex){const up={};if(!ex.origine&&ori)up.origine=ori;if(!ex.origineDetail&&det)up.origineDetail=det;if(['','Découverte','Recherche active'].includes(ex.avancement||''))up.avancement='Visites en cours';if(Object.keys(up).length)await put('recherches',ex.id,up,{log:false});return}
  if(ct.rechAuto)return;
  const b=byId('biens',v.bienId)||{};const r={contactId:ct.id,statut:'Actif',agent:v.agent||ct.agent||defAgent(),origine:ori,origineDetail:det,types:b.type?[b.type]:[],villes:b.ville||'',budgetMax:n(b.prix)?Math.round(n(b.prix)*1.1/1000)*1000:'',surfaceMin:n(b.surface)?Math.floor(n(b.surface)*0.85):'',avancement:'Visites en cours',
    notes:`Créé automatiquement après la visite du ${dfr(v.date)} (${[b.type,b.surface?b.surface+' m²':'',b.ville,eur(b.prix)].filter(Boolean).join(' · ')}). Critères pré-remplis d'après ce bien : à ajuster avec l'acquéreur.`};
  r.matchVus=allMatchIds(r);const id=await put('recherches',null,r,{log:true});await put('contacts',ct.id,{rechAuto:true},{log:false});const k=matchesForRech(Object.assign({id},r)).filter(x=>x.b.id!==b.id).length;
  toast(`${cName(ct)} ajouté(e) aux prospects acquéreurs${k?` · ${k} autre${k>1?'s':''} bien${k>1?'s':''} pourrai${k>1?'ent':'t'} lui plaire`:''}`,7000)}
/* prospects vendeurs : rapprochement avec les acquéreurs (Manon et Nathalie) */
const pvBien=v=>({id:v.id,prix:v.prixSouhaite,ville:v.ville,cp:v.cp,type:v.type,surface:v.surface,pieces:v.pieces,terrain:v.terrain,equipements:[],agent:v.agent});
const pvActif=v=>!PV_FINIS.includes(v.statut);
const okMatch=m=>m.score>=60&&!m.budgetKo&&!m.ko.some(k=>k==='Ville'||k==='Type');
function pvForRech(r){if(!actifR(r))return[];return S.pvendeurs.filter(pvActif).map(pv=>({pv,m:matchInfo(r,pvBien(pv))})).filter(x=>okMatch(x.m)).sort((a,b)=>b.m.score-a.m.score)}
function acqForPv(pv){if(!pvActif(pv))return[];return S.recherches.filter(actifR).map(a=>({a,m:matchInfo(a,pvBien(pv))})).filter(x=>okMatch(x.m)).sort((x,y)=>y.m.score-x.m.score)}
/* tous les croisements acquéreurs ↔ vendeurs, entre Manon et Nathalie */
function croisements(){const R=[];S.recherches.filter(actifR).forEach(r=>{
  matchesForRech(r).forEach(x=>{if(!x.m.ko.some(k=>k==='Ville'||k==='Type'))R.push({r,k:A_VENDRE.includes(x.b.statut)?'Bien en vente':'Vendeur, bien pas encore en vente',col:'biens',o:x.b,ag:x.b.agent,m:x.m,nom:(x.b.vendeurs||[]).map(id=>lbl('contacts',id)).join(', ')})});
  pvForRech(r).forEach(x=>R.push({r,k:'Prospect vendeur',col:'pvendeurs',o:pvBien(x.pv),ag:x.pv.agent,m:x.m,nom:lbl('contacts',x.pv.contactId)}))});
  return R.sort((a,b)=>b.m.score-a.m.score)}
function vCroisements(){const f=ui.crF||'Tous';let R=croisements();
  if(f==='Entre Manon et Nathalie')R=R.filter(x=>x.r.agent&&x.ag&&x.r.agent!==x.ag);else if(AG.includes(f))R=R.filter(x=>x.r.agent===f||x.ag===f);
  const seg=`<div class="seg" style="margin-bottom:14px">${['Tous','Entre Manon et Nathalie',...AG].map(k=>`<button data-crf="${esc(k)}" aria-pressed="${f===k}">${esc(k)}</button>`).join('')}</div>`;
  const A=S.recherches.filter(actifR).length,V=S.biens.filter(b=>VENDABLE.includes(b.statut)).length,P=S.pvendeurs.filter(pvActif).length;
  const kp=`<div class="kpis"><div class="kpi"><b>${R.length}</b><span>Croisements</span></div><div class="kpi"><b>${new Set(R.map(x=>x.r.id)).size}</b><span>Acquéreurs concernés</span></div><div class="kpi"><b>${R.filter(x=>x.r.agent!==x.ag).length}</b><span>Entre Manon et Nathalie</span></div><div class="kpi"><b>${A} · ${V} · ${P}</b><span>Acquéreurs actifs · biens vendeurs · prospects vendeurs</span></div></div>`;
  const row=x=>{const o=x.o;return`<tr><td><a href="#" data-open="recherches" data-id="${esc(x.r.id)}" class="b">${esc(lbl('contacts',x.r.contactId)||'Acquéreur')}</a><div class="sub">${esc(x.r.agent||'')} · ${eur(x.r.budgetMax)||'budget ?'}</div></td>
    <td><a href="#" data-open="${x.col}" data-id="${esc(o.id)}" class="b">${esc([o.type,o.surface?o.surface+' m²':'',o.ville].filter(Boolean).join(' · ')||'Bien')}</a><div class="sub">${esc(x.k)}${x.nom?' · '+esc(x.nom):''}</div></td>
    <td class="num">${eur(o.prix)}</td><td>${esc(x.ag||'')}${x.r.agent&&x.ag&&x.r.agent!==x.ag?' <span class="tag al">croisé</span>':''}</td><td>${matchHTML(x.m)}</td></tr>`};
  return pageHead('Croisements','Acquéreurs, vendeurs et prospects vendeurs de Manon et Nathalie rapprochés automatiquement (type, ville, budget, surface, pièces…).','')+seg+kp
   +(R.length?`<div class="scroll"><table><thead><tr><th>Acquéreur</th><th>Vendeur / bien</th><th class="num">Prix</th><th>Agent du vendeur</th><th>Correspondance</th></tr></thead><tbody>${R.map(row).join('')}</tbody></table></div>`
   :`<div class="card"><p class="sub" style="margin:0">${A?'Aucun croisement pour l\'instant : aucun vendeur ne correspond aux critères de vos acquéreurs actifs.':'Aucun prospect acquéreur actif : enregistrez les critères de vos acquéreurs (page Prospects acquéreurs) pour voir apparaître les croisements.'} Vous serez prévenues dès qu'un croisement apparaît.</p></div>`)}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-crf]');if(!b)return;e.preventDefault();ui.crF=b.dataset.crf;render()},true);
async function markMatchVus(rid,bid){const r=byId('recherches',rid);if(!r||!canWrite)return;const ids=bid?[bid]:allMatchIds(r);await put('recherches',rid,{matchVus:[...new Set([...(r.matchVus||[]),...ids])]},{log:false})}
const MTN_K='lc_match_notif';let mtBase=false;
function checkNewMatches(){if(!loaded||!Array.isArray(S.recherches))return;
  if(canWrite&&!mtBase){mtBase=true;S.recherches.forEach(r=>{if(!Array.isArray(r.matchVus))put('recherches',r.id,{matchVus:allMatchIds(r)},{log:false}).catch(()=>{})})}
  const P=newMatches(),keys=P.map(x=>x.r.id+'|'+x.b.id);let vus=null;try{vus=JSON.parse(localStorage.getItem(MTN_K)||'null')}catch(_){}
  if(!Array.isArray(vus)){try{localStorage.setItem(MTN_K,JSON.stringify(keys))}catch(_){}return}
  const set=new Set(vus);const nv=P.filter((x,i)=>!set.has(keys[i]));if(!nv.length)return;
  try{localStorage.setItem(MTN_K,JSON.stringify([...new Set(vus.concat(keys))].slice(-3000)))}catch(_){}
  const one=x=>`${lbl('contacts',x.r.contactId)||'Acquéreur'} (${x.r.agent||''}) ↔ ${x.pige?'particulier · ':x.pv?'prospect vendeur de '+(x.pv.agent||'')+' · ':x.b.agent&&x.b.agent!==x.r.agent?'bien de '+x.b.agent+' · ':''}${[x.b.type,x.b.surface?x.b.surface+' m²':'',x.b.ville].filter(Boolean).join(' · ')} · ${eur(x.b.prix)} (${x.m.score} %)`;
  const title=nv.length>1?nv.length+' nouveaux biens pour vos acquéreurs':'Un bien correspond à '+(lbl('contacts',nv[0].r.contactId)||'un acquéreur');
  const body=nv.slice(0,6).map(one).join('\n')+(nv.length>6?'\n…':'');
  toast(title,9000);matchNotifShow(title,body)}
async function matchNotifShow(title,body){
  if(desk&&desk.notification){if(notifOK)desk.notification.show({title,body}).catch(()=>{});return}
  if(!('Notification' in window)||Notification.permission!=='granted')return;
  const opt={body,icon:'icon.png',badge:'icon.png',tag:'lc-match',renotify:true,data:{url:location.href.split('#')[0]+'#acquereurs'}};
  try{const reg=navigator.serviceWorker&&await navigator.serviceWorker.getRegistration();if(reg){await reg.showNotification(title,opt);return}}catch(_){}
  try{const n0=new Notification(title,opt);n0.onclick=()=>{window.focus();location.hash='#acquereurs';n0.close()}}catch(_){}}
function newMatchesCard(){const P=newMatches();const perm=(desk&&desk.notification)?(notifOK?'granted':'default'):(('Notification' in window)?Notification.permission:'unsupported');
  const nb=perm==='default'?`<button class="ghost sm" data-mnotif="1">Activer les notifications</button>`:'';
  if(!P.length)return`<div class="banner i" style="margin-bottom:14px"><span class="g">Rapprochement automatique : dès qu'un bien en vente correspond à un acquéreur actif (nouveau bien, baisse de prix, critères modifiés), il apparaît ici et vous êtes prévenue.</span>${nb}</div>`;
  return`<div class="card" style="margin-bottom:18px"><h3>Nouveaux biens pour vos acquéreurs <span class="sub" style="font:500 13px Montserrat">${P.length}</span> ${nb}</h3><div class="list">${P.map(x=>{const b=x.b;return`<div class="it"><span class="dot r"></span><div class="g" data-open="recherches" data-id="${esc(x.r.id)}" style="cursor:pointer"><span class="b">${esc(lbl('contacts',x.r.contactId)||'Acquéreur')}</span> <span class="sub">→ ${x.pige?'<span class="tag">Particulier</span> ':x.pv?'<span class="tag">Prospect vendeur de '+esc(x.pv.agent||'')+'</span> ':x.pre?'<span class="tag">Pas encore en vente</span> ':''}${!x.pige&&!x.pv&&x.b.agent&&x.b.agent!==x.r.agent?'<span class="tag al">Bien de '+esc(x.b.agent)+'</span> ':''}${esc([b.type,b.surface?b.surface+' m²':'',b.ville].filter(Boolean).join(' · '))} · ${eur(b.prix)}${b.g3mandat?' (réf. '+esc(b.g3mandat)+')':''}</span><div>${matchHTML(x.m)}</div></div>${canWrite?`<button class="ghost sm" data-mvu="${esc(x.r.id)}" data-mvb="${esc(b.id)}">Vu</button>`:''}</div>`}).join('')}</div></div>`}
document.addEventListener('click',async e=>{const b=e.target.closest&&e.target.closest('[data-mvu],[data-mnotif]');if(!b)return;e.preventDefault();e.stopPropagation();
  if(b.dataset.mnotif){try{if(desk&&desk.permissions){const r=await desk.permissions.request(['notifications']);notifOK=r.notifications==='granted'}else if('Notification' in window)await Notification.requestPermission()}catch(_){}
    toast(((desk&&desk.notification)?notifOK:('Notification' in window&&Notification.permission==='granted'))?'Vous serez prévenue à chaque nouveau bien correspondant':'Notifications refusées');render();return}
  await markMatchVus(b.dataset.mvu,b.dataset.mvb||'');if(D&&D.c==='recherches'&&D.id===b.dataset.mvu){const r=byId('recherches',D.id);D.r=r;const ex=$('#rmCard');if(ex)ex.outerHTML=rechMatchCard(r,matchesForRech(r,50),false)}},true);
function matchHTML(m){return`<span class="match"><b>${m.score} %</b> · ${m.ok.map(x=>`<span class="ok">✓ ${esc(x)}</span>`).join(' ')} ${m.ko.map(x=>`<span class="ko">✗ ${esc(x)}</span>`).join(' ')} ${m.uk.map(x=>`<span class="uk">? ${esc(x)}</span>`).join(' ')}</span>`}

/* ---------- états calculés ---------- */
function mandatEtat(m){if(m.etat==='Signé'||!m.etat&&m.dateSignature){if(m.dateFin&&m.dateFin<today())return'Expiré';if(m.dateFin&&m.dateFin<=addDays(30))return'Expire bientôt';return'Actif'}return m.etat||'À signer'}
const tacheLate=t=>t.statut!=='Terminé'&&t.echeance&&t.echeance<today();
const tacheStatut=t=>tacheLate(t)?'En retard':(t.statut||'À faire');
const dureeDepuis=d=>{if(!d)return'';const t=today();const k=ecart(d,t);if(k<0)return'';if(k<30)return k+' j';
  const a=new Date(d+'T12:00:00'),b=new Date(t+'T12:00:00');let m=(b.getFullYear()-a.getFullYear())*12+(b.getMonth()-a.getMonth());if(b.getDate()<a.getDate())m--;
  const x=new Date(a);x.setMonth(x.getMonth()+m);const j=ecart(ymd(x),t);return m+' mois'+(j?' '+j+' j':'')};
const nextPoint=b=>{const m=S.mandats.find(x=>x.bienId===b.id);const base=b.dernierPoint||b.dateEnLigne||(m&&(m.dateSignature||m.dateDebut))||b.creeLe;return base?addTo(base,parseInt(b.freqPoint)||15):''};
function tagCls(s){
  if(['Actif','Signé','En commercialisation','Mandat obtenu','Vente réalisée','Vendu','Très intéressé','Terminé','Rendez-vous obtenu','Estimation obtenue','Avis de valeur transmis','Répondu'].includes(s))return'ok';
  if(['Expiré','Expire bientôt','En retard','Haute','Opposition','Avis de valeur à transmettre','Pas intéressé','Annulée','Mandat expiré','À répondre'].includes(s))return'al';
  if(['Archivé','Retiré de la vente','Résilié','Sans suite','Abandonné','A acheté','En pause','Basse','Sans réponse','Sans réponse nécessaire'].includes(s))return'off';
  return''}
const tag=s=>s?`<span class="tag ${tagCls(s)}">${esc(s)}</span>`:'';
const photoUrl=id=>!id?'':/^https:\/\//.test(id)?id:window.__assetUrl?window.__assetUrl(id):/^[A-Za-z0-9_-]{8,64}$/.test(id)?'/_blob/'+id:'';
const docsMandat=m=>{if(!m)return[];return S.documents.filter(d=>d.assetId&&(d.mandatId===m.id||(d.bienId&&d.bienId===m.bienId&&(d.categorie==='Mandats'||/mandat|avenant|d[ée]l[ée]gation/i.test(d.nom||''))))).sort((a,b)=>String(a.creeLe||'').localeCompare(String(b.creeLe||'')))};
const docKind=d=>/avenant/i.test(d.nom||'')?'Avenant':/d[ée]l[ée]gation/i.test(d.nom||'')?'Délégation':'Mandat';
const eyeBtn=(d,label)=>d&&d.assetId?`<button type="button" class="eye" data-view="${esc(d.id)}" data-stop="1" title="Voir ${esc(d.nom||'le document')}" aria-label="Voir ${esc(d.nom||'le document')}">${ico('eye')}${label?`<span>${esc(label)}</span>`:''}</button>`:'';
const eyesMandat=m=>{const L=docsMandat(m);return L.map(d=>eyeBtn(d,L.length>1?docKind(d):'')).join('')};
function viewDoc(id){const d=byId('documents',id);const u=d&&photoUrl(d.assetId);if(!u){toast('Fichier indisponible');return}
  const im=/^image\//.test(d.mime||'');const touch=matchMedia('(max-width:760px),(pointer:coarse)').matches;
  if(touch&&!im){window.open(u,'_blank','noopener');return}
  let v=document.getElementById('docView');if(!v){v=document.createElement('div');v.id='docView';document.body.appendChild(v);
    v.addEventListener('click',e=>{if(e.target===v||e.target.closest('[data-dvclose]'))v.classList.remove('on')});
    document.addEventListener('keydown',e=>{if(e.key==='Escape')v.classList.remove('on')})}
  v.innerHTML=`<div class="dvbox"><div class="dvhead"><b>${esc(d.nom||d.fichier||'Document')}</b><span class="g"></span><a class="btn" href="${u}" target="_blank" rel="noopener">Ouvrir dans un onglet</a><button class="ghost" data-dvclose="1" aria-label="Fermer">✕</button></div>${im?`<div class="dvimg"><img src="${u}" alt=""></div>`:`<iframe src="${u}#view=FitH" title="${esc(d.nom||'Document')}"></iframe>`}</div>`;
  v.classList.add('on')}
document.addEventListener('click',e=>{const b=e.target.closest('[data-view]');if(!b)return;e.preventDefault();e.stopPropagation();viewDoc(b.dataset.view)},true);

/* ---------- automatismes entre rubriques ---------- */
const ETAPE_TO_BIEN={'Offre reçue':'Sous offre','Offre en négociation':'Sous offre','Offre acceptée':'Sous offre','Compromis en préparation':'Sous offre','Compromis signé':'Compromis signé','Conditions suspensives en cours':'Compromis signé','Acte authentique programmé':'Acte authentique prévu','Vente réalisée':'Vendu'};
async function afterSave(c,id,d,old){
  try{
  if(['visites','rdv','estimations'].includes(c))setTimeout(()=>kmDepuisAgenda(false),800);
  if(c==='biens'&&id&&d.adresse&&(!d.cadastre||(old&&old.adresse!==d.adresse&&!(d.cadastre&&d.cadastre.manuel)))){const bb=Object.assign({},d,{id});cadChercher(bb).then(cc=>put('biens',id,{cadastre:cc},{log:false})).catch(()=>{})}
  if(c==='rdv')await rdvVendTask(Object.assign({id},d));
  if(c==='rdv')await rdvVisiteLien(id,Object.assign({id},d));
  if(c==='visites'&&String(id).startsWith('rv-'))await visiteVersRdv(id,d);
  if(c==='biens'&&d.statut==='Vendu'&&!d.dateVente&&!(old&&old.statut==='Vendu'))await put('biens',id,{dateVente:today()},{log:false});
  if(c==='transactions'&&(!old||(old.dateActe||old.dateSignature)!==(d.dateActe||d.dateSignature)||!byId('taches','cad1-'+id)))await giftTasks(id,d);
  if(c==='transactions'&&d.dateActe&&(!old||old.dateActe!==d.dateActe||!byId('taches','avis-t-'+id)))await avisTaskVente(id,d);
  if(c==='transactions'&&d.financementOk&&!(old&&old.financementOk)&&!d.dateFinancement)await put('transactions',id,{dateFinancement:today()},{log:false});
  if(c==='transactions'&&d.bienId&&d.etape!==(old&&old.etape)){
    const b=byId('biens',d.bienId);const st=ETAPE_TO_BIEN[d.etape];
    if(b&&st&&b.statut!==st){const up={statut:st};if(st==='Vendu'&&!b.dateVente)up.dateVente=d.dateActe||today();await put('biens',b.id,up,{log:false});toast('Statut du bien mis à jour : '+st)}
    if(b&&d.etape==='Annulée'&&['Sous offre','Compromis signé'].includes(b.statut))await put('biens',b.id,{statut:'En commercialisation'},{log:false});
    if(d.etape==='Vente réalisée')await recoOnSale(id,d);
    if(d.etape==='Vente réalisée'){for(const m of S.mandats.filter(m=>m.bienId===d.bienId&&m.etat==='Signé'))await put('mandats',m.id,{etat:'Terminé'},{log:false})}}
  if(c==='mandats'&&d.etat==='Signé'&&d.bienId&&!(old&&old.etat==='Signé')){const b=byId('biens',d.bienId);if(b&&['À estimer','Estimé','Mandat à signer'].includes(b.statut)){await put('biens',b.id,{statut:'En commercialisation',prix:b.prix||d.prix,honoraires:b.honoraires||d.honoraires},{log:false});toast('Bien passé en commercialisation')}}
  if(c==='estimations'&&d.bienId&&d.prixConseille){const b=byId('biens',d.bienId);if(b&&b.statut==='À estimer')await put('biens',b.id,{statut:'Estimé'},{log:false})}
  if(c==='biens'&&!old){const ms=matchesForBien(Object.assign({id},d));if(ms.length)toast(ms.length+' acquéreur'+(ms.length>1?'s correspondent':' correspond')+' à ce bien',4000)}
  if(c==='visites')await avisTaskVisite(id,d);
  if(c==='visites'&&(!old||old.date!==d.date||old.heure!==d.heure||old.bienId!==d.bienId||old.acquereurId!==d.acquereurId||!!old.pieceRecue!==!!d.pieceRecue||(old.pieceNumero||'')!==(d.pieceNumero||'')))await visitTasks(id,d);
  if(c==='visites'&&d.acquereurId){const ct0=byId('contacts',d.acquereurId);if(ct0&&((d.email&&!ct0.email)||(d.tel&&!ct0.tel)))await put('contacts',ct0.id,{email:ct0.email||d.email,tel:ct0.tel||d.tel},{log:false})}
  if(c==='visites'&&d.acquereurId){const ct=byId('contacts',d.acquereurId);if(ct&&(!ct.dernierContact||ct.dernierContact<d.date)&&d.date<=today())await put('contacts',ct.id,{dernierContact:d.date},{log:false})}
  }catch(_){}
}
/* =========================================================
   3. Interface : menu, listes, fiches, formulaires
   ========================================================= */
const PAGES=[['tableau','Tableau de bord'],['agenda','Agenda'],['taches','Tâches et relances'],['#','Clients'],['contacts','Contacts'],['acquereurs','Prospects acquéreurs'],['vendeurs','Prospects vendeurs'],['#','Biens et ventes'],['biens','Biens immobiliers'],['estimations','Estimations'],['visites','Visites'],['notaires','Notaires'],['#','Communication'],['annonces','Annonces'],['reseaux','Réseaux sociaux'],['avis','Avis clients'],['plans','Plans'],['documents','Documents'],['#','Prospection'],['prospection','Prospection'],['pige','Annonces particuliers'],['argumentaires','Argumentaires'],['#','Pilotage'],['statistiques','Statistiques'],['finances','Finances'],['repartition','Répartition des ventes'],['parametres','Paramètres']];
const PAGE_COL={contacts:'contacts',biens:'biens',acquereurs:'recherches',vendeurs:'pvendeurs',estimations:'estimations',mandats:'mandats',visites:'visites',ventes:'transactions',agenda:'rdv',taches:'taches',documents:'documents',prospection:'actions',pige:'pige',avis:'avis'};
const page=()=>{const h=(location.hash||'').slice(1);return h!=='#'&&PAGES.some(p=>p&&p[0]===h)?h:'tableau'};
function urgentCount(){const t=today();return S.taches.filter(mine).filter(x=>x.statut!=='Terminé'&&x.echeance&&x.echeance<=t).length+S.contacts.filter(mine).filter(c=>c.relance&&c.relance<=t).length+S.visites.filter(mine).filter(v=>v.relance&&v.relance<=t).length+S.pvendeurs.filter(mine).filter(v=>v.relance&&v.relance<=t&&!PV_FINIS.includes(v.statut)).length+(S.pige||[]).filter(mine).filter(v=>v.relance&&v.relance<=t&&v.statut==='Message envoyé').length+S.actions.filter(mine).filter(a=>a.relance&&a.relance<=t&&a.resultat==='À relancer').length+S.biens.filter(mine).filter(b=>SUIVI_VENDEUR.includes(b.statut)&&nextPoint(b)&&nextPoint(b)<=t).length}
function renderNav(){
  try{checkNewAvis()}catch(_){}
  try{checkNewMatches()}catch(_){}
  let nm=0;try{nm=newMatches().length}catch(_){}
  const p=page(),u=urgentCount(),ar=S.avis?S.avis.filter(mine).filter(a=>(a.statut||'À répondre')==='À répondre').length:0;
  $('#nav').innerHTML=PAGES.map(x=>x&&x[0]==='#'?`<div class="navh">${x[1]}</div>`:x?`<a href="#${x[0]}" aria-current="${p===x[0]?'page':'false'}">${ico(x[0])}<span>${x[1]}</span>${x[0]==='taches'&&u?`<span class="cnt">${u}</span>`:''}${x[0]==='acquereurs'&&nm?`<span class="cnt" title="Nouveaux biens correspondants">${nm}</span>`:''}${x[0]==='avis'&&ar?`<span class="cnt" title="Avis à répondre">${ar}</span>`:''}</a>`:'<div class="navsep"></div>').join('')+'<div class="navsep"></div><a href="https://lacabane-immo.com/" target="_blank" rel="noopener" title="Ouvrir lacabane-immo.com dans un nouvel onglet"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.6 3.6 5.4 3.6 8.5s-1.1 5.9-3.6 8.5c-2.5-2.6-3.6-5.4-3.6-8.5s1.1-5.9 3.6-8.5z"/></svg><span>Mon site ↗</span></a><a href="https://admin.3gimmobilier.fr/admin" target="_blank" rel="noopener" title="Ouvrir mon espace 3G Immobilier dans un nouvel onglet"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4.5h5.5V10M19.5 4.5 11 13"/><path d="M17 14v5.5H4.5V7H10"/></svg><span>Espace 3G ↗</span></a>';
  document.querySelectorAll('#agentSeg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.a===ui.agent));
  $('#me').innerHTML=meAgent()?av(meAgent())+'<span>'+esc(meAgent())+'</span>':'';
}

/* ---------- listes ---------- */
const byNom=(a,b)=>String(a.nom||'').localeCompare(String(b.nom||''),'fr',{sensitivity:'base'})||String(a.prenom||'').localeCompare(String(b.prenom||''),'fr',{sensitivity:'base'});
const nameCell=(c,extra='')=>c?`<span class="b">${esc(cName(c))}</span>${extra}`:'<span class="sub">—</span>';
const LIST={
 contacts:{cols:[['Contact',r=>`<span class="b">${esc(cName(r))}</span><div class="sub">${esc(r.email||'')}</div>`],['Téléphone',r=>esc(r.tel)],['Catégorie',r=>tag(r.categorie)],['Ville',r=>esc(r.ville)],['Origine',r=>esc(r.origine)],
   ['Relance',r=>r.relance?`<span class="${r.relance<=today()?'late':''}">${dfr(r.relance)}</span>`:'','num'],['Agent',r=>`<span class="ag">${av(r.agent,'sm')} ${esc(r.agent)}</span>`]],
   filters:['categorie','agent','origine','ville'],sort:byNom},
 biens:{cols:[['Bien',r=>`<div class="cell">${r.photos&&r.photos[0]?`<img class="thumb" src="${photoUrl(r.photos[0])}" alt="" loading="lazy">`:'<span class="thumb"></span>'}<div><span class="b">${nomsBien(r)?esc(nomsBien(r))+' · ':''}${esc(r.adresse||'Sans adresse')}</span><div class="sub">${esc([r.ref,r.ville].filter(Boolean).join(' · '))}${r.g3id?(r.en3g===false?' <span class="tag off">plus sur 3G</span>':' <span class="tag">3G</span>'):''}</div></div></div>`],
   ['Type',r=>esc([r.type,r.surface?r.surface+' m²':''].filter(Boolean).join(' · '))],['Prix',r=>eur(r.prix),'num'],['Statut',r=>tag(r.statut)],
   ['Vendeur',r=>esc((r.vendeurs||[]).map(id=>lbl('contacts',id)).join(', '))],
   ['En ligne',r=>r.dateEnLigne&&SUIVI_VENDEUR.includes(r.statut)?dureeDepuis(r.dateEnLigne):'','num'],
   ['Point vendeur',r=>{const p=nextPoint(r);return p&&SUIVI_VENDEUR.includes(r.statut)?`<span class="${p<=today()?'late':''}">${p<=today()?'à faire':dfr(p)}</span>`:''},'num'],
   ['Acquéreurs',r=>{const k=matchesForBien(r).length;return k?`<span class="tag al">${k}</span>`:''},'num'],['Agent',r=>`<span class="ag">${av(r.agent,'sm')} ${esc(r.agent)}</span>`]],
   filters:['statut','type','agent','ville'],sort:(a,b)=>String(b.creeLe||'').localeCompare(a.creeLe||'')||String(b.maj).localeCompare(a.maj)},
 pige:{cols:[['Bien',r=>`${r.photo?`<img class="thumb" src="${esc(r.photo)}" alt="" loading="lazy" style="float:left;margin-right:8px">`:''}<span class="b">${esc([r.type,r.surface?r.surface+' m²':'',r.terrain?'terrain '+nf.format(r.terrain)+' m²':''].filter(Boolean).join(' · '))}</span><div class="sub">${esc(r.ville||'')}${r.support?' · '+esc(r.support):''}</div>`],
   ['Prix',r=>eur(r.prix)+(n(r.prixInitial)>n(r.prix)?`<div class="sub late">${eur(n(r.prix)-n(r.prixInitial))}</div>`:''),'num'],
   ['Parution',r=>`${r.premiere?dfr(r.premiere):''}<div class="sub">${r.enLigne===false?'retirée'+(r.dateRetrait?' le '+dfr(r.dateRetrait):''):(r.premiere?'en ligne depuis '+dureeDepuis(r.premiere):'')}</div>`,'num'],
   ['Analyse',r=>pigeTags(r)],['Où j\'en suis',r=>{const j=(r.journal||[]).slice(-1)[0];return tag(r.statut||'À traiter')+(j?`<div class="sub">${dfr(j.d)} · ${esc(String(j.txt).slice(0,60))}</div>`:'')}]],
   filters:['statut','etatAnnonce','aBaisse','type','ville','tranchePrix','demarchage'],sort:(a,b)=>pigePrio(b)-pigePrio(a)||String(b.date||'').localeCompare(a.date||'')},
 pvendeurs:{cols:[['Vendeur',r=>{const c=byId('contacts',r.contactId);return nameCell(c,`<div class="sub">${esc(c?c.tel||c.email||'':'')}</div>`)}],
   ['Bien',r=>`${esc([r.type,r.surface?r.surface+' m²':''].filter(Boolean).join(' · '))}<div class="sub">${esc([r.adresse,r.ville].filter(Boolean).join(', '))}</div>`],
   ['Projet',r=>esc([r.delai,r.motivation].filter(Boolean).join(' · '))],['Prix souhaité',r=>eur(r.prixSouhaite),'num'],['Maturité',r=>r.maturite?tag(r.maturite):''],
   ['Relance',r=>r.relance?`<span class="${r.relance<=today()&&!PV_FINIS.includes(r.statut)?'late':''}">${dfr(r.relance)}</span>`:'','num'],['Statut',r=>tag(r.statut||'À contacter')],['Agent',r=>`<span class="ag">${av(r.agent,'sm')} ${esc(r.agent)}</span>`]],
   filters:['statut','maturite','ville','agent'],sort:(a,b)=>(PV_FINIS.includes(a.statut)-PV_FINIS.includes(b.statut))||String(a.relance||'9').localeCompare(b.relance||'9')||String(b.creeLe||'').localeCompare(a.creeLe||'')},
 recherches:{cols:[['Acquéreur',r=>{const c=byId('contacts',r.contactId);return nameCell(c,`<div class="sub">${esc(c?c.tel||c.email||'':'')}</div>`)}],
   ['Budget',r=>(r.budgetMin?eur(r.budgetMin)+' – ':'')+eur(r.budgetMax),'num'],['Recherche',r=>esc([(r.types||[]).join('/'),r.surfaceMin?'≥ '+r.surfaceMin+' m²':'',r.villes].filter(Boolean).join(' · '))],
   ['Financement',r=>esc(finTxt(r))],['Statut',r=>tag(r.statut||'Actif')],['Biens',r=>{const k=matchesForRech(r).length;return k?`<span class="tag al">${k}</span>`:''},'num'],['Agent',r=>`<span class="ag">${av(r.agent,'sm')} ${esc(r.agent)}</span>`]],
   filters:['statut','origine','financement','agent'],sort:(a,b)=>(actifR(b)-actifR(a))||String(b.maj).localeCompare(a.maj)},
 estimations:{cols:[['Vendeur',r=>nameCell(byId('contacts',r.contactId))],['Adresse',r=>`${esc(r.adresse)}<div class="sub">${esc(r.ville)}</div>`],['Rendez-vous',r=>r.dateRdv?dfr(r.dateRdv)+(r.heureRdv?' '+esc(r.heureRdv):''):'','num'],
   ['Fourchette',r=>r.prixMin||r.prixMax?eur(r.prixMin)+' – '+eur(r.prixMax):'','num'],['Conseillé',r=>eur(r.prixConseille),'num'],['Statut',r=>tag(r.statut)],['Agent',r=>`<span class="ag">${av(r.agent,'sm')} ${esc(r.agent)}</span>`]],
   filters:['statut','agent'],sort:(a,b)=>String(b.dateRdv||b.creeLe).localeCompare(a.dateRdv||a.creeLe)},
 mandats:{cols:[['N°',r=>`<span class="b">${esc(r.numero||'—')}</span>`],['',r=>`<span class="eyes">${eyesMandat(r)}</span>`],['Bien',r=>bTag(r.bienId)],['Mandant(s)',r=>esc((r.mandants&&r.mandants.length?r.mandants:[r.vendeurId].filter(Boolean)).map(id=>lbl('contacts',id)).join(', '))],['Type',r=>esc(r.type)],
   ['Fin',r=>r.dateFin?`<span class="${['Expiré','Expire bientôt'].includes(mandatEtat(r))?'late':''}">${dfr(r.dateFin)}</span>`:'','num'],['Statut',r=>tag(mandatEtat(r))],['Prix',r=>eur(r.prix),'num'],['Agent',r=>`<span class="ag">${av(r.agent,'sm')} ${esc(r.agent)}</span>`]],
   filters:['_etat','type','agent'],sort:(a,b)=>String(a.dateFin||'9').localeCompare(b.dateFin||'9')},
 visites:{cols:[['Date',r=>dfr(r.date)+(r.heure?' '+esc(r.heure):''),'num'],['Bien',r=>bTag(r.bienId)],['Acquéreur',r=>esc(lbl('contacts',r.acquereurId))],['Intérêt',r=>tag(r.interet)],
   ['Relance',r=>r.relance?`<span class="${r.relance<=today()?'late':''}">${dfr(r.relance)}</span>`:'','num'],['Agent',r=>`<span class="ag">${av(r.agent,'sm')} ${esc(r.agent)}</span>`]],
   filters:['interet','agent'],sort:(a,b)=>String(b.date).localeCompare(a.date)},
 transactions:{cols:[['Bien',r=>`<span class="b">${bTag(r.bienId)}</span>`],['Acquéreur',r=>esc(lbl('contacts',r.acquereurId))],['Offre',r=>eur(r.prixOffre),'num'],['Accepté',r=>eur(r.prixAccepte),'num'],['Honoraires',r=>eur(r.honoraires),'num'],['Étape',r=>tag(r.etape)],['Agent',r=>`<span class="ag">${av(r.agent,'sm')} ${esc(r.agent)}</span>`]],
   filters:['etape','agent'],sort:(a,b)=>ETAPES_ALL.indexOf(a.etape)-ETAPES_ALL.indexOf(b.etape)},
 taches:{cols:[['Tâche',r=>`<span class="b">${esc(r.titre)}</span><div class="sub">${esc([lbl('contacts',r.contactId),lbl('biens',r.bienId)].filter(Boolean).join(' · '))}</div>`],['Échéance',r=>r.echeance?`<span class="${tacheLate(r)?'late':''}">${dfr(r.echeance)}</span>`:'','num'],['Priorité',r=>r.priorite==='Haute'?tag('Haute'):esc(r.priorite||'Normale')],['Statut',r=>tag(tacheStatut(r))],['Agent',r=>`<span class="ag">${av(r.agent,'sm')} ${esc(r.agent)}</span>`]],
   filters:['_tstat','priorite','agent'],sort:(a,b)=>(a.statut==='Terminé')-(b.statut==='Terminé')||String(a.echeance||'9').localeCompare(b.echeance||'9')||PRIOS.indexOf(a.priorite||'Normale')-PRIOS.indexOf(b.priorite||'Normale')},
 documents:{cols:[['Document',r=>`<span class="b">${esc(r.nom)}</span><div class="sub">${esc(r.fichier||'')}${r.taille?' · '+Math.max(1,Math.round(r.taille/1024))+' Ko':''}</div>`],['Catégorie',r=>esc(r.categorie)],['Rattaché à',r=>esc([lbl('contacts',r.contactId),lbl('biens',r.bienId),r.transactionId?lbl('transactions',r.transactionId):''].filter(Boolean).join(' · '))],['Ajouté le',r=>dfr(r.creeLe),'num'],['',r=>eyeBtn(r)]],
   filters:['categorie','agent'],sort:(a,b)=>String(b.maj).localeCompare(a.maj)},
 actions:{cols:[['Date',r=>dfr(r.date),'num'],['Action',r=>`<span class="b">${esc(r.type)}</span><div class="sub">${esc(r.adresse||'')}</div>`],['Contact',r=>esc(lbl('contacts',r.contactId))],['Résultat',r=>tag(r.resultat)],['Relance',r=>r.relance?`<span class="${r.relance<=today()&&r.resultat==='À relancer'?'late':''}">${dfr(r.relance)}</span>`:'','num'],['Agent',r=>`<span class="ag">${av(r.agent,'sm')} ${esc(r.agent)}</span>`]],
   filters:['type','resultat','agent'],sort:(a,b)=>String(b.date).localeCompare(a.date)},
 avis:{cols:[['Date',r=>dfr(r.date),'num'],['Note',r=>stars(r.note)],['Avis',r=>`<span class="b">${esc(r.auteur||'Anonyme')}</span><div class="sub">${esc(String(r.texte||'').slice(0,110))}${String(r.texte||'').length>110?'…':''}</div>`],['Plateforme',r=>esc(r.plateforme||'')],['Statut',r=>tag(r.statut||'À répondre')],['Agent',r=>`<span class="ag">${av(r.agent,'sm')} ${esc(r.agent||'')}</span>`]],filters:['plateforme','statut','agent'],sort:(a,b)=>String(b.date).localeCompare(a.date)},
 posts:{cols:[['Date',r=>dfr(r.date),'num'],['Réseau',r=>`<span class="b">${esc(r.reseau||'')}</span><div class="sub">${esc(r.type||'')}</div>`],['Bien',r=>bTag(r.bienId)],['Vues',r=>nf.format(n(r.vues)),'num'],['J\'aime',r=>nf.format(n(r.likes)),'num'],['Comm.',r=>nf.format(n(r.commentaires)),'num'],['Partages',r=>nf.format(n(r.partages)),'num']],filters:['reseau','type','agent'],sort:(a,b)=>String(b.date).localeCompare(a.date)},
 adresses:{cols:[['Adresse',r=>`<span class="b">${esc(r.adresse)}</span><div class="sub">${esc([r.cp,r.ville].filter(Boolean).join(' '))}${r.proprietaire?' · '+esc(r.proprietaire):''}</div>`],['Origine',r=>esc(String(r.origine||'').replace(/ \(.*/,''))+(r.donneePar?`<div class="sub">${esc(r.donneePar)}</div>`:'')],['DPE',r=>r.dpe?`<span class="tag ${['F','G'].includes(r.dpe)?'al':''}">${esc(r.dpe)}${r.ges?' / '+esc(r.ges):''}</span>`:''],['Statut',r=>tag(r.opposition?'Opposition':r.statut)],['Campagne',r=>esc(r.campagne||'')+(r.retour?`<div class="sub">${esc(r.retour)}${r.resultat?' · '+esc(r.resultat):''}</div>`:'')],['Agent',r=>`<span class="ag">${av(r.agent,'sm')} ${esc(r.agent||'')}</span>`]],
   filters:['origine','statut','dpe','ville','agent'],sort:(a,b)=>String(b.date||'').localeCompare(a.date||'')},
 depenses:{cols:[['Date',r=>dfr(r.date),'num'],['Libellé',r=>esc(r.libelle)],['Catégorie',r=>esc(r.categorie)],['Montant',r=>eur(r.montant),'num'],['Agent',r=>`<span class="ag">${av(r.agent,'sm')} ${esc(r.agent)}</span>`]],filters:['categorie','agent'],sort:(a,b)=>String(b.date).localeCompare(a.date)},
 trajets:{cols:[['Date',r=>dfr(r.date),'num'],['Motif',r=>`${esc(r.motif)}<div class="sub">${esc([r.depart,r.arrivee].filter(Boolean).join(' → '))}${r.auto?(r.calcul?' · distance routière'+(r.precis?'':' (une adresse approximative)'):' · estimation par commune'):''}</div>`],['Km',r=>nf.format(n(r.km)*(r.ar?2:1))+' km','num'],['Agent',r=>`<span class="ag">${av(r.agent,'sm')} ${esc(r.agent)}</span>`]],filters:['agent'],sort:(a,b)=>String(b.date).localeCompare(a.date)},
 rdv:{cols:[['Date',r=>dfr(r.date)+(r.heure?' '+esc(r.heure):''),'num'],['Rendez-vous',r=>`<span class="b">${esc(r.titre)}</span>`],['Type',r=>esc(r.type==='Autre'&&r.typeAutre?r.typeAutre:r.type)],['Contact',r=>esc(lbl('contacts',r.contactId))],['Agent',r=>`<span class="ag">${av(r.agent,'sm')} ${esc(r.agent)}</span>`]],filters:['type','agent'],sort:(a,b)=>String(a.date).localeCompare(b.date)}
};
const FLABEL={_etat:'Statut',_tstat:'Statut'};
const FCOL={contacts:{'Catégorie':'categorie','Ville':'ville','Origine':'origine','Agent':'agent'},biens:{'Type':'type','Statut':'statut','Agent':'agent'},pige:{'Où j\'en suis':'statut'},pvendeurs:{'Maturité':'maturite','Statut':'statut','Agent':'agent'},recherches:{'Financement':'financement','Statut':'statut','Agent':'agent'},
 estimations:{'Statut':'statut','Agent':'agent'},mandats:{'Type':'type','Statut':'_etat','Agent':'agent'},visites:{'Intérêt':'interet','Agent':'agent'},transactions:{'Étape':'etape','Agent':'agent'},
 taches:{'Priorité':'priorite','Statut':'_tstat','Agent':'agent'},documents:{'Catégorie':'categorie'},avis:{'Plateforme':'plateforme','Statut':'statut','Agent':'agent'},actions:{'Action':'type','Résultat':'resultat','Agent':'agent'},depenses:{'Catégorie':'categorie','Agent':'agent'},trajets:{'Agent':'agent'},rdv:{'Type':'type','Agent':'agent'}};
function fSelect(c,k,lab,cls){const v=(ui.f[c]||{})[k]||'';return`<select class="${cls} ${v?'act':''}" data-filter="${c}" data-k="${k}" aria-label="Filtrer : ${esc(lab)}"><option value="">${esc(lab)}${cls==='hf'?'':' : tous'}</option>${fOptions(c,k).map(o=>`<option ${v===o?'selected':''} value="${esc(o)}">${esc(o)}</option>`).join('')}</select>`}
function fOptions(c,k){
  if(k==='_etat')return['Actif','Expire bientôt','À signer','Expiré','Terminé','Résilié'];
  if(k==='_tstat')return['À faire','En cours','En retard','Terminé'];
  const fd=E[c].fields.find(f=>f.k===k);
  if(fd&&fd.o&&(fd.t==='select'||fd.t==='tags'))return fd.o.filter(Boolean);
  return[...new Set(S[c].map(r=>r[k]).filter(Boolean))].sort((a,b)=>String(a).localeCompare(b,'fr'))}
function fVal(c,r,k){return k==='_etat'?mandatEtat(r):k==='_tstat'?tacheStatut(r):k==='statut'&&c==='recherches'?(r.statut||'Actif'):r[k]}
function rowsOf(c){
  const F2=ui.f[c]||{},q=norm(ui.q[c]);
  return S[c].filter(mine).filter(r=>Object.entries(F2).every(([k,v])=>{if(!v)return true;const x=fVal(c,r,k);return Array.isArray(x)?x.includes(v):x===v}))
   .filter(r=>{if(!q)return true;const extra=c==='recherches'||c==='estimations'?cName(byId('contacts',r.contactId)):c==='visites'||c==='transactions'?lbl('contacts',r.acquereurId)+' '+lbl('biens',r.bienId):c==='biens'?(r.vendeurs||[]).map(id=>lbl('contacts',id)).join(' '):'';return norm(Object.values(r).filter(v=>typeof v!=='object').join(' ')+' '+extra).includes(q)})
   .sort(LIST[c].sort)}

/* ---------- affichage téléphone ---------- */
const isMob=()=>matchMedia('(max-width:700px)').matches;
const telHref=t=>String(t||'').replace(/[^\d+]/g,'');
const waHref=t=>{let d=telHref(t);if(d.startsWith('0'))d='33'+d.slice(1);return'https://wa.me/'+d.replace('+','')};
const qAct=c=>c&&c.tel?`<span class="qa" data-stop="1"><a href="tel:${esc(telHref(c.tel))}" aria-label="Appeler">${ico('phone')}</a><a href="sms:${esc(telHref(c.tel))}" aria-label="SMS">SMS</a><a href="${esc(waHref(c.tel))}" target="_blank" rel="noopener" aria-label="WhatsApp">WA</a></span>`:'';
const mPhoto=b=>b&&b.photos&&b.photos[0]?`<img class="mph" src="${photoUrl(b.photos[0])}" alt="" loading="lazy">`:'<span class="mph"></span>';
const MCARD={
 avis:r=>`<span class="mav">${esc(String(r.note||'?'))}★</span><div class="mg"><b>${esc(r.auteur||'Anonyme')}</b><div class="sub">${esc(r.plateforme||'')} · ${dfr(r.date)} · ${esc(r.agent||'')}</div><div class="mrow">${tag(r.statut||'À répondre')}</div></div>`,
 biens:r=>`${mPhoto(r)}<div class="mg"><b>${esc([r.type,r.pieces?(r.type==='Appartement'?'T'+r.pieces:r.pieces+' p.'):'' ,r.surface?r.surface+' m²':''].filter(Boolean).join(' · ')||'Bien')}</b><div class="sub">${esc(adrBien(r.id)||r.ville||'')}${nomsBien(r)?' · '+esc(nomsBien(r)):''}</div><div class="mrow">${n(r.prix)?`<span class="mp">${eur(r.prix)}</span>`:''}${tag(r.statut)}</div></div>`,
 contacts:r=>`<span class="mav">${esc(((r.prenom||'')[0]||'')+((r.nom||'')[0]||'')).toUpperCase()||'?'}</span><div class="mg"><b>${esc(cName(r))}</b><div class="sub">${esc([r.categorie,r.ville].filter(Boolean).join(' · '))}</div></div>${qAct(r)}`,
 recherches:r=>{const c=byId('contacts',r.contactId);return`<span class="mav">${esc(((c&&c.prenom||'')[0]||'')+((c&&c.nom||'')[0]||'')).toUpperCase()||'?'}</span><div class="mg"><b>${esc(c?cName(c):'Prospect')}</b><div class="sub">${esc([(r.types||[]).join(', '),(r.villes||[]).slice(0,3).join(', ')].filter(Boolean).join(' · '))}</div><div class="mrow">${n(r.budgetMax)?`<span class="mp">≤ ${eur(r.budgetMax)}</span>`:''}</div></div>${qAct(c)}`},
 visites:r=>{const b=byId('biens',r.bienId),c=byId('contacts',r.acquereurId);return`${mPhoto(b)}<div class="mg"><b>${dfr(r.date)}${r.heure?' · '+esc(r.heure):''}</b><div class="sub">${esc(b?[b.type,b.ville].filter(Boolean).join(' · '):'')}</div><div class="sub">${esc(c?cName(c):'')}</div></div>${qAct(c)}`},
 mandats:r=>{const b=byId('biens',r.bienId);return`${mPhoto(b)}<div class="mg"><b>Mandat ${esc(r.numero||'')}</b><span class="eyes">${eyesMandat(r)}</span><div class="sub">${esc(b?[b.type,b.ville].filter(Boolean).join(' · '):'')}</div><div class="mrow">${r.type?tag(r.type):''}${r.dateFin?`<span class="sub">fin ${dfr(r.dateFin)}</span>`:''}</div></div>`},
 pige:r=>`<img class="mph" src="${esc(r.photo||'')}" alt="" loading="lazy"><div class="mg"><b>${esc([r.type,r.surface?r.surface+' m²':'',r.ville].filter(Boolean).join(' · '))}</b><div class="sub">${eur(r.prix)}${r.premiere?' · en ligne depuis '+dureeDepuis(r.premiere):''}</div><div class="mrow">${pigeTags(r)} ${tag(r.statut||'À traiter')}</div></div>`,
 pvendeurs:r=>{const c=byId('contacts',r.contactId);return`<span class="mav">${esc(((c&&c.prenom||'')[0]||'')+((c&&c.nom||'')[0]||'')).toUpperCase()||'?'}</span><div class="mg"><b>${esc(c?cName(c):'Prospect vendeur')}</b><div class="sub">${esc([r.type,r.surface?r.surface+' m²':'',r.ville].filter(Boolean).join(' · '))}</div><div class="mrow">${tag(r.statut||'À contacter')}${r.maturite?' '+tag(r.maturite):''}${r.relance?` <span class="${r.relance<=today()&&!PV_FINIS.includes(r.statut)?'late':''}">relance ${dfr(r.relance)}</span>`:''}</div></div>`},
 estimations:r=>{const c=byId('contacts',r.contactId);return`<span class="mav">€</span><div class="mg"><b>${esc(c?cName(c):'Estimation')}</b><div class="sub">${esc([r.adresse,r.ville].filter(Boolean).join(', '))}</div><div class="mrow">${r.dateRdv?`<span class="sub">RDV ${dfr(r.dateRdv)}${r.heureRdv?' '+esc(r.heureRdv):''}</span>`:''}${r.statut?tag(r.statut):''}</div></div>${qAct(c)}`},
 taches:r=>`<span class="mav">${r.statut==='Terminé'?'✓':'•'}</span><div class="mg"><b>${esc(r.titre||'')}</b><div class="sub">${r.echeance?`<span class="${r.echeance<today()&&r.statut!=='Terminé'?'late':''}">${dfr(r.echeance)}</span>`:''}</div></div>`};
function mobileList(c,rows){const f=MCARD[c];const tot=S[c].filter(mine).length,pl=c==='recherches'?'prospects acquéreurs':E[c].title.toLowerCase();
  return`<div class="cntbar"><b>${nf.format(rows.length)}</b> ${rows.length>1?pl:E[c].one}${rows.length!==tot?` <span class="sub">sur ${nf.format(tot)}</span>`:''}</div><div class="mlist">${rows.map(r=>`<div class="mcard" data-open="${c}" data-id="${esc(r.id)}" tabindex="0">${f(r)}</div>`).join('')}</div>`}
function mobileChrome(p){const v=$('#view');const f=$('#fab');if(!f)return;const pri=v.querySelector('.ph .acts .pri[data-new], .ph .acts button.pri');
  const gq=$('#gq');if(gq){gq.dataset.ph=gq.dataset.ph||gq.placeholder;gq.placeholder=isMob()?'Rechercher…':gq.dataset.ph}
  if(pri&&isMob()){f.hidden=false;f.setAttribute('aria-label',pri.textContent.trim());f.onclick=()=>pri.click()}else f.hidden=true;
  document.querySelectorAll('#bnav a[data-p]').forEach(a=>a.setAttribute('aria-current',a.dataset.p===p||(a.dataset.p==='plus'&&!['tableau','biens','contacts','agenda','taches'].includes(p))?'page':'false'));
  const u=urgentCount(),bc=$('#bnav .cnt');if(bc){bc.textContent=u||'';bc.hidden=!u}}
matchMedia('(max-width:700px)').addEventListener('change',()=>{if(loaded)render()});
function tableHTML(c,rows){
  if(!rows.length)return`${Object.values(ui.f[c]||{}).some(Boolean)?`<div class="selbar"><span>Filtres actifs</span><button class="ghost sm" data-fclear="${c}">Effacer les filtres</button></div>`:''}<div class="empty">${S[c].filter(mine).length?'Aucun résultat pour ces filtres.':'Aucun élément pour le moment.'+(canWrite?` <br><br><button class="pri" data-new="${c}">${ico('plus')} Ajouter ${E[c].un}</button>`:'')}</div>`;
  if(isMob()&&MCARD[c])return mobileList(c,rows);
  const L0=LIST[c];const L=ui.agent&&ui.agent!=='Tout'?Object.assign({},L0,{cols:L0.cols.filter(k=>k[0]!=='Agent')}):L0;const sel=ui.sel[c]||(ui.sel[c]=new Set());
  for(const id of [...sel])if(!byId(c,id))sel.delete(id);
  const all=rows.length&&rows.every(r=>sel.has(r.id));
  const bar=canWrite&&sel.size?`<div class="selbar"><b>${sel.size} sélectionné${sel.size>1?'s':''}</b><button class="red sm" data-bulkdel="${c}">Supprimer la sélection</button><button class="ghost sm" data-selnone="${c}">Tout désélectionner</button></div>`:'';
  const cb=canWrite?(r=>`<td class="cbx"><input type="checkbox" data-sel="${esc(r.id)}" data-c="${c}" ${sel.has(r.id)?'checked':''} aria-label="Sélectionner"></td>`):(()=>'');
  const tot=S[c].filter(mine).length,pl=c==='recherches'?'prospects acquéreurs':E[c].title.toLowerCase(),one=E[c].one;
  const cnt=`<div class="cntbar"><b>${nf.format(rows.length)}</b> ${rows.length>1?pl:one}${rows.length!==tot?` <span class="sub">sur ${nf.format(tot)}</span>`:''}</div>`;
  return bar+cnt+`<div class="scroll"><table class="stack"><thead><tr>${canWrite?`<th class="cbx"><input type="checkbox" data-selall="${c}" ${all?'checked':''} aria-label="Tout sélectionner"></th>`:''}${L.cols.map(k=>{const fk=(FCOL[c]||{})[k[0]];return`<th class="${k[2]||''}" data-label="${esc(k[0])}">${fk&&L.filters.includes(fk)?fSelect(c,fk,k[0],'hf'):k[0]}</th>`}).join('')}</tr></thead><tbody>${rows.map(r=>`<tr data-open="${c}" data-id="${esc(r.id)}" tabindex="0" class="${sel.has(r.id)?'on':''}">${cb(r)}${L.cols.map(k=>`<td class="${k[2]||''}">${k[1](r)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`}
function listBlock(c,opt={}){
  const L=LIST[c],F2=ui.f[c]||{};
  const inHead=Object.values(FCOL[c]||{});
  const fl=L.filters.map(k=>{const fd=E[c].fields.find(f=>f.k===k);const lab=FLABEL[k]||(fd?fd.l:k);return fSelect(c,k,lab,inHead.includes(k)?'mf':'')}).join('');
  const nAct=Object.values(F2).filter(Boolean).length;
  return`<div class="filters ${ui.fopen===c?'fopen':''}"><input type="search" data-q="${c}" placeholder="Rechercher…" value="${esc(ui.q[c]||'')}" aria-label="Rechercher"><button class="ghost sm ftog" data-ftog="${c}">Filtres${nAct?' ('+nAct+')':''} ▾</button><span class="fsel">${fl}</span>
   <span style="flex:1"></span><button class="ghost sm" data-xls="${c}">${ico('xls')} Excel</button><button class="ghost sm" data-pdf="${c}">${ico('pdf')} PDF</button>
   ${opt.imp&&canWrite?`<button class="ghost sm" data-imp="${c}">${ico('up')} Importer</button>`:''}${c==='contacts'&&canWrite&&window.__gContacts?`<button class="ghost sm" data-gimp="1">${ico('up')} Google Contacts</button>`:''}</div>
   <div class="tw" id="t_${c}">${tableHTML(c,rowsOf(c))}</div>`}
function pageHead(title,sub,btns=''){return`<div class="ph"><div class="t"><h1>${title}</h1>${sub?`<p>${sub}</p>`:''}</div><div class="acts">${btns}</div></div>`}
const addBtn=(c,label)=>canWrite?`<button class="pri" data-new="${c}">${ico('plus')} ${label||'Ajouter '+E[c].un}</button>`:'';

/* ---------- formulaires ---------- */
function refOptions(c,cur){
  const rows=[...S[c]].sort(c==='contacts'?byNom:(a,b)=>LBL[c](a).localeCompare(LBL[c](b),'fr'));
  return`<option value="">—</option>`+rows.map(r=>`<option value="${esc(r.id)}" ${r.id===cur?'selected':''}>${esc(LBL[c](r))}</option>`).join('')+(cur&&!byId(c,cur)?`<option value="${esc(cur)}" selected>(supprimé)</option>`:'')}
function fieldHTML(c,f,r){
  const v=r[f.k]??'',id='f_'+f.k,lab=`<span class="${f.req?'req':''}">${esc(f.l)}</span>`,dis=canWrite?'':'disabled';
  const w=(f.w||f.t==='textarea'?'w':'')+(f.hh?' hh':'')+(f.vis?' vis':'')+(f.dep?' dep dep-'+f.dep:'')+(f.sw?' sw':'');
  if(f.t==='bool'){if(f.k==='gcal'&&String(r.id||'').startsWith('rv-'))return'<label class="w sub">Dans l\'agenda via le rendez-vous lié</label>';if(f.k==='gcal'&&(r.gcalId||!mcp))return r.gcalId&&/^https:\/\/www\.google\.com\/calendar\//.test(r.gcalUrl||'')?`<label class="w sub">Dans Google Agenda · <a href="${esc(r.gcalUrl)}" target="_blank" rel="noopener">ouvrir l'événement</a></label>`:'';
    return`<label class="ck ${w}"><input type="checkbox" name="${f.k}" ${v?'checked':''} ${dis}>${esc(f.l)}</label>`}
  if(f.t==='select')return`<label class="${w}">${lab}<select name="${f.k}" id="${id}" ${dis}>${f.o.map(o=>`<option value="${esc(o)}" ${o===v?'selected':''}>${esc(o||'—')}</option>`).join('')}${v&&!f.o.includes(v)?`<option selected>${esc(v)}</option>`:''}</select></label>`;
  if(f.t==='ref'&&f.o==='contacts'&&canWrite)return`<label class="${w}">${lab}<div class="cbo"><input type="text" class="cbq" id="${id}" placeholder="Tapez le début du nom…" autocomplete="off" value="${esc(v&&byId('contacts',v)?cName(byId('contacts',v)):'')}"><select name="${f.k}" hidden tabindex="-1">${refOptions(f.o,v)}</select><div class="cbl" hidden></div></div></label>`;
  if(f.t==='ref')return`<label class="${w}">${lab}<select name="${f.k}" id="${id}" ${dis}>${refOptions(f.o,v)}</select></label>`;
  if(f.t==='refs'){const arr=Array.isArray(v)?v:[];return`<label class="w">${lab}<div class="refs" data-refs="${f.k}" data-col="${f.o}"><input type="hidden" name="${f.k}" value="${esc(JSON.stringify(arr))}">${arr.map(x=>`<span class="rc">${esc(lbl(f.o,x))}<button type="button" data-unref="${esc(x)}" aria-label="Retirer">×</button></span>`).join('')}${canWrite?`<select data-addref="${f.k}" aria-label="Ajouter">${refOptions(f.o,'').replace('<option value="">—</option>','<option value="">+ Ajouter…</option>')}</select>`:''}</div></label>`}
  if(f.t==='tags'){const arr=Array.isArray(v)?v:(v?[v]:[]);return`<label class="w${f.dep?' dep dep-'+f.dep:''}">${lab}<div class="tags" data-tags="${f.k}"><input type="hidden" name="${f.k}" value="${esc(JSON.stringify(arr))}">${[...f.o,...arr.filter(x=>!f.o.includes(x))].map(o=>`<button type="button" data-tag="${esc(o)}" aria-pressed="${arr.includes(o)}" ${dis}>${esc(o)}</button>`).join('')}</div></label>`}
  if(f.t==='jauge'){const x=n(v),mx=Math.max(f.max,Math.ceil(x/f.step)*f.step);return`<label class="w jg">${lab}<div class="jgw"><input type="range" name="${f.k}" min="${f.min}" max="${mx}" step="${f.step}" value="${x||0}" data-jg="${f.u}" ${dis}><output>${jgTxt(x,f.u)}</output></div></label>`}
  if(f.t==='jauge2'){const a=n(r[f.k1]),b=n(r[f.k2]),mx=Math.max(f.max,Math.ceil(Math.max(a,b)/f.step)*f.step);return`<label class="w jg">${lab}<div class="jg2" data-jg2="${mx}"><div class="jgt"><i></i></div><input type="range" name="${f.k1}" min="${f.min}" max="${mx}" step="${f.step}" value="${a||0}" aria-label="Budget minimum" ${dis}><input type="range" name="${f.k2}" min="${f.min}" max="${mx}" step="${f.step}" value="${b||mx}" aria-label="Budget maximum" ${dis}></div><output>${jg2Txt(a,b||mx,mx)}</output></label>`}
  if(f.t==='multi'){const arr=String(v||'').split(/\s*[,;]\s*/).filter(Boolean);const sug=[...new Set([...SECTEURS_SUG,...S.recherches.flatMap(x=>String(x.villes||'').split(/\s*[,;]\s*/)).filter(Boolean)])];
    return`<label class="w">${lab}<div class="mls" data-mls="${f.k}"><input type="hidden" name="${f.k}" value="${esc(arr.join(', '))}">${arr.map(x=>`<span class="rc">${esc(x)}<button type="button" data-mlrm="${esc(x)}" aria-label="Retirer">×</button></span>`).join('')}${canWrite?`<input class="mlq" list="dl_${f.k}" placeholder="${arr.length?'Ajouter un autre secteur…':'Tapez une commune ou un quartier…'}" autocomplete="off"><datalist id="dl_${f.k}">${sug.filter(x=>!arr.includes(x)).map(x=>`<option value="${esc(x)}">`).join('')}</datalist>`:''}</div></label>`}
  if(f.t==='textarea')return`<label class="w">${lab}<textarea name="${f.k}" id="${id}" ${dis}>${esc(v)}</textarea></label>`;
  return`<label class="${w}">${lab}<input name="${f.k}" id="${id}" type="${f.t==='number'?'number':f.t}" ${f.t==='number'?'step="any" inputmode="decimal"':''} value="${esc(v)}" ${f.ro?'readonly':''} ${dis}></label>`}
function formHTML(c,r,isNew){
  const groups=[];let cur={l:null,fs:[]};
  for(const f of E[c].fields){if(f.t==='sep'){if(cur.fs.length||cur.l)groups.push(cur);cur={l:f.l,fs:[]}}else cur.fs.push(f)}
  groups.push(cur);
  return`<form id="dForm" onsubmit="return false">${groups.map((g,i)=>g.l?`<details class="sec" ${isNew||i<2?'open':''}><summary>${esc(g.l)}</summary><div class="in"><div class="form">${g.fs.map(f=>fieldHTML(c,f,r)).join('')}</div></div></details>`:`<div class="card" style="margin-bottom:12px"><div class="form">${g.fs.map(f=>fieldHTML(c,f,r)).join('')}</div></div>`).join('')}</form>`}
function readForm(c){
  const fm=$('#dForm'),o={};
  for(const f of E[c].fields){if(f.t==='sep'||f.ro)continue;
    if(f.t==='jauge2'){const a=fm.elements[f.k1],b=fm.elements[f.k2];if(a&&b){const lo=+a.value,hi=+b.value;o[f.k1]=lo>0?lo:'';o[f.k2]=hi>=+b.max?'':hi}continue}
    const e=fm.elements[f.k];if(!e)continue;
    if(f.t==='jauge'){o[f.k]=+e.value>0?+e.value:'';continue}
    if(f.t==='bool')o[f.k]=e.checked;else if(f.t==='number')o[f.k]=e.value===''?'':+e.value;else if(f.t==='refs'||f.t==='tags'){try{o[f.k]=JSON.parse(e.value)}catch(_){o[f.k]=[]}}else o[f.k]=e.value.trim()}
  return o}

/* ---------- fenêtres de confirmation ---------- */
function ask(html,ok='Confirmer',danger=false,cancel='Annuler'){
  return new Promise(res=>{const m=$('#modal');$('#mbox').innerHTML=html+`<div class="acts" style="justify-content:flex-end;margin-top:16px">${cancel?`<button class="ghost" data-m="0">${esc(cancel)}</button>`:''}<button class="${danger?'red':'pri'}" data-m="1">${esc(ok)}</button></div>`;
    m.classList.add('on');const done=v=>{m.classList.remove('on');m.onclick=null;res(v)};m.onclick=e=>{const b=e.target.closest('[data-m]');if(b)done(b.dataset.m==='1');else if(e.target===m)done(false)};setTimeout(()=>{const b=$('#mbox [data-m="1"]');b&&b.focus()},20)})}
/* =========================================================
   4. Fiche détaillée (panneau latéral)
   ========================================================= */
let D=null;

function rdvTitreDe(d){const ty=d.type==='Autre'?(d.typeAutre||'Rendez-vous'):(d.type||'Rendez-vous');const civ=id=>{const c=id&&byId('contacts',id);if(!c)return'';const cv=/^mme|madame/i.test(c.civilite||'')?'Mme':/^m\.?$|monsieur/i.test(c.civilite||'')?'M.':'';return(cv?cv+' ':'')+(c.nom||cName(c))};
  const who=[civ(d.vendeurId),civ(d.acquereurId)].filter(Boolean).join(' / ');const b=d.bienId&&byId('biens',d.bienId);const bi=b?[b.type==='Appartement'&&b.pieces?'T'+b.pieces:b.type,anVille?anVille(b):b.ville].filter(Boolean).join(' '):'';
  return[ty,who,bi+(b&&(b.g3mandat||b.ref)?' (N° '+(b.g3mandat||b.ref)+')':'')].filter(Boolean).join(' – ')}
function rdvForm(){const f=$('#dForm');if(!f)return null;const g=k=>f.elements[k]?f.elements[k].value:'';return{f,d:{type:g('type'),typeAutre:g('typeAutre'),vendeurId:g('vendeurId'),acquereurId:g('acquereurId'),bienId:g('bienId')}}}
function rdvMajTitre(){const x=rdvForm();if(!x||!x.f.elements.titre)return;const T=x.f.elements.titre;const auto=T.dataset.auto;if(T.value&&auto!==undefined&&T.value!==auto)return;if(T.value&&auto===undefined&&D&&D.id)return;const v=rdvTitreDe(x.d);T.value=v;T.dataset.auto=v}
function rdvBienDuVendeur(cid){if(!cid)return'';const L=S.biens.filter(b=>(b.vendeurs||[]).includes(cid));if(!L.length){const t=S.transactions.find(t=>t.vendeurId===cid||t.acquereurId===cid);return t?t.bienId:''}const act=L.find(b=>SUIVI_VENDEUR.includes(b.statut))||L[0];return act.id}
function rdvAutre(){const f=$('#dForm');if(!f||!f.elements.type||!f.elements.typeAutre)return;const on=f.elements.type.value==='Autre';const l=f.elements.typeAutre.closest('label');if(l)l.hidden=!on;if(on&&!f.elements.typeAutre.value)setTimeout(()=>f.elements.typeAutre.focus(),50)}
function openRec(c,id,preset){
  if(!id&&['rdv','visites','estimations'].includes(c))preset=Object.assign({gcal:true},preset||{});
  let r=id?byId(c,id):Object.assign({agent:defAgent()},preset||{});
  if(id&&!r)return toast('Élément introuvable');
  if(c==='visites'&&r.bienId&&lieuVisite(r)!==r.adresseBien)r=Object.assign({},r,{adresseBien:lieuVisite(r)});
  if(c==='rdv'&&r.bienId&&lieuVisite({adresseBien:r.lieu,bienId:r.bienId})!==r.lieu)r=Object.assign({},r,{lieu:lieuVisite({adresseBien:r.lieu,bienId:r.bienId})});
  if(c==='biens'&&r.prix&&!n(r.honoraires))r=Object.assign({},r,{honoraires:honoBien(r)});
  if(c==='transactions'){const pc=pct3g(r);r=Object.assign({},r,{part3gPct:pc,part3g:n(r.honoraires)?part3gOf(Object.assign({},r,{part3gPct:pc})):'',commission:n(r.honoraires)?netOf(Object.assign({},r,{part3gPct:pc})):(r.commission||'')})}
  if(!id){for(const f of E[c].fields)if(f.t==='select'&&r[f.k]==null&&f.k!=='agent')r[f.k]=f.o[0];
    if(c==='biens')r.ref=nextRef();if(c==='visites'||c==='actions'||c==='depenses'||c==='trajets')r.date=r.date||today();}
  D={c,id:id||null,r};
  const dr=$('#drawer');
  dr.innerHTML=`<div class="dh"><div class="t"><div class="sub" style="margin:0 0 4px">${esc(E[c].title)}</div><h2 id="dTitle">${esc(id?LBL[c](r):'Nouveau : '+E[c].one)}</h2><div class="sub" id="dSub">${id?subLine(c,r):''}</div></div><button class="ghost" data-close="1" aria-label="Fermer">${ico('x')}</button></div>
   <div class="db" id="dBody">${id?`<div id="dSyn">${synHTML(c,r)}</div>`:''}${formHTML(c,r,!id)}<div id="dExtra">${id?extraHTML(c,r):(c==='recherches'?rechMatchCard(r,[],true):'')}</div></div>
   <div class="df">${id?`<button class="ghost fa-t" type="button" data-fat="1">Actions ▾</button>`:''}<div class="fa-l">${id?footActions(c,r):''}${id&&canWrite?`<button class="ghost" data-del="1" style="color:var(--red)">Supprimer</button>`:''}</div><span class="sp"></span><button class="ghost" data-close="1">Fermer</button>${canWrite?`<button class="pri" data-save="1">Enregistrer</button>`:''}</div>`;
  dr.classList.add('on');$('#ov').classList.add('on');document.body.style.overflow='hidden';
  if(c==='rdv'){rdvAutre();rdvVis();rdvBiens();if(!id)rdvMajTitre()}
  if(c==='transactions')trDeps();
  setTimeout(()=>{const f=dr.querySelector('#dForm input:not([readonly]):not([type=checkbox]),#dForm select');if(f&&!id)f.focus()},60)}
function closeRec(){$('#drawer').classList.remove('on');$('#ov').classList.remove('on');document.body.style.overflow='';D=null}
function refreshRec(){if(!D||!D.id)return;const r=byId(D.c,D.id);if(!r)return closeRec();D.r=r;const s=$('#dSyn');if(s)s.innerHTML=synHTML(D.c,r);const x=$('#dExtra');if(x)x.innerHTML=extraHTML(D.c,r);const t=$('#dSub');if(t)t.innerHTML=subLine(D.c,r)}
function nextRef(){const y=new Date().getFullYear();const k=S.biens.map(b=>(String(b.ref||'').match(new RegExp('^LC-'+y+'-(\\d+)$'))||[])[1]).filter(Boolean).map(Number);return'LC-'+y+'-'+String((k.length?Math.max(...k):0)+1).padStart(3,'0')}
function subLine(c,r){
  if(c==='contacts')return[tag(r.categorie),esc(r.ville||''),r.agent?'<span class="ag">'+esc(r.agent)+'</span>':''].filter(Boolean).join(' · ');
  if(c==='biens')return[tag(r.statut),esc([r.type,r.ville].filter(Boolean).join(' · '))].join(' ');
  if(c==='mandats')return tag(mandatEtat(r));
  if(c==='transactions')return tag(r.etape);
  if(c==='estimations')return tag(r.statut);
  if(c==='taches')return tag(tacheStatut(r));
  return r.agent?'<span class="ag">'+esc(r.agent)+'</span>':''}
const fact=(l,v)=>v||v===0?`<div class="fact"><b title="${esc(String(v).replace(/<[^>]+>/g,''))}">${v}</b><span>${l}</span></div>`:'';
function synHTML(c,r){
  if(c==='contacts'){const gm=r.email?`<a href="https://mail.google.com/mail/u/0/#search/${encodeURIComponent(r.email)}" target="_blank" rel="noopener">${esc(r.email)}</a>`:'';
    return`<div class="facts" style="margin-bottom:14px">${fact('Téléphone',esc(r.tel))}${fact('E-mail',gm)}${fact('Origine',esc(r.origine))}${fact('Dernier contact',dfr(r.dernierContact))}${fact('Prochaine relance',r.relance?`<span class="${r.relance<=today()?'late':''}">${dfr(r.relance)}</span>`:'')}${fact('Créé le',dfr(r.creeLe))}</div>`}
  if(c==='biens'){const cover=r.photos&&r.photos[0]?`<img src="${photoUrl(r.photos[0])}" alt="Photo principale du bien">`:`<div style="aspect-ratio:4/3;border-radius:12px;background:var(--soft);display:grid;place-items:center;color:var(--muted);font-size:13px">Pas encore de photo</div>`;
    const np=nextPoint(r);
    return`<div class="syn">${cover}<div><div style="font:800 26px Montserrat,Arial,sans-serif;color:var(--acc)">${eur(r.prix)||'Prix à définir'}</div><div class="sub" style="margin-bottom:10px">${esc([r.adresse,r.cp,r.ville].filter(Boolean).join(', '))}</div>
     <div class="facts">${fact('Surface',r.surface?r.surface+' m²':'')}${fact('Terrain',r.terrain?nf.format(r.terrain)+' m²':'')}${fact('Pièces / ch.',r.pieces?(r.pieces+(r.chambres?' / '+r.chambres:'')):'')}${fact('DPE / GES',r.dpe||r.ges?(r.dpe||'–')+' / '+(r.ges||'–'):'')}${fact('Honoraires',eur(r.honoraires))}
     ${fact('En ligne depuis',r.dateEnLigne?dureeDepuis(r.dateEnLigne):'')}${fact('Point vendeur',np&&SUIVI_VENDEUR.includes(r.statut)?`<span class="${np<=today()?'late':''}">${np<=today()?'à faire':enJ(np)}</span>`:'')}${fact('Référence',esc(r.ref))}</div></div></div>`}
  if(c==='pige'){const m=pigeMsg(r);return`<div class="syn">${r.photo?`<img src="${esc(r.photo)}" alt="Photo de l'annonce">`:'<div></div>'}<div><div style="font:800 26px Montserrat,Arial,sans-serif;color:var(--acc)">${eur(r.prix)}</div><div class="sub" style="margin-bottom:10px">${esc([r.adresse,r.ville].filter(Boolean).join(', '))}</div>
     <div class="facts">${fact('Surface',r.surface?r.surface+' m²':'')}${fact('Terrain',r.terrain?nf.format(r.terrain)+' m²':'')}${fact('Pièces',r.pieces||'')}${fact('DPE / GES',r.dpe||r.ges?(r.dpe||'–')+' / '+(r.ges||'–'):'')}${fact('Prix de départ',n(r.prixInitial)>n(r.prix)?eur(r.prixInitial):'')}${fact('1re parution',r.premiere?dfr(r.premiere):'')}${fact(r.enLigne===false?'Retirée le':'En ligne depuis',r.enLigne===false?(r.dateRetrait?dfr(r.dateRetrait):'oui'):(r.premiere?dureeDepuis(r.premiere):''))}${fact('Site',esc(r.support||''))}${fact('Démarchage',esc(r.demarchage||'Non précisé'))}</div><div style="margin-top:8px">${pigeTags(r)}</div></div></div>
     ${pigeDetailHTML(r)}
     ${m?`<div class="card" style="margin:14px 0"><h3>Message prêt à envoyer <span class="sub" style="font:500 13px Montserrat">${esc(m.label)}</span></h3><textarea id="pgTxt" style="width:100%;min-height:210px">${esc(m.text)}</textarea><div class="sub" style="margin-top:6px">Copiez le message, ouvrez l'annonce et envoyez-le par la messagerie du site${r.support?' ('+esc(r.support)+')':''}, puis cliquez sur « Marquer envoyé ».</div></div>`:`<div class="banner i" style="margin:14px 0"><span class="g">${esc(pigeNoMsg(r))}</span></div>`}`}
  if(c==='recherches'){const ct=byId('contacts',r.contactId);return`<div class="facts" style="margin-bottom:14px">${fact('Contact',ct?`<a href="#" data-open="contacts" data-id="${esc(ct.id)}">${esc(cName(ct))}</a>`:'')}${fact('Téléphone',esc(ct&&ct.tel))}${fact('Budget',(r.budgetMin?eur(r.budgetMin)+' – ':'')+eur(r.budgetMax))}${fact('Financement',esc(finTxt(r)))}${fact('Délai',esc(r.delai))}${fact('Avancement',esc(r.avancement))}</div>`}
  if(c==='mandats'){const e=mandatEtat(r);return`<div class="facts" style="margin-bottom:14px">${fact('Statut',tag(e))}${fact('Fin du mandat',r.dateFin?dfr(r.dateFin)+' · '+enJ(r.dateFin):'')}${fact('Prix',eur(r.prix))}${fact('Honoraires',eur(r.honoraires))}</div>`}
  if(c==='transactions'){const i=ETAPES.indexOf(r.etape);const pct=i<0?0:Math.round((i+1)/ETAPES.length*100);
    const dl=[['Fin des conditions',r.finConditions],['Signature prévue',r.dateSignature]].filter(x=>x[1]&&r.etape!=='Vente réalisée').map(x=>fact(x[0],`<span class="${x[1]<=addDays(7)?'late':''}">${dfr(x[1])} · ${enJ(x[1])}</span>`)).join('');
    return`<div class="card" style="margin-bottom:14px"><div class="sub">Avancement : ${esc(r.etape||'')} (${i+1>0?i+1:'–'}/${ETAPES.length})</div><div class="meter"><i style="width:${pct}%"></i></div><div class="facts" style="margin-top:10px">${fact('Prix affiché',eur(r.prixAffiche))}${fact('Offre',eur(r.prixOffre))}${fact('Accepté',eur(r.prixAccepte))}${fact('Honoraires',eur(r.honoraires))}${dl}</div></div>`}
  if(c==='estimations')return`<div class="facts" style="margin-bottom:14px">${fact('Vendeur',esc(lbl('contacts',r.contactId)))}${fact('Rendez-vous',r.dateRdv?dfr(r.dateRdv)+(r.heureRdv?' '+esc(r.heureRdv):''):'')}${fact('Fourchette',r.prixMin||r.prixMax?eur(r.prixMin)+' – '+eur(r.prixMax):'')}${fact('Conseillé',eur(r.prixConseille))}</div>`;
  return''}
function footActions(c,r){
  const b=(k,l)=>canWrite?`<button class="ghost" data-act="${k}">${l}</button>`:'';
  if(c==='biens')return(r.id?docsMandat(S.mandats.find(m=>m.bienId===r.id)||{bienId:r.id}).map(d=>`<button class="ghost" data-view="${esc(d.id)}">${ico('eye')} Voir ${esc(docKind(d)==='Mandat'?'le mandat':'l\''+docKind(d).toLowerCase())}</button>`).join(''):'')+(r.id?`<button class="pri" data-act="promesse">${ico('documents')} Mail notaire : promesse de vente</button>`:'')+b('point','Point vendeur fait aujourd\'hui')+b('fichepdf','Fiche PDF')+(r.id?`<button class="ghost" data-plopen="${esc(r.id)}">${ico('plans')} Plan 2D</button>`:'')+(r.id?`<button class="ghost" data-fiche="b">${ico('mandats')} Fiche descriptive</button>`:'')+(canWrite&&r.id?`<button class="ghost" data-mpdf="1">${ico('up')} Déposer le mandat (PDF)</button>`:'');
  if(c==='mandats'&&r.id)return docsMandat(r).map(d=>`<button class="pri" data-view="${esc(d.id)}">${ico('eye')} Voir ${esc(docKind(d).toLowerCase()==='mandat'?'le mandat':'l\'' +docKind(d).toLowerCase())}</button>`).join('')+`<button class="ghost" data-act="bilan">${ico('pdf')} Bilan de fin de mandat (PDF)</button><button class="pri" data-fiche="m">${ico('mandats')} Fiche descriptive</button>`+(canWrite?`<button class="ghost" data-mpdf="1">${ico('up')} Lire le mandat (PDF)</button>`:'');
  if(c==='estimations')return(r.bienId?'':b('est2bien','Créer la fiche bien'))+b('est2mandat','Créer le mandat');
  if(c==='contacts')return`<button class="ghost" data-act="qr">${ico('phone')} Ajouter à mon téléphone</button>`+b('rgpd','Exporter ses données (RGPD)');
  if(c==='recherches')return'';
  if(c==='pige')return r.id?((pigeMsg(r)?`<button class="pri" data-act="pgcopy">Copier le message</button>`:'')+(r.url?`<a class="btn ghost" href="${esc(r.url)}" target="_blank" rel="noopener">Ouvrir l'annonce ↗</a>`:'')+(pigeMsg(r)?b('pgsent','Marquer envoyé'):'')):'';
  if(c==='pvendeurs')return r.id?`<button class="pri" data-pvfopen="${esc(r.id)}">${ico('documents')} ${r.fiche&&r.fiche.maj?'Fiche du bien':'Créer la fiche du bien'}</button>`+b('pv2est','Programmer l\'estimation'):'';
  if(c==='visites')return(r.id&&canWrite?`<button class="pri" data-act="dictee">🎤 Dicter le compte rendu</button>`:'')+`<button class="ghost" data-act="msgveille">${ico('phone')} Message de confirmation (J-1)</button><button class="ghost" data-act="bonvisite">${ico('pdf')} Bon de visite (PDF)</button>`;
  if(c==='taches'&&/^bilan2?-/.test(r.id||''))return`<button class="pri" data-act="bilan">${ico('pdf')} Bilan de fin de mandat (PDF)</button>`+(r.statut!=='Terminé'?b('tdone','Marquer terminée'):'');
  if(c==='taches'&&/^avis-[vt]-/.test(r.id||''))return`<button class="pri" data-act="avis">Préparer la demande d'avis</button>`+(r.statut!=='Terminé'?b('tdone','Marquer terminée'):'');
  if(c==='taches'&&/^(vprev-|rprev-)/.test(r.id||'')){const v=visiteDeTache(r.id);return(v?`<button class="pri" data-act="msgvend">${ico('phone')} Message au vendeur</button>`:'')+(r.statut!=='Terminé'?b('tdone','Marquer terminée'):'')}
  if(c==='taches'&&/^vveil-/.test(r.id||'')){const v=byId('visites',r.id.slice(6));return(v?`<button class="pri" data-act="msgveille">${ico('phone')} Ouvrir le message</button>`:'')+(r.statut!=='Terminé'?b('tdone','Marquer terminée'):'')}
  if(c==='rdv'&&r.id&&/visite/i.test(r.type||'')&&byId('visites','rv-'+r.id))return`<button class="pri" data-act="rvbon">${ico('pdf')} Bon de visite (PDF)</button>${!(r.pieceRecue||r.pieceNumero)?`<button class="ghost" data-act="rvpiece">${ico('phone')} Demander la pièce d'identité</button>`:''}<button class="ghost" data-act="rvveille">${ico('phone')} Message de confirmation (veille)</button><button class="ghost" data-act="rvopen">${ico('visites')} Compte rendu de visite</button>`;
  if(c==='transactions'&&r.id)return`<button class="ghost" data-act="mailnot">${ico('documents')} Mail au notaire</button>`;
  if(c==='taches'&&r.statut!=='Terminé')return b('tdone','Marquer terminée');
  return''}

/* ---------- sections liées ---------- */
function relList(title,col,rows,preset,fmt){
  const pr=preset?esc(JSON.stringify(preset)):'';
  return`<div class="card rel" style="margin-bottom:12px"><h3>${esc(title)} <span class="sub" style="font:500 13px Montserrat">${rows.length||''}</span>${canWrite&&preset?`<button class="more" data-new="${col}" data-preset="${pr}">+ Ajouter</button>`:''}</h3>
   ${rows.length?`<div class="list">${rows.map(x=>`<div class="it" data-open="${col}" data-id="${esc(x.id)}"><span class="dot"></span><div class="g">${fmt?fmt(x):esc(LBL[col](x))}</div></div>`).join('')}</div>`:'<div class="sub">Aucun élément.</div>'}</div>`}
function docsSection(preset){
  preset=Object.fromEntries(Object.entries(preset).filter(x=>x[1]));if(!Object.keys(preset).length)return'';
  const rows=S.documents.filter(d=>Object.entries(preset).every(([k,v])=>d[k]===v));
  const up=assets&&canWrite?`<div class="filters" style="margin:10px 0 0"><select id="upCat" aria-label="Catégorie">${DOC_CATS.map(x=>`<option>${esc(x)}</option>`).join('')}</select><button class="ghost sm" data-upload="docs" data-preset="${esc(JSON.stringify(preset))}">${ico('up')} Déposer un fichier</button></div>`:'';
  return`<div class="card rel" style="margin-bottom:12px"><h3>Documents <span class="sub" style="font:500 13px Montserrat">${rows.length||''}</span></h3>${rows.length?`<div class="list">${rows.map(d=>`<div class="it" data-open="documents" data-id="${esc(d.id)}"><span class="dot n"></span><div class="g"><span class="b">${esc(d.nom)}</span><div class="sub">${esc(d.categorie)} · ${dfr(d.creeLe)}</div></div>${eyeBtn(d)}</div>`).join('')}</div>`:'<div class="sub">Aucun document.</div>'}${up}${!assets?'<div class="sub" style="margin-top:8px">Le dépôt de fichiers demande un accès Éditeur ou Contributeur à l\'outil.</div>':''}</div>`}
const visFmt=v=>`${dfr(v.date)} · ${bTag(v.bienId)} · ${esc(lbl('contacts',v.acquereurId))} ${tag(v.interet)}`;
const rdvFmt=x=>`${dfr(x.date)}${x.heure?' '+esc(x.heure):''} · <span class="b">${esc(x.titre)}</span> <span class="sub">${esc(x.type||'')}</span>`;
const tFmt=x=>`<span class="b">${esc(x.titre)}</span> ${tag(tacheStatut(x))} <span class="sub">${dfr(x.echeance)}</span>`;
function extraHTML(c,r){
  const id=r.id;let h='';
  if(c==='contacts'&&isPart(r))h+=partExtra(r);
  if(c==='contacts'){
    const hist=[...(r.historique||[])].sort((a,b)=>String(b.d).localeCompare(a.d));
    h+=`<div class="card" style="margin-bottom:12px"><h3>Historique des échanges</h3>${canWrite?`<div class="form" style="margin-bottom:10px"><label>Type<select id="hType">${ECHANGES.map(x=>`<option>${x}</option>`).join('')}</select></label><label>Date<input type="date" id="hDate" value="${today()}"></label><label class="w">Ce qui s'est dit<textarea id="hTxt" style="min-height:64px"></textarea></label><label class="w" style="flex-direction:row;gap:8px"><button class="ghost sm" data-hist="1">Ajouter à l'historique</button></label></div>`:''}
     <div class="list hist">${hist.length?hist.map(x=>`<div class="it"><span class="dot n"></span><div class="g"><span class="b">${esc(x.type)}</span> · <span class="sub">${dfr(x.d)}${x.par?' · '+esc(x.par):''}</span><div style="white-space:pre-wrap">${esc(x.txt)}</div></div></div>`).join(''):'<div class="sub">Aucun échange enregistré.</div>'}</div></div>`;
    h+=relList('Biens (vendeur)','biens',S.biens.filter(b=>(b.vendeurs||[]).includes(id)),{vendeurs:[id]});
    h+=relList('Recherches acquéreur','recherches',S.recherches.filter(x=>x.contactId===id),{contactId:id});
    h+=relList('Projets de vente','pvendeurs',S.pvendeurs.filter(x=>x.contactId===id),{contactId:id,adresse:r.adresse||'',cp:r.cp||'',ville:r.ville||'',agent:r.agent||''});
    h+=relList('Estimations','estimations',S.estimations.filter(x=>x.contactId===id),{contactId:id,adresse:r.adresse||'',ville:r.ville||''});
    h+=relList('Mandats','mandats',S.mandats.filter(x=>x.vendeurId===id||(x.mandants||[]).includes(id)),{vendeurId:id});
    h+=relList('Visites','visites',S.visites.filter(x=>x.acquereurId===id),{acquereurId:id},visFmt);
    h+=relList('Offres et ventes','transactions',S.transactions.filter(x=>x.acquereurId===id||x.vendeurId===id),{acquereurId:id});
    h+=relList('Rendez-vous','rdv',S.rdv.filter(x=>x.contactId===id).sort((a,b)=>String(b.date).localeCompare(a.date)),{contactId:id,titre:'RDV '+cName(r)},rdvFmt);
    h+=relList('Tâches','taches',S.taches.filter(x=>x.contactId===id),{contactId:id},tFmt);
    h+=relList('Actions de prospection','actions',S.actions.filter(x=>x.contactId===id),{contactId:id});
    h+=docsSection({contactId:id});}
  if(c==='biens')h+=(r.id?cadCard(r):'')+travauxCard(r)+fichesCard(r)+(r.id?dvfCard(r,'bien'):'');
  if(c==='biens'){
    const ph=r.photos||[];
    h+=`<div class="card" style="margin-bottom:12px"><h3>Photographies <span class="sub" style="font:500 13px Montserrat">${ph.length||''}</span>${assets&&canWrite?`<button class="more" data-upload="photos">+ Ajouter des photos</button>`:''}</h3>${ph.length?`<div class="photos">${ph.map((p,i)=>`<figure><a href="${photoUrl(p)}" target="_blank" rel="noopener" data-stop="1"><img src="${photoUrl(p)}" alt="Photo ${i+1}" loading="lazy"></a>${canWrite?`<div>${i?`<button class="ghost" data-cover="${i}">En couverture</button>`:'<span class="tag ok">Couverture</span>'}<button class="ghost" data-unphoto="${i}" aria-label="Retirer la photo">×</button></div>`:''}</figure>`).join('')}</div>`:`<div class="sub">${assets?'Ajoutez les photos du bien (JPEG, PNG, WebP).':'L\'ajout de photos demande un accès Éditeur ou Contributeur.'}</div>`}</div>`;
    const ms=matchesForBien(r,50);
    h+=`<div class="card" style="margin-bottom:12px"><h3>Acquéreurs correspondants <span class="sub" style="font:500 13px Montserrat">${ms.length||''}</span></h3>${!A_VENDRE.includes(r.statut)?'<div class="sub">Le rapprochement s\'active quand le bien est « En commercialisation » ou « Mandat à signer ».</div>':ms.length?`<div class="list">${ms.map(x=>{const ct=byId('contacts',x.a.contactId);return`<div class="it" data-open="recherches" data-id="${esc(x.a.id)}"><span class="dot ${x.m.score>=80?'r':''}"></span><div class="g"><span class="b">${esc(ct?cName(ct):'Acquéreur')}</span> <span class="sub">${esc(ct?ct.tel||'':'')} · budget ${eur(x.a.budgetMax)}</span><div>${matchHTML(x.m)}</div></div></div>`}).join('')}</div>`:'<div class="sub">Aucun acquéreur actif ne correspond pour l\'instant.</div>'}</div>`;
    const vend=(r.vendeurs||[])[0]||'';
    h+=relList('Mandats','mandats',S.mandats.filter(x=>x.bienId===id),{bienId:id,vendeurId:vend,prix:r.prix||'',honoraires:r.honoraires||''});
    h+=relList('Estimations','estimations',S.estimations.filter(x=>x.bienId===id),{bienId:id,contactId:vend,adresse:r.adresse||'',ville:r.ville||''});
    h+=relList('Visites','visites',S.visites.filter(x=>x.bienId===id).sort((a,b)=>String(b.date).localeCompare(a.date)),{bienId:id},visFmt);
    h+=relList('Offres et ventes','transactions',S.transactions.filter(x=>x.bienId===id),{bienId:id,vendeurId:vend,prixAffiche:r.prix||'',honoraires:'',etape:'Offre reçue',dateOffre:today()});
    h+=relList('Rendez-vous','rdv',S.rdv.filter(x=>x.bienId===id),{bienId:id,titre:'RDV '+(r.adresse||'')},rdvFmt);
    h+=relList('Tâches','taches',S.taches.filter(x=>x.bienId===id),{bienId:id},tFmt);
    h+=docsSection({bienId:id});}
  if(c==='recherches'){
    h+=rechMatchCard(r,matchesForRech(r,50),false);
    {const vm=pvForRech(r);if(vm.length)h+=`<div class="card" style="margin-bottom:12px"><h3>Prospects vendeurs qui pourraient lui correspondre <span class="sub" style="font:500 13px Montserrat">${vm.length}</span></h3><div class="list">${vm.map(x=>`<div class="it" data-open="pvendeurs" data-id="${esc(x.pv.id)}"><span class="dot ${x.m.score>=80?'r':''}"></span><div class="g"><span class="b">${esc([x.pv.type,x.pv.surface?x.pv.surface+' m²':'',x.pv.ville].filter(Boolean).join(' · ')||'Projet de vente')}</span> <span class="sub">${esc(lbl('contacts',x.pv.contactId))} · prospect de ${esc(x.pv.agent||'')}${x.pv.prixSouhaite?' · '+eur(x.pv.prixSouhaite):''}</span><div>${matchHTML(x.m)}</div></div></div>`).join('')}</div></div>`}
    {const pm=pigeForRech(r);if(pm.length)h+=`<div class="card" style="margin-bottom:12px"><h3>Annonces de particuliers qui pourraient lui correspondre <span class="sub" style="font:500 13px Montserrat">${pm.length}</span></h3><div class="list">${pm.slice(0,30).map(x=>`<div class="it" data-open="pige" data-id="${esc(x.p.id)}">${x.p.photo?`<img class="thumb" src="${esc(x.p.photo)}" alt="">`:'<span class="thumb"></span>'}<div class="g"><span class="b">${esc([x.p.type,x.p.surface?x.p.surface+' m²':'',x.p.ville].filter(Boolean).join(' · '))}</span> <span class="sub">${eur(x.p.prix)} · ${esc(x.p.support||'')}</span> ${tag(x.p.statut||'À traiter')}<div>${matchHTML(x.m)}</div></div></div>`).join('')}</div></div>`}
    if(r.contactId)h+=relList('Visites de cet acquéreur','visites',S.visites.filter(x=>x.acquereurId===r.contactId),{acquereurId:r.contactId},visFmt);}
  if(c==='pvendeurs'&&r.id)h+=`<div class="card" style="margin-bottom:12px;display:flex;align-items:center;gap:12px;flex-wrap:wrap"><div style="flex:1;min-width:220px"><h3 style="margin:0 0 2px">Fiche du bien</h3><div class="sub">${r.fiche&&r.fiche.maj?'Mise à jour le '+dfr(r.fiche.maj)+' · ':''}Fiche de présentation sur votre trame (description, atouts, photos, plans, DPE), en PDF.</div></div><button class="pri" data-pvfopen="${esc(r.id)}">${ico('documents')} ${r.fiche&&r.fiche.maj?'Ouvrir la fiche':'Créer la fiche du bien'}</button></div>`;
  if(c==='pvendeurs'&&r.id){const ms=acqForPv(r);h+=`<div class="card" style="margin-bottom:12px"><h3>Acquéreurs pour ce projet de vente <span class="sub" style="font:500 13px Montserrat">${ms.length||''}</span></h3>${ms.length?`<div class="list">${ms.map(x=>`<div class="it" data-open="recherches" data-id="${esc(x.a.id)}"><span class="dot ${x.m.score>=80?'r':''}"></span><div class="g"><span class="b">${esc(lbl('contacts',x.a.contactId)||'Acquéreur')}</span> <span class="sub">acquéreur de ${esc(x.a.agent||'')} · budget ${eur(x.a.budgetMax)||'?'}</span><div>${matchHTML(x.m)}</div></div></div>`).join('')}</div>`:'<div class="sub">Aucun acquéreur actif (de Manon ou de Nathalie) ne correspond pour l\'instant. Renseignez le type, la ville, la surface et le prix souhaité pour le rapprochement.</div>'}</div>`}
  if(c==='pige'){const J=[...(r.journal||[])].sort((a,b)=>String(b.d).localeCompare(a.d));
    h+=`<div class="card" style="margin-bottom:12px"><h3>Où j'en suis sur ce dossier</h3>${canWrite?`<div class="form" style="margin-bottom:10px"><label>Date<input type="date" id="pgjD" value="${today()}"></label><label>Nouvelle étape<select id="pgjS"><option value="">(inchangée : ${esc(r.statut||'À traiter')})</option>${PG_STATUTS.map(x=>`<option>${esc(x)}</option>`).join('')}</select></label><label class="w">Ce qui s'est passé<textarea id="pgjT" style="min-height:60px" placeholder="Ex. : message envoyé sur Leboncoin, le vendeur rappelle lundi…"></textarea></label><label class="w" style="flex-direction:row"><button class="ghost sm" data-act="pgjour">Ajouter au suivi</button></label></div>`:''}<div class="list hist">${J.length?J.map(x=>`<div class="it"><span class="dot n"></span><div class="g"><span class="sub">${dfr(x.d)}${x.par?' · '+esc(x.par):''}</span>${x.statut?' '+tag(x.statut):''}<div style="white-space:pre-wrap">${esc(x.txt||'')}</div></div></div>`).join(''):'<div class="sub">Rien de noté pour l\'instant.</div>'}</div></div>`;
    const ms=pigeAcq(r);h+=`<div class="card" style="margin-bottom:12px"><h3>Acquéreurs pour qui ce bien pourrait convenir <span class="sub" style="font:500 13px Montserrat">${ms.length||''}</span></h3>${ms.length?`<div class="list">${ms.map(x=>`<div class="it" data-open="recherches" data-id="${esc(x.a.id)}"><span class="dot ${x.m.score>=80?'r':''}"></span><div class="g"><span class="b">${esc(lbl('contacts',x.a.contactId)||'Acquéreur')}</span> <span class="sub">${esc(x.a.agent||'')}</span><div>${matchHTML(x.m)}</div></div></div>`).join('')}</div>`:'<div class="sub">Aucun acquéreur actif ne correspond pour l\'instant.</div>'}</div>`}
  if(c==='visites'){h+=relList('Rappels de cette visite','taches',S.taches.filter(x=>['vprev-','vveil-','vpiece-','vret-','vrel-','avis-v-'].some(p=>x.id===p+id)),null,tFmt);if(r.acquereurId)h+=docsSection({contactId:r.acquereurId});}
  if(c==='estimations'&&r.bienId)h+=travauxCard(byId('biens',r.bienId)||{});
  if(c==='estimations'&&r.id){const b=byId('biens',r.bienId)||{};h+=dvfCard({ville:r.ville||b.ville,adresse:r.adresse||b.adresse,type:r.type||b.type,surface:r.surface||b.surface},'est')}
  if(c==='estimations'||c==='mandats')h+=docsSection(c==='estimations'?{contactId:r.contactId||'',bienId:r.bienId||''}:{bienId:r.bienId||''});
  if(c==='transactions'){h+=pieceCard(r);h+=relList('Visites du bien par cet acquéreur','visites',S.visites.filter(x=>x.bienId===r.bienId&&(!r.acquereurId||x.acquereurId===r.acquereurId)),{bienId:r.bienId,acquereurId:r.acquereurId},visFmt);h+=docsSection({transactionId:id});}
  if(c==='avis'&&id)h=avisCard(r)+h;
  if(c==='documents'&&photoUrl(r.assetId)){const im=/^image\//.test(r.mime||'');h+=`<div class="card"><h3>Fichier</h3>${im?`<img src="${photoUrl(r.assetId)}" alt="" style="max-width:100%;border-radius:10px">`:''}<p><a class="btn" href="${photoUrl(r.assetId)}" target="_blank" rel="noopener">Ouvrir ${esc(r.fichier||'le fichier')}</a></p></div>`}
  if(r.maj)h+=`<p class="sub">Créé le ${dfr(r.creeLe)}${r.creePar?' par '+esc(r.creePar):''} · modifié le ${dfr(String(r.maj).slice(0,10))}${r.majPar?' par '+esc(r.majPar):''}</p>`;
  return h}

/* ---------- enregistrement ---------- */
async function checkDup(c,d,id){
  if(c==='contacts'){const dup=S.contacts.find(x=>x.id!==id&&dupReason(d,x).length);
    if(dup){const go=await ask(`<h2>Contact déjà existant ?</h2><p><b>${esc(cName(dup))}</b> (${esc(dup.tel||dup.email||'')}) ressemble à ce contact : ${esc(dupReason(d,dup).join(', '))}.</p><p class="sub">Vous pourrez fusionner les deux fiches depuis Contacts si besoin.</p>`,'Enregistrer quand même',false,'Annuler');return go}}
  if(c==='biens'&&d.adresse){const a=norm(d.adresse)+'|'+norm(d.ville);const dup=S.biens.find(x=>x.id!==id&&norm(x.adresse)+'|'+norm(x.ville)===a);
    if(dup){return ask(`<h2>Bien déjà enregistré ?</h2><p>Le bien <b>${esc(LBL.biens(dup))}</b> a la même adresse.</p>`,'Enregistrer quand même',false,'Annuler')}}
  return true}
const GCAL={Manon:'7e82ab7cf1f07ccdb4b989c3b109935ba8dcde469d0f53d86046d0f4d05c8117@group.calendar.google.com',Nathalie:'11f98fccefc23fba3e430828ff670b9432f9716913e64da01fe2b898f1d671a8@group.calendar.google.com'};
async function createEvent(o){
  const allDay=!o.heure;let end;if(o.heureFin&&o.heure&&o.heureFin>o.heure&&o.duree!=='Journée'){end=o.date+'T'+o.heureFin+':00'}const dur=o.duree==='30 min'?30:o.duree==='1 h 30'?90:o.duree==='2 h'?120:60;
  if(end){}else if(allDay||o.duree==='Journée')end=addTo(o.date,1)+'T00:00:00';else{const[h,m]=o.heure.split(':').map(Number);const t=h*60+(m||0)+dur;end=t>=1440?o.date+'T23:59:00':o.date+'T'+pad(Math.floor(t/60))+':'+pad(t%60)+':00'}
  const args={summary:o.summary,startTime:o.date+'T'+(allDay||o.duree==='Journée'?'00:00':o.heure)+':00',endTime:end,allDay:allDay||o.duree==='Journée',description:o.description||'',location:o.location||''};const cal=GCAL[o.agent];let r;
  try{r=await mcp.callTool('Google Calendar','create_event',cal?Object.assign({calendarId:cal},args):args,{cache:false})}
  catch(e){if(!cal||['needs_reauth','server_not_connected','not_in_manifest','approval_required','blocked_by_policy'].includes(e&&e.code))throw e;r=await mcp.callTool('Google Calendar','create_event',args,{cache:false});o._fallback=true}
  const p=r&&r.payload;return p&&(p.id?p:(p.event||null))}
async function saveRec(btn){
  if(!D)return;const{c,id}=D;const d=readForm(c);
  const miss=E[c].fields.filter(f=>f.req&&(d[f.k]===''||d[f.k]==null));
  if(miss.length)return toast('À remplir : '+miss.map(f=>f.l).join(', '));
  if(!(await checkDup(c,d,id)))return;
  if(c==='rdv'){if(!d.titre)d.titre=rdvTitreDe(d);if(!d.contactId)d.contactId=d.vendeurId||d.acquereurId||''}
  if(c==='trajets'&&id&&/^auto-/.test(id)){const o0=byId(c,id);if(o0&&(n(o0.km)!==n(d.km)||o0.motif!==d.motif))d.corrige=true}
  if(c==='biens'){const o0=id?byId(c,id):null;const auto=!n(d.honoraires)||(o0&&o0.honoAuto&&n(d.honoraires)===n(o0.honoraires)&&(n(d.prix)!==n(o0.prix)||n(d.honoPct)!==n(o0.honoPct)));
    if(auto&&n(d.prix)){d.honoraires=honoCalc(d.prix,d.honoPct,(o0&&n(d.prix)===n(o0.prix))?o0.prixNet:0);d.honoAuto=true}else if(o0&&n(d.honoraires)!==n(o0.honoraires))d.honoAuto=false}
  if(c==='transactions'&&!n(d.honoraires)&&d.bienId){const b0=byId('biens',d.bienId);const h=honoBien(b0,n(d.prixAccepte)||n(d.prixOffre)||n(d.prixAffiche));if(h)d.honoraires=h}
  if(c==='transactions'){const old0=id?byId(c,id):null;const keep=old0&&old0.agent===d.agent&&old0.part3gPct!=null&&old0.part3gPct!=='';d.part3gPct=keep?n(old0.part3gPct):n(rg(d.agent||defAgent()).part3g);d.part3g=part3gOf(d);d.commission=netOf(d)}
  const old=id?byId(c,id):null;
  if(!id&&c==='biens')d.ref=nextRef();
  if(c==='pige'&&old&&d.statut&&d.statut!==old.statut)d.journal=[...(old.journal||[]),{d:today(),statut:d.statut,txt:'',par:meAgent()||''}];
  if(c==='recherches'){const r9=Object.assign({},old||{},d);const cur=allMatchIds(r9);d.matchVus=[...new Set([...((old&&old.matchVus)||[]),...cur])]}
  if(btn)btn.disabled=true;
  let warn='';
  const evDate=c==='estimations'?d.dateRdv:d.date;
  if(['rdv','visites','estimations'].includes(c)&&d.gcal&&!(old&&old.gcalId)&&evDate&&mcp){
    try{const summary=c==='rdv'?d.titre+(d.type?' ('+d.type+')':''):c==='visites'?(d.type||'Visite')+' – '+lbl('biens',d.bienId)+' – '+lbl('contacts',d.acquereurId):'Estimation – '+lbl('contacts',d.contactId)+' – '+(d.adresse||'');
      const ev=await createEvent({agent:d.agent||defAgent(),summary,date:evDate,heure:c==='estimations'?d.heureRdv:d.heure,heureFin:c==='rdv'?d.heureFin:'',duree:d.duree,description:d.notes||d.commentaires||'',location:c==='rdv'?d.lieu:c==='estimations'?[d.adresse,d.ville].filter(Boolean).join(', '):(d.adresseBien||adrBien(d.bienId)||lbl('biens',d.bienId))});
      if(ev&&ev.id){d.gcalId=ev.id;d.gcalUrl=ev.htmlLink||'';d.gcalCal=GCAL[d.agent||defAgent()]||'primary';d.gSyncAt=new Date().toISOString();d.gcalNon=false}}catch(e){warn=e&&e.code==='server_not_connected'?' (Google Agenda non connecté)':' (pas ajouté à Google Agenda)'}}
  else if(['rdv','visites','estimations'].includes(c)&&old&&old.gcalId&&mcp){const nw=Object.assign({},old,d);if(gSig(c,nw)!==gSig(c,old)){if(await gUpdate(c,nw))d.gSyncAt=new Date().toISOString();else warn=' (Google Agenda pas mis à jour)'}}
  if(['rdv','visites','estimations'].includes(c)&&!d.gcal&&!(old&&old.gcalId))d.gcalNon=true;
  try{const nid=await put(c,id,d);await afterSave(c,nid,Object.assign({},old||{},d),old);
    toast((d.gcalId&&!(old&&old.gcalId)?'Enregistré et ajouté à Google Agenda':d.gSyncAt&&old&&old.gcalId?'Enregistré et mis à jour dans Google Agenda':(id?'Modifications enregistrées':'Ajouté'))+warn);
    if(!id&&!['depenses','trajets','actions','rdv','taches'].includes(c)){closeRec();openWhenReady(c,nid)}else closeRec()}
  catch(_){if(btn)btn.disabled=false}}

function openWhenReady(c,id,tries=0){if(byId(c,id))return openRec(c,id);if(tries<30)setTimeout(()=>openWhenReady(c,id,tries+1),100)}
/* =========================================================
   5. Pages
   ========================================================= */
/* ---------- événements (agenda) ---------- */
const gcache={};
function gcalsOn(){let o={};try{o=JSON.parse(localStorage.getItem('crm_gcals')||'{}')}catch(_){}const me=meAgent();const d={perso:true};for(const ag of Object.keys(GCAL))d[ag]=!me||ag===me;return Object.assign(d,o)}
function setGcal(k,v){const o=gcalsOn();o[k]=v;try{localStorage.setItem('crm_gcals',JSON.stringify(o))}catch(_){}}
function eventsBetween(a,b){
  const ev=[];const inR=d=>d&&d>=a&&d<=b;
  S.rdv.filter(mine).forEach(x=>{if(inR(x.date))ev.push({date:x.date,heure:x.heure||'',fin:x.heureFin||'',title:x.titre||x.type,sub:[x.type,lbl('contacts',x.contactId)].filter(Boolean).join(' · '),col:'rdv',id:x.id,agent:x.agent,gid:x.gcalId})});
  S.visites.filter(mine).forEach(x=>{if(inR(x.date)&&!String(x.id).startsWith('rv-'))ev.push({date:x.date,heure:x.heure||'',title:(x.type||'Visite')+' · '+(lbl('biens',x.bienId)||''),sub:lbl('contacts',x.acquereurId),col:'visites',id:x.id,agent:x.agent,kind:'v',gid:x.gcalId})});
  S.estimations.filter(mine).forEach(x=>{if(inR(x.dateRdv))ev.push({date:x.dateRdv,heure:x.heureRdv||'',title:'Estimation · '+(x.adresse||lbl('contacts',x.contactId)),sub:lbl('contacts',x.contactId),col:'estimations',id:x.id,agent:x.agent,gid:x.gcalId})});
  S.transactions.filter(mine).forEach(x=>{if(inR(x.dateCompromis)&&['Compromis en préparation','Offre acceptée'].includes(x.etape))ev.push({date:x.dateCompromis,heure:'',title:'Compromis · '+lbl('biens',x.bienId),col:'transactions',id:x.id,agent:x.agent});if(inR(x.dateSignature)&&x.etape!=='Vente réalisée'&&x.etape!=='Annulée')ev.push({date:x.dateSignature,heure:'',title:'Acte · '+lbl('biens',x.bienId),col:'transactions',id:x.id,agent:x.agent})});
  const g=gcache[a+'|'+b];const mineG=new Set([...S.rdv,...S.visites,...S.estimations].map(x=>x.gcalId).filter(Boolean));
  const GC=gcalsOn();
  if(g&&g.events)g.events.forEach(e=>{if(!e||e.status==='cancelled'||mineG.has(e.id)||GC[e._cal||'perso']===false)return;const st=e.start||{};const d=(st.dateTime||st.date||'').slice(0,10);if(!inR(d))return;ev.push({date:d,heure:st.dateTime?st.dateTime.slice(11,16):'',fin:e.end&&e.end.dateTime&&e.end.dateTime.slice(0,10)===d?e.end.dateTime.slice(11,16):(e.end&&e.end.dateTime?'23:59':''),title:e.summary||'(sans titre)',sub:'Google Agenda'+(e._cal&&e._cal!=='perso'?' · Immobilier '+e._cal:''),kind:'g'+(e._cal&&e._cal!=='perso'&&e._cal!==meAgent()?' oth':''),url:typeof e.htmlLink==='string'&&e.htmlLink.startsWith('https://www.google.com/calendar/')?e.htmlLink:''})});
  return ev.sort((x,y)=>(x.date+(x.heure||'00:00')).localeCompare(y.date+(y.heure||'00:00')))}
async function fetchG(a,b){
  const k=a+'|'+b;if(!mcp||gcache[k]&&(gcache[k].busy||Date.now()-gcache[k].at<300000))return;
  gcache[k]=Object.assign(gcache[k]||{events:[]},{busy:true});
  try{const q={startTime:a+'T00:00:00',endTime:b+'T23:59:00',orderBy:'startTime',pageSize:250},C={cache:{staleTime:120000,gcTime:600000}};
    const r=await mcp.callTool('Google Calendar','list_events',q,C);let evs=((r.payload&&r.payload.events)||[]).map(e=>Object.assign({},e,{_cal:'perso'}));const calErr={};
    for(const[ag,cal]of Object.entries(GCAL)){try{const r2=await mcp.callTool('Google Calendar','list_events',Object.assign({calendarId:cal},q),C);evs=evs.concat(((r2.payload&&r2.payload.events)||[]).map(e=>Object.assign({},e,{_cal:ag})))}catch(e2){calErr[ag]=(e2&&e2.code)||'erreur'}}
    const seen=new Set();evs=evs.filter(e=>e&&(!e.id||!seen.has(e.id))&&(seen.add(e.id),true));
    gcache[k]={events:evs,at:Date.now(),err:'',calErr}}
  catch(e){gcache[k]={events:gcache[k].events||[],at:Date.now(),err:(e&&e.code)||'upstream_error'}}
  if(['agenda','tableau'].includes(page())&&!$('#modal').classList.contains('on'))render()}
const gErr={needs_reauth:'Reconnectez Google Agenda dans claude.ai (Paramètres → Connecteurs).',server_not_connected:'Google Agenda n\'est pas connecté pour ce compte.',not_in_manifest:'Accès à Google Agenda non autorisé pour cette page.',approval_required:'Autorisez l\'accès à Google Agenda.',blocked_by_policy:'Google Agenda est bloqué pour ce compte.'};
function evHTML(e,cls=''){const attr=e.kind==='g'?(e.url?`data-href="${esc(e.url)}"`:''):`data-open="${e.col}" data-id="${esc(e.id)}"`;return`<div class="ev ${e.kind||''} ${cls}" ${attr} title="${esc(e.title+(e.sub?' – '+e.sub:''))}">${e.heure?esc(e.heure)+' ':''}${esc(e.title)}</div>`}

/* ---------- tableau de bord ---------- */
function vTableau(){
  const t=today(),y=t.slice(0,4),B=S.biens.filter(mine),T=S.transactions.filter(mine);
  const vendY=T.filter(x=>x.etape==='Vente réalisée'&&String(x.dateActe||x.dateSignature).startsWith(y));
  const AF=affaires().filter(a=>agOk(a.agent));const caR=AF.filter(a=>a.etat==='Vendu'&&String(a.date).startsWith(y)).reduce((s,a)=>s+a.net,0);
  const caP=AF.filter(a=>a.etat!=='Vendu').reduce((s,a)=>s+a.net,0);
  const k=[['Biens en portefeuille',B.filter(b=>!HORS_PORTEFEUILLE.includes(b.statut)).length,'biens'],['Mandats actifs',S.mandats.filter(mine).filter(m=>['Actif','Expire bientôt'].includes(mandatEtat(m))).length,'biens'],
   ['Nouveaux contacts (30 j)',S.contacts.filter(mine).filter(c=>c.creeLe&&c.creeLe>=addDays(-30)).length,'contacts'],['Prospects acquéreurs actifs',S.recherches.filter(mine).filter(actifR).length,'acquereurs'],['Prospects vendeurs en cours',S.pvendeurs.filter(mine).filter(v=>!PV_FINIS.includes(v.statut)).length,'vendeurs'],
   ['Estimations réalisées ('+y+')',S.estimations.filter(mine).filter(e=>EST_STATUTS.indexOf(e.statut)>=2&&e.statut!=='Sans suite'&&String(e.dateRdv||e.creeLe).startsWith(y)).length,'estimations'],
   ['Visites à venir',S.visites.filter(mine).filter(v=>v.date>=t).length,'visites'],['Offres en cours',T.filter(x=>OFFRES_EN_COURS.includes(x.etape)).length,'finances'],['Ventes réalisées ('+y+')',new Set(AF.filter(a=>a.etat==='Vendu'&&String(a.date).startsWith(y)).map(a=>a.bienId)).size,'finances'],
   ['CA net prévisionnel',eur(caP),'finances'],['CA net réalisé ('+y+')',eur(caR),'statistiques']];
  const KEEP=['Biens en portefeuille','Mandats actifs','Visites à venir','Offres en cours','CA net prévisionnel','CA net réalisé ('+y+')'];k.splice(0,k.length,...k.filter(x=>KEEP.includes(x[0])));
  const ev=eventsBetween(t,addDays(7));fetchG(t,addDays(7));
  const g=gcache[t+'|'+addDays(7)];
  const tj=S.taches.filter(mine).filter(x=>x.statut!=='Terminé'&&(x.echeance===t||(x.priorite==='Haute'&&x.echeance&&x.echeance<=addDays(3)))).sort((a,b)=>PRIOS.indexOf(a.priorite||'Normale')-PRIOS.indexOf(b.priorite||'Normale'));
  const rel=relancesDues();
  const lastC=[...S.contacts].filter(mine).sort((a,b)=>String(b.creeLe+b.maj).localeCompare(a.creeLe+a.maj)).slice(0,6);
  const lastA=[...S.activite].sort((a,b)=>String(b.t).localeCompare(a.t)).slice(0,8);
  const lastB=[...B].sort((a,b)=>String(b.creeLe+b.maj).localeCompare(a.creeLe+a.maj)).slice(0,5);
  const trx=T.filter(x=>!['Vente réalisée','Annulée','Bien en commercialisation'].includes(x.etape)).sort((a,b)=>ETAPES.indexOf(b.etape)-ETAPES.indexOf(a.etape));
  let last='';
  return`${pageHead((meAgent()?`<span class="hello">${av(meAgent(),'lg')}<span>Bonjour ${esc(meAgent())}</span></span>`:'<span class="hello"><span class="duo">'+av('Manon','lg')+av('Nathalie','lg')+'</span><span>Bonjour</span></span>'),esc(jourLong(t)).replace(/^./,m=>m.toUpperCase())+(ui.agent!=='Tout'?' · activité de '+esc(ui.agent):' · Manon et Nathalie'),addBtn('contacts','Nouveau contact')+(canWrite?`<button class="ghost" data-new="biens">${ico('plus')} Nouveau bien</button>`:''))}
  ${remindBanner()}${dupBanner('tableau')}
  <div class="grid g2 dgrid">
   <div class="card"><h3>Rendez-vous à venir <button class="more" data-go="agenda">Agenda →</button></h3>${ev.length?ev.map(e=>{const sep=e.date!==last?`<div class="sub" style="margin:10px 0 4px;font-weight:600;text-transform:capitalize">${e.date===t?'Aujourd\'hui':esc(jourLong(e.date))}</div>`:'';last=e.date;return sep+evHTML(e)}).join('').replace(/class="ev /g,'style="margin-bottom:4px" class="ev '):'<div class="sub">Aucun rendez-vous dans les 7 prochains jours.</div>'}${g&&g.err&&gErr[g.err]?`<div class="sub" style="margin-top:8px">${esc(gErr[g.err])}</div>`:''}</div>
   <div class="card"><h3>Tâches du jour <button class="more" data-go="taches">Toutes →</button></h3>${tj.length?`<div class="list">${tj.map(x=>`<div class="it"><input type="checkbox" data-tdone="${esc(x.id)}" aria-label="Terminer"><div class="g" data-open="taches" data-id="${esc(x.id)}"><span class="b">${esc(x.titre)}</span> ${x.priorite==='Haute'?tag('Haute'):''}<div class="sub">${esc([lbl('contacts',x.contactId),lbl('biens',x.bienId)].filter(Boolean).join(' · '))}</div></div></div>`).join('')}</div>`:'<div class="sub">Rien de prévu aujourd\'hui.</div>'}</div>
  </div>
  <div class="dash"><div class="dkpi"><div class="kpis">${k.map(x=>`<div class="kpi" data-go="${x[2]}"><b>${x[1]}</b><span>${x[0]}</span></div>`).join('')}</div>
  ${objCard()?`<div style="margin-bottom:22px">${objCard()}</div>`:''}</div>
  <div class="grid g2 dgrid">
   <div class="card"><h3>Relances en retard <span class="sub" style="font:500 13px Montserrat">${rel.length||''}</span></h3>${rel.length?`<div class="list">${rel.slice(0,10).map(relHTML).join('')}</div>`:'<div class="sub">Aucune relance en retard. Bravo.</div>'}</div>
   <div class="card"><h3>Transactions en cours <button class="more" data-go="finances">Finances →</button></h3>${trx.length?`<div class="list">${trx.slice(0,8).map(x=>{const dl=[x.finConditions,x.dateSignature].filter(d=>d&&d<=addDays(7)&&d>=t);return`<div class="it" data-open="transactions" data-id="${esc(x.id)}"><span class="dot ${dl.length?'r':'n'}"></span><div class="g"><span class="b">${bTag(x.bienId)}</span> ${tag(x.etape)}<div class="sub">${esc(lbl('contacts',x.acquereurId))}${x.prixAccepte||x.prixOffre?' · '+eur(x.prixAccepte||x.prixOffre):''}${dl.length?' · <span class="late">échéance '+enJ(dl[0])+'</span>':''}</div></div></div>`}).join('')}</div>`:'<div class="sub">Aucune offre ni compromis en cours.</div>'}</div>
   <div class="card"><h3>Derniers contacts <button class="more" data-go="contacts">Tous →</button></h3>${lastC.length?`<div class="list">${lastC.map(c=>`<div class="it" data-open="contacts" data-id="${esc(c.id)}"><span class="dot"></span><div class="g"><span class="b">${esc(cName(c))}</span> ${tag(c.categorie)}<div class="sub">${esc([c.origine,dfr(c.creeLe)].filter(Boolean).join(' · '))}</div></div></div>`).join('')}</div>`:'<div class="sub">Aucun contact.</div>'}</div>
   <div class="card"><h3>Biens récemment ajoutés <button class="more" data-go="biens">Tous →</button></h3>${lastB.length?`<div class="list">${lastB.map(b=>{const k2=matchesForBien(b).length;return`<div class="it" data-open="biens" data-id="${esc(b.id)}">${b.photos&&b.photos[0]?`<img class="thumb" src="${photoUrl(b.photos[0])}" alt="">`:'<span class="thumb"></span>'}<div class="g"><span class="b">${esc(b.adresse||b.ref)}</span> ${tag(b.statut)}<div class="sub">${esc([b.ville,b.type].filter(Boolean).join(' · '))} · ${eur(b.prix)}${k2?` · <span class="late">${k2} acquéreur${k2>1?'s':''}</span>`:''}</div></div></div>`}).join('')}</div>`:'<div class="sub">Aucun bien.</div>'}</div>
   <div class="card" style="grid-column:1/-1"><h3>Dernières activités</h3>${lastA.length?`<div class="list">${lastA.map(a=>`<div class="it" ${a.refId&&byId(a.col,a.refId)?`data-open="${esc(a.col)}" data-id="${esc(a.refId)}"`:''}><span class="dot"></span><div class="g">${av(a.agent,'sm')} <span class="b">${esc(a.agent||'Quelqu\'un')}</span> ${esc(a.verbe)} <span class="sub">${esc((E[a.col]||{}).one||'')}</span> ${esc(a.label)}<div class="sub">${new Date(a.t).toLocaleString('fr-FR',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'})}</div></div></div>`).join('')}</div>`:'<div class="sub">Les actions de Manon et Nathalie apparaîtront ici.</div>'}</div>
  </div></div>`}
function relancesDues(){
  const t=today(),R=[];
  S.contacts.filter(mine).forEach(c=>{if(c.relance&&c.relance<=t)R.push({d:c.relance,k:'Relance contact',l:cName(c),s:c.tel||c.email||'',col:'contacts',id:c.id})});
  (S.pige||[]).filter(mine).forEach(v=>{if(v.relance&&v.relance<=t&&v.statut==='Message envoyé')R.push({d:v.relance,k:'Annonce particulier',l:LBL.pige(v),s:v.support||'',col:'pige',id:v.id})});
  S.pvendeurs.filter(mine).forEach(v=>{if(v.relance&&v.relance<=t&&!PV_FINIS.includes(v.statut))R.push({d:v.relance,k:'Prospect vendeur',l:lbl('contacts',v.contactId),s:[v.adresse,v.ville].filter(Boolean).join(', '),col:'pvendeurs',id:v.id})});
  S.visites.filter(mine).forEach(v=>{if(v.relance&&v.relance<=t)R.push({d:v.relance,k:'Après visite',l:lbl('contacts',v.acquereurId),s:lbl('biens',v.bienId),col:'visites',id:v.id})});
  S.actions.filter(mine).forEach(a=>{const cc=byId('contacts',a.contactId);if(cc&&cc.relance&&cc.relance<=t)return;if(a.relance&&a.relance<=t&&a.resultat==='À relancer')R.push({d:a.relance,k:'Prospection',l:lbl('contacts',a.contactId)||a.type,s:a.adresse||'',col:'actions',id:a.id})});
  S.biens.filter(mine).forEach(b=>{const p=nextPoint(b);if(p&&p<=t&&SUIVI_VENDEUR.includes(b.statut))R.push({d:p,k:'Point vendeur',l:(b.vendeurs||[]).map(x=>lbl('contacts',x)).join(', ')||b.adresse,s:b.adresse||'',col:'biens',id:b.id})});
  S.taches.filter(mine).forEach(x=>{if(tacheLate(x))R.push({d:x.echeance,k:'Tâche',l:x.titre,s:lbl('contacts',x.contactId),col:'taches',id:x.id})});
  S.mandats.filter(mine).forEach(m=>{const e=mandatEtat(m);if(e==='Expire bientôt'||e==='Expiré')R.push({d:m.dateFin,k:'Mandat '+e.toLowerCase(),l:lbl('biens',m.bienId),s:'N° '+(m.numero||'—'),col:'mandats',id:m.id})});
  S.estimations.filter(mine).forEach(e=>{if(e.statut==='Avis de valeur à transmettre')R.push({d:e.dateRdv||t,k:'Avis de valeur',l:lbl('contacts',e.contactId),s:e.adresse||'',col:'estimations',id:e.id})});
  return R.sort((a,b)=>String(a.d).localeCompare(b.d))}
const relHTML=r=>`<div class="it" data-open="${r.col}" data-id="${esc(r.id)}"><span class="dot r"></span><div class="g"><span class="tag al">${esc(r.k)}</span> <span class="b">${esc(r.l)}</span><div class="sub">${esc(r.s)}${r.s?' · ':''}${r.d===today()?'aujourd\'hui':dfr(r.d)}</div></div></div>`;

/* ---------- pages listes ---------- */
function vVendeurs(){const V=S.pvendeurs.filter(mine),t=today(),en=V.filter(v=>!PV_FINIS.includes(v.statut));
  const k=[['En cours',en.length,''],['Chauds',en.filter(v=>v.maturite==='Chaud').length,'maturite|Chaud'],['À relancer',en.filter(v=>v.relance&&v.relance<=t).length,''],['Estimations prévues',V.filter(v=>v.statut==='Estimation prévue').length,'statut|Estimation prévue'],['Mandats obtenus',V.filter(v=>v.statut==='Mandat obtenu').length,'statut|Mandat obtenu']];
  const top=`<div class="kpis">${k.map(x=>`<div class="kpi ${x[0]==='À relancer'&&x[1]?'alert':''}" ${x[2]?`data-fset="pvendeurs|${x[2]}"`:''}><b>${x[1]}</b><span>${x[0]}</span></div>`).join('')}</div>`;
  return vList('pvendeurs','Prospects vendeurs','Propriétaires qui pensent vendre : projet, maturité, relances, jusqu\'à l\'estimation et au mandat.',{top})}
function vList(c,title,sub,opt={}){return pageHead(title,sub,(opt.btn||'')+addBtn(c))+(opt.top||'')+listBlock(c,opt)}
function vMandats(){
  const M=S.mandats.filter(mine);const cnt=s=>M.filter(m=>mandatEtat(m)===s).length;
  const top=`<div class="kpis">${[['Actifs','Actif'],['Expirent sous 30 jours','Expire bientôt'],['À signer','À signer'],['Expirés','Expiré'],['Terminés','Terminé']].map(([l,s])=>`<div class="kpi ${s==='Expire bientôt'&&cnt(s)?'alert':''}" data-fset="mandats|_etat|${s}"><b>${cnt(s)}</b><span>${l}</span></div>`).join('')}</div>`;
  return vList('mandats','Mandats','Alertes automatiques 30 jours avant l\'échéance.',{top,btn:canWrite?`<button class="pri" data-fiche="new">${ico('mandats')} Nouvelle fiche descriptive</button><button class="ghost" data-mpdf="1">${ico('up')} Déposer un mandat (PDF)</button>`:''})}
function vTaches(){
  const rel=relancesDues();
  const top=rel.length?`<div class="card" style="margin-bottom:18px"><h3>Relances à faire <span class="sub" style="font:500 13px Montserrat">${rel.length}</span></h3><div class="list">${rel.map(relHTML).join('')}</div></div>`:'';
  return vList('taches','Tâches et relances','Tâches, relances contacts, suites de visites et points vendeurs.',{top})}
function vDocuments(){
  const btn=assets&&canWrite?`<select id="upCat" style="width:auto" aria-label="Catégorie">${DOC_CATS.map(x=>`<option>${esc(x)}</option>`).join('')}</select><button class="pri" data-upload="docs" data-preset="{}">${ico('up')} Déposer un fichier</button>`:'';
  return pageHead('Documents','PDF et images (20 Mo max). Les fichiers Word sont à convertir en PDF avant dépôt.',btn)+(!assets?'<div class="banner i"><span class="g">Le dépôt de fichiers demande un accès Éditeur ou Contributeur à l\'outil.</span></div>':'')+listBlock('documents')}
function vProspection(){
  const t=today(),m=t.slice(0,7),A=S.actions.filter(mine);
  const pros=S.contacts.filter(mine).filter(c=>String(c.categorie||'').startsWith('Prospect')).sort((a,b)=>String(a.relance||'9').localeCompare(b.relance||'9'));
  const k=[['Actions ce mois',A.filter(a=>String(a.date).startsWith(m)).length],['Rendez-vous obtenus (mois)',A.filter(a=>String(a.date).startsWith(m)&&['Rendez-vous obtenu','Estimation obtenue','Mandat obtenu'].includes(a.resultat)).length],['Prospects suivis',pros.length],['À relancer',A.filter(a=>a.resultat==='À relancer'&&a.relance&&a.relance<=t).length+pros.filter(c=>c.relance&&c.relance<=t).length]];
  const bySrc={};A.forEach(a=>bySrc[a.type]=(bySrc[a.type]||0)+1);const mx=Math.max(1,...Object.values(bySrc));
  const web=`<div class="banner i"><span class="g"><b>Demandes du site lacabane-immo.com</b> : importées automatiquement depuis Gmail (contact + action + estimation). <span id="webStatus">${esc(webStatus||(mcp?'en attente':'Gmail indisponible dans cette vue'))}</span></span>${mcp&&canWrite?'<button class="sm" data-web="1">Vérifier maintenant</button>':''}</div>`;
  return pageHead('Prospection','Appels, pige, recommandations, panneaux, portails : tout ce qui fait entrer des affaires.',addBtn('actions','Nouvelle action')+addBtn('contacts','Nouveau prospect').replace('data-new="contacts"','data-new="contacts" data-preset="'+esc(JSON.stringify({categorie:'Prospect vendeur'}))+'"'))+web
   +`<div class="kpis">${k.map(x=>`<div class="kpi"><b>${x[1]}</b><span>${x[0]}</span></div>`).join('')}</div>
   <div class="grid g2" style="margin-bottom:22px"><div class="card"><h3>Suivi des prospects</h3>${pros.length?`<div class="list">${pros.slice(0,12).map(c=>`<div class="it" data-open="contacts" data-id="${esc(c.id)}"><span class="dot ${c.relance&&c.relance<=t?'r':''}"></span><div class="g"><span class="b">${esc(cName(c))}</span> <span class="sub">${esc(c.origine||'')}</span><div class="sub">${esc(c.tel||c.email||'')}${c.relance?' · relance '+(c.relance<=t?'<span class="late">'+dfr(c.relance)+'</span>':dfr(c.relance)):''}</div></div></div>`).join('')}</div>`:'<div class="sub">Aucun prospect.</div>'}</div>
   <div class="card"><h3>Origine des actions</h3>${Object.keys(bySrc).length?`<div class="bars">${Object.entries(bySrc).sort((a,b)=>b[1]-a[1]).map(([k2,v])=>`<div class="r"><span>${esc(k2)}</span><i style="width:${v/mx*100}%"></i><span class="num">${v}</span></div>`).join('')}</div>`:'<div class="sub">Aucune action enregistrée.</div>'}</div></div>
   <h2 style="margin-bottom:12px">Historique des actions commerciales</h2>`+listBlock('actions')}

/* ---------- pipeline ---------- */
function vVentes(){
  const T=S.transactions.filter(mine);const mode=ui.pv.mode||'pipe';
  const tabs=`<div class="seg" style="width:max-content;margin-bottom:14px"><button data-pmode="pipe" aria-pressed="${mode==='pipe'}">Pipeline</button><button data-pmode="list" aria-pressed="${mode==='list'}">Liste</button></div>`;
  if(mode==='list')return pageHead('Offres et ventes','Suivi commercial de l\'offre à l\'acte.',addBtn('transactions'))+tabs+listBlock('transactions');
  const ann=T.filter(x=>x.etape==='Annulée').length;
  return pageHead('Offres et ventes','Glissez une carte d\'une colonne à l\'autre pour faire avancer la vente. Le statut du bien suit automatiquement.',addBtn('transactions'))+tabs
   +`<div class="pipe">${ETAPES.map((s,i)=>{const L=T.filter(x=>x.etape===s);const tot=L.reduce((a,x)=>a+n(x.honoraires),0);return`<div class="col" data-drop="${esc(s)}"><h4><span>${esc(s)}</span><span>${L.length}</span></h4>${tot?`<div class="sub" style="margin:-6px 4px 8px">${eur(tot)} d'honoraires</div>`:''}${L.map(x=>{const dl=[x.finConditions,x.dateSignature].filter(d=>d&&d<=addDays(7)&&d>=today());return`<div class="pc" draggable="${canWrite}" data-drag="${esc(x.id)}" data-open="transactions" data-id="${esc(x.id)}"><b>${bTag(x.bienId)}</b><div class="sub">${esc(lbl('contacts',x.acquereurId)||'Acquéreur à préciser')}</div><div>${x.prixAccepte||x.prixOffre?eur(x.prixAccepte||x.prixOffre):eur(x.prixAffiche)}${x.honoraires?` <span class="sub">· ${eur(x.honoraires)}</span>`:''}</div>${dl.length?`<div class="late" style="font-size:12.5px">Échéance ${enJ(dl[0])}</div>`:''}${canWrite?`<div class="mv">${i?`<button class="ghost" data-step="${esc(x.id)}" data-dir="-1" aria-label="Étape précédente">←</button>`:''}${i<ETAPES.length-1?`<button class="ghost" data-step="${esc(x.id)}" data-dir="1" aria-label="Étape suivante">→</button>`:''}</div>`:''}</div>`}).join('')}</div>`}).join('')}</div>${ann?`<p class="sub">${ann} transaction${ann>1?'s':''} annulée${ann>1?'s':''} (visible${ann>1?'s':''} dans la vue Liste).</p>`:''}`}
async function moveEtape(id,etape){const x=byId('transactions',id);if(!x||x.etape===etape||!canWrite)return;const old=Object.assign({},x);await put('transactions',id,{etape});await afterSave('transactions',id,Object.assign({},x,{etape}),old);toast('Étape : '+etape)}

/* ---------- agenda ---------- */
function calRange(){const c=ui.cal,d=new Date(c.d+'T12:00:00');
  if(c.mode==='jour')return[c.d,c.d];
  if(c.mode==='semaine'){const w=(d.getDay()+6)%7;const a=addTo(c.d,-w);return[a,addTo(a,6)]}
  const f=new Date(d.getFullYear(),d.getMonth(),1);const w=(f.getDay()+6)%7;const a=addTo(ymd(f),-w);return[a,addTo(a,41)]}
function vAgenda(){
  const c=ui.cal,[a,b]=calRange();fetchG(a,b);const ev=eventsBetween(a,b);const t=today();const g=gcache[a+'|'+b];
  const d0=new Date(c.d+'T12:00:00');
  const cap=x=>x.charAt(0).toUpperCase()+x.slice(1);const fd=(x,o)=>new Date(x+'T12:00:00').toLocaleDateString('fr-FR',o);const title=cap(c.mode==='mois'?d0.toLocaleDateString('fr-FR',{month:'long',year:'numeric'}):c.mode==='semaine'?(a.slice(5,7)===b.slice(5,7)?fd(a,{day:'numeric'}):fd(a,{day:'numeric',month:'short'}))+' – '+fd(b,{day:'numeric',month:'short',year:'numeric'}):jourLong(c.d));
  const bar=`<div class="filters"><div class="seg">${['jour','semaine','mois'].map(m=>`<button data-cmode="${m}" aria-pressed="${c.mode===m}">${m[0].toUpperCase()+m.slice(1)}</button>`).join('')}</div>
   <button class="ghost sm" data-cnav="-1" aria-label="Précédent">←</button><button class="ghost sm" data-cnav="0">Aujourd'hui</button><button class="ghost sm" data-cnav="1" aria-label="Suivant">→</button>
   <h2 style="margin-left:8px">${esc(title)}</h2><span style="flex:1"></span>${mcp?(()=>{const GC=gcalsOn(),ce=(g&&g.calErr)||{};return`<div class="seg" role="group" aria-label="Agendas Google affichés">${[['perso','Mon agenda'],...Object.keys(GCAL).map(ag=>[ag,'Immobilier '+ag])].map(([k2,l])=>`<button data-gcal="${k2}" aria-pressed="${GC[k2]!==false}" title="${ce[k2]?'Agenda non accessible depuis ce compte Google : demandez à '+k2+' de vous le partager.':'Afficher / masquer'}">${esc(l)}${ce[k2]&&GC[k2]!==false?' ⚠':''}</button>`).join('')}</div>`})():''}<span class="sub">${mcp?(g&&g.err?esc(gErr[g.err]||'Google Agenda injoignable.'):'Google Agenda en gris, agenda de '+(meAgent()==='Nathalie'?'Manon':'Nathalie')+' en rouge'):''}</span></div>`;
  let body='';
  if(c.mode==='mois'){const days=[...Array(42)].map((_,i)=>addTo(a,i));const mo=c.d.slice(0,7);
    body=`<div class="cal">${['lun.','mar.','mer.','jeu.','ven.','sam.','dim.'].map(x=>`<div class="dh2">${x}</div>`).join('')}${days.map(d=>{const E2=ev.filter(e=>e.date===d);return`<div class="day ${d.slice(0,7)!==mo?'out':''} ${d===t?'today':''} ${E2.length?'has':''}" data-day="${d}"><span class="n">${+d.slice(8)}</span>${E2.slice(0,4).map(e=>evHTML(e)).join('')}${E2.length>4?`<span class="sub">+${E2.length-4}</span>`:''}</div>`}).join('')}</div>`}
  else{const days=c.mode==='jour'?[c.d]:[...Array(7)].map((_,i)=>addTo(a,i));body=tgridHTML(days,ev)}
  return pageHead('Agenda','Rendez-vous, visites, estimations, compromis et actes. Cliquez sur un jour pour ajouter un rendez-vous.',addBtn('rdv','Nouveau rendez-vous'))+(mcp?`<div class="sub" style="margin:-6px 0 10px;display:flex;gap:10px;align-items:center;flex-wrap:wrap"><span id="gSyncSt">${esc(gSyncMsg||'Liaison avec Google Agenda…')}</span><button class="ghost sm" data-gsync="1">Synchroniser maintenant</button>${window.__gState&&window.__gState()!=='connecté'?`<button class="pri sm" data-gconn="1">Connecter Google</button>`:''}</div>`:'')+bar+body}

/* ---------- annonces (rédaction pour les sites de diffusion) ---------- */
const AN={bienId:'',titre:'',texte:'',lbcTitre:'',lbcTexte:'',lots:'',eMin:'',eMax:'',eAnnee:'',proc:false,dirty:false};
const AN_SITES=[['lacabane','lacabane-immo.com (site 3G)'],['seloger','SeLoger'],['logicimmo','Logic-Immo'],['bienici','Bien\'ici'],['figaro','Figaro Immobilier'],['ouestfrance','Ouest-France Immo'],['paruvendu','ParuVendu'],['superimmo','Superimmo'],['greenacres','Green-Acres'],['avendrealouer','À vendre à louer'],['lbc','Le Bon Coin']];
const anEur=v=>nf.format(Math.round(n(v))).replace(/ | /g,' ')+' €';
function anTypeCourt(b){const t=b.type||'Bien';return t+(b.pieces?(b.type==='Appartement'?' T'+b.pieces:' '+b.pieces+' pièces'):'')}
function anAgent(b){const ag=b.agent||meAgent()||'Manon';return ag==='Nathalie'?'Nathalie Chaudet-Morel':'Manon Morel'}
function anLegal(b,lbc){
  const prix=n(b.prix),hono=honoBien(b),net=prix-hono,pct=prix&&hono?Math.round(hono/net*10000)/100:0,L=[];
  if(prix)L.push(hono?`Prix : ${anEur(prix)} honoraires inclus, dont ${String(pct).replace('.',',')} % TTC d'honoraires à la charge de l'acquéreur (soit ${anEur(net)} hors honoraires).`:`Prix : ${anEur(prix)}, honoraires à la charge du vendeur.`);
  if(b.dpe||b.ges)L.push(`CLASSE ÉNERGIE : ${b.dpe||'[à compléter]'} – CLASSE CLIMAT : ${b.ges||'[à compléter]'}.`);else L.push('CLASSE ÉNERGIE : [à compléter] – CLASSE CLIMAT : [à compléter].');
  if(['F','G'].includes(b.dpe))L.push('Logement à consommation énergétique excessive : classe '+b.dpe+'.');
  if(AN.eMin||AN.eMax)L.push(`Montant estimé des dépenses annuelles d'énergie pour un usage standard : entre ${anEur(AN.eMin)} et ${anEur(AN.eMax)} par an${AN.eAnnee?' (prix moyens des énergies indexés sur l\'année '+AN.eAnnee+')':''}.`);
  else if(b.dpe&&b.dpe!=='')L.push("Montant estimé des dépenses annuelles d'énergie pour un usage standard : entre [min] € et [max] € par an (prix moyens des énergies indexés sur l'année [année]).");
  if(b.copro!==false&&(b.copro===true||b.type==='Appartement'||AN.lots||n(b.charges)))L.push(`Bien soumis au statut de la copropriété : ${AN.lots||'[nombre]'} lots, charges annuelles moyennes de ${n(b.charges)?anEur(b.charges):'[montant] €'}.${AN.proc?' Le syndicat des copropriétaires fait l\'objet d\'une procédure (art. 29-1 A et suivants de la loi du 10 juillet 1965).':' Pas de procédure en cours contre le syndicat des copropriétaires.'}`);
  L.push('Les informations sur les risques auxquels ce bien est exposé sont disponibles sur le site Géorisques : www.georisques.gouv.fr');
  const ref=String(b.g3mandat||(b.ref||'').replace(/^3G-/,'')||'');if(ref)L.push('Réf. '+ref+'.');
  L.push(`${anAgent(b)}, agent commerciale indépendante du réseau 3G Immobilier – La Cabane Immobilière.`+(lbc?'':' Barème des honoraires sur lacabane-immo.com.'));
  return L.join('\n')}
const AN_COM={'la baule escoublac':"La Baule-Escoublac, station balnéaire réputée pour sa grande plage de sable fin",'la baule':"La Baule-Escoublac, station balnéaire réputée pour sa grande plage de sable fin",'pornichet':"Pornichet, station balnéaire vivante avec son port de plaisance et ses plages",'le pouliguen':"Le Pouliguen, charmant port niché au bord de la baie",'le croisic':"Le Croisic, port de caractère à la pointe de la presqu'île",'batz sur mer':"Batz-sur-Mer, entre marais salants et Côte sauvage",'guerande':"Guérande, cité médiévale entourée de remparts et de marais salants",'la turballe':"La Turballe, port de pêche authentique et plages de sable",'piriac sur mer':"Piriac-sur-Mer, petite cité de caractère au bord de l'océan",'mesquer':"Mesquer, village balnéaire entre marais et plages",'saint nazaire':"Saint-Nazaire, ville dynamique entre plages, port et gare TGV",'saint andre des eaux':"Saint-André-des-Eaux, au calme entre golf et marais de Brière",'saint lyphard':"Saint-Lyphard, au cœur du Parc naturel de Brière",'saint molf':"Saint-Molf, commune paisible aux portes de Guérande",'herbignac':"Herbignac, commune verdoyante proche du Parc de Brière",'assérac':"Assérac, entre campagne et océan"};
const normTxt=x=>String(x||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[^a-z ]+/g,' ').replace(/\s+/g,' ').trim();
function anVille(b){const k=normTxt(b.ville);for(const[c,v]of Object.entries(AN_COM))if(k===c||k===normTxt(c))return v.split(',')[0];return String(b.ville||'').replace(/^BATZ SUR MER$/i,'Batz-sur-Mer').replace(/^Guerande$/i,'Guérande')}
function anCom(b){const k=normTxt(b.ville);return AN_COM[k]||null}
function anAccroche(b){const T=(b.type||'bien').toLowerCase();const fem=/^(maison|propriété|villa)/.test(T);
  const typ=b.type==='Appartement'&&b.pieces?'appartement T'+b.pieces:T+(b.pieces&&b.type!=='Appartement'?' de '+b.pieces+' pièces':'');
  const det=fem?'cette':/^[aeéèiouhy]/i.test(typ)?'cet':'ce';
  let q=typ;if(b.surface)q+=' de '+String(b.surface).replace('.',',')+' m²';if(b.expo)q+=' exposé'+(fem?'e':'')+' '+b.expo.toLowerCase();
  const eq=(b.equipements||[]).map(x=>x.toLowerCase());const at=eq.includes('vue mer')?'avec vue mer':n(b.terrain)>=300?'sur un terrain de '+nf.format(b.terrain)+' m²':eq.includes('terrasse')?'avec terrasse':eq.includes('jardin')?'avec jardin':(eq.includes('balcon')||n(b.balcons))?'avec balcon':'';if(at)q+=', '+at;
  const com=anCom(b),ville=anVille(b);const rue=String(AN.adr||'').replace(/,?\s*\d{5}.*$/,'').trim();
  const lieu=[rue?(/^\d/.test(rue)?'au '+rue:rue.charAt(0).toLowerCase()+rue.slice(1)):'',String(AN.rep||'').trim()].filter(Boolean).join(', ');
  return`Situé${fem?'e':''} ${lieu?lieu+', ':''}${com?'au cœur de '+com:'à '+ville}. Découvrez ${det} ${q}.`.replace(/\s+/g,' ')}
function anPoints(b,puce){const p=puce||'– ',X=[];const pl=(k,w)=>k+' '+w+(k>1?'s':'');
  if(b.surface)X.push(`Surface habitable : ${String(b.surface).replace('.',',')} m²`);if(b.terrain)X.push(`Terrain : ${nf.format(b.terrain)} m²${b.terrainPlat?' ('+b.terrainPlat.toLowerCase()+')':''}`);
  if(b.pieces)X.push(`${pl(b.pieces,'pièce')}${b.chambres?' dont '+pl(b.chambres,'chambre'):''}`);else if(b.chambres)X.push(pl(b.chambres,'chambre'));
  const sd=[n(b.nbSdb)?pl(n(b.nbSdb),'salle')+' de bains':'',n(b.nbSde)?pl(n(b.nbSde),'salle')+" d'eau":''].filter(Boolean);if(sd.length)X.push(sd.join(' et '));else if(b.sdb)X.push(pl(b.sdb,'salle')+' de bains');
  if(n(b.nbWc))X.push(pl(n(b.nbWc),'WC')+(n(b.nbWcSep)?' dont '+n(b.nbWcSep)+' séparé'+(n(b.nbWcSep)>1?'s':''):''));
  if(n(b.niveaux)>1)X.push(n(b.niveaux)+' niveaux');if(b.expo)X.push('Exposition : '+b.expo.toLowerCase());
  if(n(b.balcons))X.push(pl(n(b.balcons),'balcon'));
  const st=[n(b.garages)?pl(n(b.garages),'garage'):'',n(b.parkingsInt)?pl(n(b.parkingsInt),'place')+' de parking intérieure'+(n(b.parkingsInt)>1?'s':''):'',n(b.parkingsExt)?pl(n(b.parkingsExt),'place')+' de parking extérieure'+(n(b.parkingsExt)>1?'s':''):''].filter(Boolean);if(st.length)X.push('Stationnement : '+st.join(', '));
  const eqx=(b.equipements||[]).filter(e=>!/^(garage|parking|balcon)$/i.test(e));if(eqx.length)X.push('Atouts : '+eqx.join(', ').toLowerCase());
  if(b.chauffage)X.push(/^chauffage/i.test(b.chauffage)?b.chauffage:'Chauffage : '+b.chauffage.toLowerCase());if(b.huisseries)X.push('Menuiseries : '+b.huisseries);
  if(b.annee)X.push('Construction : '+b.annee);if(b.etatBien)X.push('État : '+String(b.etatBien).toLowerCase());
  if(n(b.taxeFonciere))X.push('Taxe foncière : '+anEur(b.taxeFonciere)+' / an');if(b.video)X.push('Visite vidéo disponible');
  return X.map(x=>p+x).join('\n')}
function anTitre(b){return[anTypeCourt(b),b.surface?b.surface+' m²':'',anVille(b)||''].filter(Boolean).join(' – ')}
function anDesc(b){return String(b.description||'').replace(/[ \t]*(?:Manon|Nathalie)\s+(?:Chaudet[\s-]*)?Morel\s*[–—-]\s*La\s+Cabane\s+Immobili[eè]re[^\n]*/gi,'').trim()}
function anTexte(b){const desc=anDesc(b)||'[Présentez le bien en 3 ou 4 phrases : ambiance, points forts, pour qui il est idéal.]';
  return`${anTypeCourt(b).toUpperCase()}${b.ville?' – '+anVille(b).toUpperCase():''}\n\n${anAccroche(b)}\n\n${desc}\n\nLes points clés :\n${anPoints(b)}\n\nPour organiser une visite ou obtenir plus d'informations, contactez ${anAgent(b).split(' ')[0]}.\n\n${anLegal(b,false)}`}
function anLbcTitre(b){return[anTypeCourt(b),b.surface?b.surface+' m²':'',b.terrain?'terrain '+nf.format(b.terrain)+' m²':''].filter(Boolean).join(' ')}
function anLbcTexte(b){const desc=anDesc(b)||'[2 ou 3 phrases : le point fort du bien, pour qui il est idéal.]';
  return`${anAccroche(b)}\n\n${desc}\n\n${anPoints(b,'✔️ ')}\n\n📍 ${anVille(b)||'[ville]'}${b.cp?' ('+b.cp+')':''}\n\n📩 Pour une visite, écrivez-moi via la messagerie leboncoin : je vous réponds rapidement.\n\n${anLegal(b,true)}`}
function anCheck(t,lbc){const W=[];if(/\[[^\]]+\]/.test(t))W.push('des éléments [entre crochets] restent à compléter');
  if(lbc){if(/(?:\+33|0)\s*[1-9](?:[\s.-]*\d{2}){4}/.test(t))W.push('un numéro de téléphone (interdit sur leboncoin)');if(/[\w.+-]+@[\w-]+\.[\w.]+/.test(t))W.push('une adresse e-mail (interdite sur leboncoin)');if(/https?:\/\/|www\.(?!georisques)|\.(com|fr|net)\b(?<!georisques\.gouv\.fr)/i.test(t.replace(/www\.georisques\.gouv\.fr/g,'')))W.push('un lien vers un autre site (interdit sur leboncoin)')}
  if(!/CLASSE ÉNERGIE/.test(t))W.push('la classe énergie et la classe climat (obligatoires)');if(!/georisques/i.test(t))W.push('la mention Géorisques (obligatoire)');
  return W}
function anLoad(id){const b=byId('biens',id);AN.bienId=id;AN.dirty=false;if(!b)return;const a=b.annonce||{};
  Object.assign(AN,{adr:a.adr||(b.adresse&&normTxt(b.adresse)!==normTxt(b.ville)?b.adresse:''),rep:a.rep||'',lots:a.lots||b.lotsCopro||'',eMin:a.eMin||b.coutEnergieMin||'',eMax:a.eMax||b.coutEnergieMax||'',eAnnee:a.eAnnee||'',proc:!!a.proc});
  AN.titre=a.titre||anTitre(b);AN.texte=a.texte||anTexte(b);AN.lbcTitre=a.lbcTitre||anLbcTitre(b);AN.lbcTexte=a.lbcTexte||anLbcTexte(b)}
function anReaccroche(){const b=byId('biens',AN.bienId);if(!b)return;const acc=anAccroche(b);
  for(const k of['texte','lbcTexte']){const t=AN[k]||'';const L=t.split('\n');const i=L.findIndex(l=>/^Situé.*Découvrez c/.test(l));if(i<0)continue;L[i]=acc;AN[k]=L.join('\n');const ta=document.querySelector(`[data-an="${k}"]`);if(ta)ta.value=AN[k]}}
function anRelegal(){const b=byId('biens',AN.bienId);if(!b)return;
  for(const[k,lbc]of[['texte',false],['lbcTexte',true]]){const t=AN[k]||'';const i=t.lastIndexOf('\nPrix : ');if(i<0)continue;AN[k]=t.slice(0,i+1)+anLegal(b,lbc);const ta=document.querySelector(`[data-an="${k}"]`);if(ta)ta.value=AN[k]}
  const pw=$('#anWarnP'),lw=$('#anWarnL');for(const[box,k,lbc]of[[pw,'texte',false],[lw,'lbcTexte',true]])if(box){const W=anCheck(AN[k],lbc);box.innerHTML=W.length?`<p class="late" style="margin:6px 0 0">À vérifier : ${esc(W.join(' ; '))}.</p>`:'<p class="sub" style="margin:6px 0 0;color:#2e7d32">Mentions obligatoires présentes.</p>'}}
function vAnnoncesAncien(){
  const biens=S.biens.filter(mine).filter(x=>!['Vendu','Retiré de la vente','Mandat expiré'].includes(x.statut)).sort((x,y)=>String(x.ville||'').localeCompare(String(y.ville||'')));
  if(AN.bienId&&!byId('biens',AN.bienId))AN.bienId='';
  const b=byId('biens',AN.bienId);const sites=(b&&b.annonce&&b.annonce.sites)||{};
  const cnt=(id,v,max)=>`<span class="sub" id="${id}">${String(v||'').length}${max?' / '+max:''} caractères</span>`;
  const warn=(t,lbc)=>{const W=anCheck(t,lbc);return W.length?`<p class="late" style="margin:6px 0 0">À vérifier : ${esc(W.join(' ; '))}.</p>`:'<p class="sub" style="margin:6px 0 0;color:#2e7d32">Mentions obligatoires présentes.</p>'};
  const head=pageHead('Annonces','Rédigez le texte de vos annonces pour les sites de diffusion, avec les mentions obligatoires, et un texte à part pour Le Bon Coin.');
  const pick=`<div class="card"><div class="form"><label class="w">Bien<select id="anBien"><option value="">— Choisir un bien —</option>${biens.map(x=>`<option value="${esc(x.id)}" ${x.id===AN.bienId?'selected':''}>${esc(lbl('biens',x.id))}</option>`).join('')}</select></label></div>${b?`<div style="margin-top:10px">${bTag(b.id,true)}</div>`:''}
   ${b?`<div class="form" style="margin-top:8px"><label>Adresse (rue) pour l'accroche<input data-an="adr" value="${esc(AN.adr||'')}" placeholder="avenue des Pins"></label><label>Repère / quartier<input data-an="rep" value="${esc(AN.rep||'')}" placeholder="à 300 m de la plage, quartier du Pouliguen…"></label><label>Nombre de lots (copropriété)<input data-an="lots" type="number" value="${esc(AN.lots)}"></label><label>Dépenses d'énergie min (€/an)<input data-an="eMin" type="number" value="${esc(AN.eMin)}"></label><label>Dépenses d'énergie max (€/an)<input data-an="eMax" type="number" value="${esc(AN.eMax)}"></label><label>Année de référence des prix<input data-an="eAnnee" type="number" value="${esc(AN.eAnnee)}" placeholder="2025"></label><label class="ck w"><input type="checkbox" data-an="proc" ${AN.proc?'checked':''}> Procédure en cours contre le syndicat des copropriétaires</label></div>
   <p class="sub">Ces informations viennent du DPE et du dossier de copropriété ; elles se mettent à jour dans les deux textes. Le reste (prix, honoraires, DPE, surface, description…) vient de la fiche du bien.</p>
   <div class="acts"><button class="ghost" data-anregen="1">Régénérer les textes depuis la fiche</button>${canWrite?'<button class="pri" data-ansave="1">Enregistrer les textes sur la fiche</button>':''}<span class="sub" id="anMsg">${AN.dirty?'Modifications non enregistrées':''}</span></div>`:''}</div>`;
  if(!b)return head+pick;
  const portails=`<div class="card"><h3>Sites de diffusion</h3><p class="sub">Un même texte pour tous les portails (SeLoger, Logic-Immo, Bien'ici, Figaro Immobilier, Ouest-France Immo, ParuVendu, Superimmo, Green-Acres, À vendre à louer et votre site). Copiez-le dans votre interface 3G ou dans l'espace pro de chaque site.</p>
   <div class="form"><label class="w">Titre ${cnt('anTitreN',AN.titre)}<input data-an="titre" value="${esc(AN.titre)}"></label><label class="w">Texte de l'annonce ${cnt('anTexteN',AN.texte)}<textarea data-an="texte" style="min-height:420px;line-height:1.5">${esc(AN.texte)}</textarea></label></div>
   <div id="anWarnP">${warn(AN.texte,false)}</div>
   <div class="acts" style="margin-top:10px"><button class="ghost" data-ancopy="titre">Copier le titre</button><button class="pri" data-ancopy="texte">Copier le texte</button></div></div>`;
  const lbc=`<div class="card" style="border-top:4px solid #EC5A13"><h3>Le Bon Coin</h3><p class="sub">Texte à part, plus direct, avec des puces. Leboncoin refuse les numéros de téléphone, les adresses e-mail et les liens vers d'autres sites dans le titre et la description. Le prix, la surface, les pièces et le DPE se saisissent aussi dans les critères du formulaire.</p>
   <div class="form"><label class="w">Titre ${cnt('anLbcTitreN',AN.lbcTitre)}<input data-an="lbcTitre" value="${esc(AN.lbcTitre)}"></label><label class="w">Description ${cnt('anLbcTexteN',AN.lbcTexte)}<textarea data-an="lbcTexte" style="min-height:420px;line-height:1.5">${esc(AN.lbcTexte)}</textarea></label></div>
   <div id="anWarnL">${warn(AN.lbcTexte,true)}</div>
   <div class="acts" style="margin-top:10px"><button class="ghost" data-ancopy="lbcTitre">Copier le titre</button><button class="pri" data-ancopy="lbcTexte">Copier la description</button></div>
   <h4 style="margin:16px 0 6px">Critères du formulaire leboncoin</h4><div class="list">${[['Type de bien',b.type],['Surface habitable',b.surface?b.surface+' m²':''],['Surface du terrain',b.terrain?b.terrain+' m²':''],['Nombre de pièces',b.pieces],['Prix (honoraires inclus)',n(b.prix)?anEur(b.prix):''],['Classe énergie',b.dpe],['GES',b.ges],['Ville / code postal',[b.ville,b.cp].filter(Boolean).join(' ')]].map(([k,v])=>`<div class="row" style="display:flex;justify-content:space-between;gap:10px;padding:6px 0;border-bottom:1px solid var(--line)"><span>${esc(k)}</span><b>${v?esc(String(v)):'<span class="late">à compléter sur la fiche</span>'}</b></div>`).join('')}</div></div>`;
  const suivi=`<div class="card"><h3>Où l'annonce est publiée</h3><p class="sub">Cochez les sites au fur et à mesure : la date est enregistrée sur la fiche du bien.</p><div class="form">${AN_SITES.map(([k,l])=>`<label class="ck w" style="padding:6px 0;border-bottom:1px solid var(--line)"><input type="checkbox" style="width:20px;min-height:20px;flex:none" data-ansite="${k}" ${sites[k]?'checked':''} ${canWrite?'':'disabled'}><span style="flex:1">${esc(l)}</span><span class="sub">${sites[k]?'depuis le '+dfr(sites[k]):''}</span></label>`).join('')}</div></div>`;
  return head+pick+`<div class="grid g2">${portails}${lbc}</div>`+suivi}
document.addEventListener('input',e=>{const t=e.target;if(!t.dataset||!t.dataset.an)return;const k=t.dataset.an;AN[k]=t.type==='checkbox'?t.checked:t.value;AN.dirty=true;
  const m=$('#anMsg');if(m)m.textContent='Modifications non enregistrées';
  if(['lots','eMin','eMax','eAnnee','proc'].includes(k))anRelegal();
  if(k==='adr'||k==='rep')anReaccroche();
  const ids={titre:'anTitreN',texte:'anTexteN',lbcTitre:'anLbcTitreN',lbcTexte:'anLbcTexteN'};if(ids[k]){const c=$('#'+ids[k]);if(c)c.textContent=String(t.value).length+' caractères'}
  if(k==='texte'||k==='lbcTexte'){const box=$(k==='texte'?'#anWarnP':'#anWarnL');if(box){const W=anCheck(t.value,k==='lbcTexte');box.innerHTML=W.length?`<p class="late" style="margin:6px 0 0">À vérifier : ${esc(W.join(' ; '))}.</p>`:'<p class="sub" style="margin:6px 0 0;color:#2e7d32">Mentions obligatoires présentes.</p>'}}});
document.addEventListener('change',e=>{const t=e.target;
  if(t.id==='anBien'){const v=t.value;if(AN.dirty){t.value=AN.bienId;ask('<h2>Changer de bien ?</h2><p>Les textes modifiés de ce bien ne sont pas enregistrés et seront perdus.</p>','Changer quand même',true,'Rester').then(ok=>{if(ok){anLoad(v);render()}});return}anLoad(v);render();return}
  if(t.dataset&&t.dataset.an==='proc'){AN.proc=t.checked;AN.dirty=true;anRelegal()}
  if(t.dataset&&t.dataset.ansite){const b=byId('biens',AN.bienId);if(!b)return;const a=Object.assign({},b.annonce||{});a.sites=Object.assign({},a.sites||{});if(t.checked)a.sites[t.dataset.ansite]=today();else delete a.sites[t.dataset.ansite];put('biens',b.id,{annonce:a},{log:false}).then(()=>toast(t.checked?'Publication notée':'Publication retirée')).catch(()=>{})}});
async function anAction(ds){
  if(ds.ancopy){const v=AN[ds.ancopy]||'';try{await navigator.clipboard.writeText(v);toast('Copié')}catch(_){toast('Copie refusée : sélectionnez le texte et copiez-le')}return true}
  if(ds.anregen){const b=byId('biens',AN.bienId);if(!b)return true;if(AN.dirty||(b.annonce&&b.annonce.texte)){if(!await ask('<h2>Régénérer les textes ?</h2><p>Les textes actuels (portails et Le Bon Coin) seront remplacés par une nouvelle version construite depuis la fiche du bien.</p>','Régénérer',false,'Annuler'))return true}
    AN.titre=anTitre(b);AN.texte=anTexte(b);AN.lbcTitre=anLbcTitre(b);AN.lbcTexte=anLbcTexte(b);AN.dirty=true;render();return true}
  if(ds.ansave){const b=byId('biens',AN.bienId);if(!b)return true;const a=Object.assign({},b.annonce||{},{adr:AN.adr,rep:AN.rep,titre:AN.titre,texte:AN.texte,lbcTitre:AN.lbcTitre,lbcTexte:AN.lbcTexte,lots:AN.lots,eMin:AN.eMin,eMax:AN.eMax,eAnnee:AN.eAnnee,proc:AN.proc,maj:today()});
    try{await put('biens',b.id,{annonce:a});AN.dirty=false;toast('Textes enregistrés sur la fiche du bien')}catch(_){}return true}
  return false}

/* ---------- statistiques ---------- */
function period(){const p=ui.stat.p,t=today();if(p==='mois')return[t.slice(0,8)+'01',t];if(p==='trim')return[addDays(-90),t];if(p==='annee')return[t.slice(0,4)+'-01-01',t];if(p==='12m')return[addDays(-365),t];return['0000','9999']}

const G3SITE={'3Gimmobilier':'3G','3Gimmobilier MiniSite':'Mini-site','API Site Perso':'lacabane-immo.com','LeBonCoin API':'Leboncoin','Bien ici':"Bien'ici",'Tous Voisins / Alentoor':'Alentoor','Seloger':'SeLoger','ParuVendu':'ParuVendu','Listglobally':'Listglobally','Ouest France':'Ouest-France','Explorimmo':'Explorimmo (Figaro)','Superimmo':'Superimmo','Octissimmo':'Octissimmo'};
function diffSites(b){const g=b.g3diff||{};const own=g[b.agent];const all=new Set();Object.values(g).forEach(a=>(a||[]).forEach(x=>all.add(x)));return{known:!!own,list:[...all].map(x=>G3SITE[x]||x)}}
function vuesBiens(){const t=today();
  const B=S.biens.filter(mine).filter(b=>SUIVI_VENDEUR.includes(b.statut)||n(b.g3vues)||S.posts.some(p=>p.bienId===b.id));
  const rows=B.map(b=>{const P=S.posts.filter(p=>p.bienId===b.id);const rs=P.reduce((s,p)=>s+n(p.vues),0);const d=n(b.g3vues);const tot=d+rs;
    const j=b.dateEnLigne?Math.max(1,Math.round((Date.parse(t)-Date.parse(b.dateEnLigne))/864e5)):0;
    const H=b.g3vuesHist||{};const ks=Object.keys(H).sort();let prog='';if(ks.length>1){const a=H[ks[ks.length-2]],z=H[ks[ks.length-1]];if(z>a)prog='+'+nf.format(z-a)+' depuis le '+dfr(ks[ks.length-2])}
    return{b,d,rs,tot,j,prog,ig:P.filter(p=>p.reseau==='Instagram').reduce((s,p)=>s+n(p.vues),0),fb:P.filter(p=>p.reseau==='Facebook').reduce((s,p)=>s+n(p.vues),0)}}).sort((x,y)=>y.tot-x.tot);
  const T={d:0,rs:0,tot:0};rows.forEach(r=>{T.d+=r.d;T.rs+=r.rs;T.tot+=r.tot});
  const maj=S.biens.map(b=>b.g3vuesMaj).filter(Boolean).sort().pop();const mx=Math.max(1,...rows.map(r=>r.tot));
  return`<div class="card" style="margin-bottom:22px"><h3>Vues des annonces par bien</h3>
   <p class="sub" style="margin:-4px 0 10px">Sites de diffusion : nombre de visites relevé dans 3G (Passerelles)${maj?', le '+dfr(maj):''}. Réseaux sociaux : vues Instagram et Facebook des publications du bien.</p>
   <div class="kpis" style="margin-bottom:12px"><div class="kpi"><b>${nf.format(T.d)}</b><span>Vues sites de diffusion</span></div><div class="kpi"><b>${nf.format(T.rs)}</b><span>Vues réseaux sociaux</span></div><div class="kpi"><b>${nf.format(T.tot)}</b><span>Total</span></div></div>
   <div class="scroll"><table class="stack"><thead><tr><th>Bien</th><th class="num">Sites de diffusion</th><th class="num">Réseaux sociaux</th><th class="num">Total</th><th class="num">Vues / jour</th><th>Diffusé sur</th></tr></thead><tbody>
   ${rows.map(r=>`<tr data-open="biens" data-id="${esc(r.b.id)}"><td>${bTag(r.b.id)}${r.b.statut!=='En commercialisation'?` <span class="sub">· ${esc(r.b.statut)}</span>`:''}</td><td class="num">${r.d?nf.format(r.d):'<span class="sub">–</span>'}${r.prog?`<div class="sub" style="color:#2e7d32">${esc(r.prog)}</div>`:''}</td><td class="num">${r.rs?nf.format(r.rs):'<span class="sub">–</span>'}${r.rs?`<div class="sub">${r.ig?'Insta '+nf.format(r.ig):''}${r.ig&&r.fb?' · ':''}${r.fb?'FB '+nf.format(r.fb):''}</div>`:''}</td><td class="num"><b>${nf.format(r.tot)}</b></td><td class="num">${r.j&&r.d?String(Math.round(r.d/r.j*10)/10).replace('.',','):'–'}</td><td style="min-width:200px">${(()=>{const d=diffSites(r.b);return d.list.length?`<div class="sub" style="margin-bottom:3px"><b>${d.list.length}</b> site${d.list.length>1?'s':''}${d.known?'':` · <span class="late">diffusion de ${esc(r.b.agent||'l\'agent')} à relever</span>`}</div><div style="display:flex;flex-wrap:wrap;gap:3px">${d.list.map(x=>`<span class="tag" style="font-size:11px">${esc(x)}</span>`).join('')}</div>`:'<span class="sub">–</span>'})()}<div class="meter" style="margin:6px 0 0"><i style="width:${r.tot/mx*100}%"></i></div></td></tr>`).join('')||'<tr><td colspan="6" class="sub">Aucune donnée.</td></tr>'}
   </tbody>${rows.length?`<tfoot><tr><td><b>Total</b></td><td class="num"><b>${nf.format(T.d)}</b></td><td class="num"><b>${nf.format(T.rs)}</b></td><td class="num"><b>${nf.format(T.tot)}</b></td><td></td><td></td></tr></tfoot>`:''}</table></div>
   <p class="sub" style="margin-top:8px">« Vues / jour » : visites sur les sites de diffusion divisées par le nombre de jours en ligne. Un bien très vu mais sans visite ni offre mérite souvent un point prix avec le vendeur.</p></div>`}
function vStatistiques(){
  const[a,b]=period();const inP=d=>d&&d>=a&&d<=b;
  const T=S.transactions.filter(mine),Es=S.estimations.filter(mine),M=S.mandats.filter(mine),V=S.visites.filter(mine);
  const estR=Es.filter(e=>EST_STATUTS.indexOf(e.statut)>=2&&e.statut!=='Sans suite'&&inP(e.dateRdv||e.creeLe));
  const mand=M.filter(m=>inP(m.dateSignature));
  const vend=T.filter(x=>x.etape==='Vente réalisée'&&inP(x.dateActe||x.dateSignature));
  const offres=T.filter(x=>inP(x.dateOffre));
  const taux=estR.length?Math.round(mand.length/estR.length*100):0;
  const delais=vend.map(x=>{const m=S.mandats.find(z=>z.bienId===x.bienId);const bi=byId('biens',x.bienId);const st=(m&&(m.dateDebut||m.dateSignature))||(bi&&bi.dateEnLigne);const en=x.dateCompromis||x.dateActe;return st&&en?ecart(st,en):null}).filter(v=>v!=null&&v>=0);
  const delai=delais.length?Math.round(delais.reduce((s,v)=>s+v,0)/delais.length):null;
  const prixMoy=vend.filter(x=>n(x.prixAccepte)).length?Math.round(vend.reduce((s,x)=>s+n(x.prixAccepte),0)/vend.filter(x=>n(x.prixAccepte)).length):0;
  const AFs=affaires().filter(a=>a.etat==='Vendu'&&agOk(a.agent));const ca=AFs.filter(a=>inP(a.date)).reduce((s,a)=>s+a.net,0);
  const y=new Date().getFullYear();const months=[...Array(12)].map((_,i)=>{const d=new Date();d.setMonth(d.getMonth()-11+i,1);return ymd(d).slice(0,7)});
  const caM=months.map(m=>AFs.filter(a=>String(a.date).startsWith(m)).reduce((s,a)=>s+a.net,0));const mx=Math.max(1,...caM);
  const caY=AFs.filter(a=>String(a.date).startsWith(String(y))).reduce((s,a)=>s+a.net,0);
  const parAg=AG.map(g=>[g,affaires().filter(a=>a.etat==='Vendu'&&a.agent===g&&inP(a.date)).reduce((s,a)=>s+a.net,0)]);const mxA=Math.max(1,...parAg.map(x=>x[1]));
  const vpb={};V.filter(v=>inP(v.date)).forEach(v=>vpb[v.bienId]=(vpb[v.bienId]||0)+1);const vtop=Object.entries(vpb).sort((p,q)=>q[1]-p[1]).slice(0,8);const mxV=Math.max(1,...vtop.map(x=>x[1]));
  const fun=[['Estimations réalisées',estR.length],['Mandats signés',mand.length],['Offres reçues',offres.length],['Ventes réalisées',vend.length]];const mxF=Math.max(1,...fun.map(x=>x[1]));
  const sel=`<select id="statP" style="width:auto" aria-label="Période">${[['mois','Ce mois-ci'],['trim','3 derniers mois'],['annee','Année en cours'],['12m','12 derniers mois'],['tout','Depuis le début']].map(([k,l])=>`<option value="${k}" ${ui.stat.p===k?'selected':''}>${l}</option>`).join('')}</select>`;
  return pageHead('Statistiques','Calculées automatiquement à partir des données du CRM'+(ui.agent!=='Tout'?' · '+esc(ui.agent):' · Manon et Nathalie')+'.',sel)
  +vuesBiens()+`<div style="margin-bottom:22px">${objCard()}</div>`+`<div class="kpis">${[['Estimations',estR.length],['Mandats signés',mand.length],['Taux de transformation',taux+' %'],['Biens vendus',vend.length],['Délai moyen de vente',delai!=null?delai+' j':'–'],['Offres reçues',offres.length],['Prix moyen de vente',prixMoy?eur(prixMoy):'–'],['CA net de la période',eur(ca)],['CA net annuel '+y,eur(caY)]].map(x=>`<div class="kpi"><b>${x[1]}</b><span>${x[0]}</span></div>`).join('')}</div>
  <div class="grid g2">
   <div class="card"><h3>Chiffre d'affaires net mensuel (12 mois)</h3><div class="cols">${caM.map((v,i)=>`<div title="${esc(months[i])} : ${eur(v)}"><i style="height:${v/mx*100}%"></i>${MOIS[+months[i].slice(5)-1]}</div>`).join('')}</div></div>
   <div class="card"><h3>De l'estimation à la vente</h3><div class="bars">${fun.map(([l,v])=>`<div class="r"><span>${l}</span><i style="width:${v/mxF*100}%"></i><span class="num">${v}</span></div>`).join('')}</div><p class="sub">Taux de transformation estimation → mandat : <b>${taux} %</b></p></div>
   <div class="card"><h3>Commission nette par agent</h3><div class="bars">${parAg.map(([g,v])=>`<div class="r"><span>${g}</span><i style="width:${v/mxA*100}%"></i><span class="num">${eur(v)}</span></div>`).join('')}</div></div>
   <div class="card"><h3>Visites par bien</h3>${vtop.length?`<div class="bars">${vtop.map(([id,v])=>`<div class="r"><span title="${esc(lbl('biens',id))}" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${bTag(id)}</span><i style="width:${v/mxV*100}%"></i><span class="num">${v}</span></div>`).join('')}</div>`:'<div class="sub">Aucune visite sur la période.</div>'}</div>
  </div>`}

/* ---------- finances ---------- */
function ik(cv,d){const b=BAREME[Math.min(7,Math.max(3,Math.round(cv)))]||BAREME[5];const t=d<=5000?b[0]:d<=20000?b[1]:b[2];return d*t[0]+t[1]}
const MOIS_LONG=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
const perLbl=(y,m)=>m?MOIS_LONG[+m-1]+' '+y:y;
function finAgent(g,y,m){const per=m?y+'-'+m:y,pl=perLbl(y,m);
  const r=rg(g),reel=r.regime==='reel',A=affaires().filter(a=>a.agent===g);
  const encY=A.filter(a=>a.etat==='Vendu'&&String(a.date).startsWith(y)),encL=encY.filter(a=>String(a.date).startsWith(per)),sum=(L,k)=>L.reduce((s,a)=>s+a[k],0),netY=sum(encY,'net');
  const hon=sum(encL,'hon'),p3=sum(encL,'p3'),net=sum(encL,'net');
  const comp=sum(A.filter(a=>a.etat==='Compromis'),'net'),offre=sum(A.filter(a=>a.etat==='Sous offre'),'net'),sansDate=A.filter(a=>a.etat==='Vendu'&&!a.date).length;
  const tv=n(r.tauxTva)||20,ht=reel?r2(net/(1+tv/100)):net,tvaC=reel?r2(net-ht):0;
  const mois=Array(12).fill(0);encY.forEach(a=>{const m=+String(a.date).slice(5,7);if(m)mois[m-1]+=reel?a.net/(1+tv/100):a.net});const mm=Math.max(1,...mois);
  const dep=S.depenses.filter(d=>d.agent===g&&String(d.date).startsWith(per)),depT=dep.reduce((s,d)=>s+n(d.montant),0);
  const km=S.trajets.filter(x=>x.agent===g&&String(x.date).startsWith(per)).reduce((s,x)=>s+n(x.km)*(x.ar?2:1),0),ikT=ik(n(r.cv),km);
  const K=(v,l,cls='')=>`<div class="kpi ${cls}"><b>${v}</b><span>${l}</span></div>`;
  const kp=[K(eur(hon),'Honoraires encaissés'),K('− '+eur(p3),`Part 3G Immo (${String(r.part3g).replace('.',',')} %)`),K(eur(net),'Commission nette'+(reel?' (TTC)':''))];
  if(reel)kp.push(K(eur(ht),'CA HT'),K(eur(tvaC),`TVA collectée (${tv} %)`),K(eur(depT+ikT),'Charges déductibles'),K(eur(ht-depT-ikT),'Résultat estimé avant cotisations'));
  else{const cot=r2(encL.reduce((s2,a)=>s2+a.net*tauxAt(g,a.date)/100,0));const ac=acreOn(g,m?per+'-28':y+'-01-01');kp.push(K(eur(cot),`Cotisations Urssaf (${String(r.taux).replace('.',',')} %${ac?' · ACRE −'+n(r.acrePct)+' %':''})`),K(eur(net-cot),'Net après cotisations'),K(eur(depT),'Dépenses'))}

  const pS=netY/n(r.seuil||1)*100,pT=netY/n(r.tva||1)*100,base=reel?netY/(1+tv/100):netY;
  const prev=`<h4 style="margin:4px 0 6px">Prévisionnel (commission nette)</h4><div class="kpis" style="margin:0 0 12px">${K(eur(net),'Encaissé '+esc(pl))}${K(eur(comp),'Sous compromis')}${K(eur(offre),'Sous offre d\'achat')}${K(eur(net+comp+offre),'Total prévisionnel','alert')}</div>`;
  return`<div class="card"><h3>${esc(g)} · ${esc(pl)} <span class="tag">${reel?'EI au réel':'EI micro-entreprise'}</span></h3><h4 style="margin:4px 0 6px">Biens vendus · ${esc(pl)}</h4><div class="kpis" style="margin:0 0 12px">${kp.join('')}</div>${prev}${sansDate?`<p class="sub late">${sansDate} bien(s) vendu(s) sans date de vente : renseignez-la sur la fiche du bien pour les compter dans le bon mois.</p>`:''}
   ${reel?'':`<div class="sub">Plafond micro-entreprise ${esc(y)} : ${eur(netY)} / ${eur(r.seuil)}</div><div class="meter"><i class="${pS>80?'hot':''}" style="width:${Math.min(100,pS)}%"></i></div>
   <div class="sub">Franchise de TVA ${esc(y)} : ${eur(netY)} / ${eur(r.tva)}${pT>=100?' · <span class="late">seuil dépassé</span>':''}</div><div class="meter"><i class="${pT>80?'hot':''}" style="width:${Math.min(100,pT)}%"></i></div>`}
   ${r.objectif?`<div class="sub">Objectif ${esc(y)} : ${eur(base)} / ${eur(r.objectif)}</div><div class="meter"><i style="width:${Math.min(100,base/n(r.objectif)*100)}%"></i></div>`:''}
   <div class="cols" style="height:120px">${mois.map((v,i)=>`<div title="${MOIS[i]} : ${eur(v)}"><i style="height:${v/mm*100}%"></i>${MOIS[i].slice(0,3)}</div>`).join('')}</div>
   <p class="sub" style="margin:12px 0 0">${nf.format(km)} km parcourus · indemnités kilométriques au barème (${esc(r.cv)} CV, barème 2025 indicatif) : <b>${eur(ikT)}</b>. ${reel?'Au réel, elles sont comptées dans les charges déductibles avec les dépenses (montants saisis tels quels).':'En micro-entreprise, les frais ne se déduisent pas : ce suivi sert à comparer avec le régime réel.'}</p>
   <p class="sub" style="margin:6px 0 0">Calcul : honoraires du bien (ou de la vente) × part de l'agent si partagés − part 3G Immo = commission nette.${reel?` CA HT = commission nette ÷ ${String(1+tv/100).replace('.',',')}.`:''} Estimations indicatives, à valider avec votre comptable.</p></div>`}
function finDetail(y,m){const per=m?y+'-'+m:y;const A=affaires().filter(a=>agOk(a.agent)&&(a.etat!=='Vendu'||!a.date||String(a.date).startsWith(per)));
  const ord={Vendu:0,Compromis:1,'Sous offre':2};A.sort((a,b)=>ord[a.etat]-ord[b.etat]||String(b.date).localeCompare(a.date));
  if(!A.length)return`<div class="card" style="margin-bottom:22px"><h3>Détail par bien</h3><div class="sub">Aucun bien vendu, sous compromis ou sous offre. Les montants viennent des honoraires de chaque bien (ou de la vente associée).</div></div>`;
  return`<div class="card" style="margin-bottom:22px"><h3>Détail par bien <span class="sub" style="font:500 13px Montserrat">vendus · ${esc(perLbl(y,m))}, sous compromis et sous offre</span></h3><div class="scroll"><table><thead><tr><th>Bien</th><th>État</th><th class="num">Date</th><th>Agent</th><th class="num">Honoraires</th><th class="num">Part 3G</th><th class="num">Net</th></tr></thead><tbody>
   ${A.map(a=>`<tr data-open="biens" data-id="${esc(a.bienId)}" tabindex="0"><td>${esc(lbl('biens',a.bienId)||'—')}</td><td>${tag(a.etat==='Vendu'?'Vendu':a.etat==='Compromis'?'Compromis signé':'Sous offre')}</td><td class="num">${dfr(a.date)}</td><td><span class="ag">${av(a.agent,'sm')} ${esc(a.agent)}${a.partage?` <span class="sub">(${a.pct} %)</span>`:''}</span></td><td class="num">${eur(a.hon)}${a.partage?`<div class="sub">sur ${eur(a.honTot)}</div>`:''}</td><td class="num">${eur(a.p3)} <span class="sub">${String(a.pc).replace('.',',')} %</span></td><td class="num"><b>${eur(a.net)}</b></td></tr>`).join('')}</tbody></table></div>
   ${A.some(a=>!a.honTot)?'<p class="sub late" style="margin-top:8px">Certains biens n\'ont pas d\'honoraires renseignés : complétez-les sur la fiche du bien.</p>':''}</div>`}
function finHisto(){const A=affaires().filter(a=>a.etat==='Vendu'&&a.date&&agOk(a.agent));
  const ys=[...new Set(A.map(a=>a.date.slice(0,4)))].sort().reverse();
  if(!ys.length)return'';const cell=(y,m)=>A.filter(a=>a.date.startsWith(m?y+'-'+m:y));
  const mm=[...Array(12)].map((_,i)=>pad(i+1));
  return`<div class="card" style="margin-bottom:22px"><h3>Ventes par année et par mois <span class="sub" style="font:500 13px Montserrat">commission nette${ui.agent!=='Tout'?' · '+esc(ui.agent):' · Manon et Nathalie'} · cliquez sur un mois pour le détail</span></h3><div class="scroll"><table><thead><tr><th>Année</th>${mm.map(m=>`<th class="num">${MOIS[+m-1]}</th>`).join('')}<th class="num">Total</th></tr></thead><tbody>
   ${ys.map(y=>`<tr><td><b>${y}</b></td>${mm.map(m=>{const L=cell(y,m),v=L.reduce((s,a)=>s+a.net,0),on=ui.fin.y===y&&ui.fin.m===m;return`<td class="num" ${L.length?`data-finper="${y}|${m}" style="cursor:pointer;${on?'background:var(--sky,#e8eef7);font-weight:700':''}" title="${L.length} vente(s) en ${MOIS_LONG[+m-1]} ${y}"`:''}>${L.length?eur(v)+`<div class="sub">${L.length} vente${L.length>1?'s':''}</div>`:'<span class="sub">–</span>'}</td>`}).join('')}<td class="num" data-finper="${y}|" style="cursor:pointer"><b>${eur(cell(y,'').reduce((s,a)=>s+a.net,0))}</b><div class="sub">${cell(y,'').length} vente(s)</div></td></tr>`).join('')}</tbody></table></div></div>`}

function finAVenir(ags){const t0=today().slice(0,7);const M=[];for(let i=0;i<12;i++){const d=new Date(+t0.slice(0,4),+t0.slice(5,7)-1+i,1);M.push(d.getFullYear()+'-'+pad(d.getMonth()+1))}
  const A=affaires().filter(a=>ags.includes(a.agent)&&a.etat!=='Vendu').map(a=>{const t=a.trId?byId('transactions',a.trId):null;const pv=(byId('biens',a.bienId)||{}).promesse||{};const acte=(t&&(t.dateActe||t.dateSignature))||pv.dateActe||'';const r=rg(a.agent);const reel=r.regime==='reel';
    return Object.assign({},a,{acte,apres:reel?a.net:r2(a.net*(1-tauxAt(a.agent,acte||today())/100)),reel})});
  const byM={};A.forEach(a=>{const k=a.acte?a.acte.slice(0,7):'';(byM[k]=byM[k]||[]).push(a)});
  const passe=A.filter(a=>a.acte&&a.acte.slice(0,7)<t0),sans=byM['']||[];
  const tot=k=>(byM[k]||[]).reduce((s,a)=>s+a.net,0),totA=k=>(byM[k]||[]).reduce((s,a)=>s+a.apres,0);
  const mx=Math.max(1,...M.map(tot));const anyReel=ags.some(g=>rg(g).regime==='reel');
  const line=a=>`<div class="avl" data-open="${a.trId?'transactions':'biens'}" data-id="${esc(a.trId||a.bienId)}" style="cursor:pointer">${bTag(a.bienId)}<span class="sub">${esc(a.etat)}${ags.length>1?' · '+esc(a.agent):''}${a.partage?' · partagé '+a.pct+' %':''}</span><b>${eur(a.net)}</b></div>`;
  const rows=M.map(k=>{const L=byM[k]||[];const[yy,mm]=k.split('-');return`<div class="avm ${L.length?'':'vide'}"><div class="avh"><b style="text-transform:capitalize">${MOIS_LONG[+mm-1]} ${yy}</b><span class="avbar"><i style="width:${tot(k)/mx*100}%"></i></span><span class="avt"><b>${L.length?eur(tot(k)):'–'}</b>${L.length&&!anyReel?`<span class="sub">${eur(totA(k))} après cotisations</span>`:''}</span></div>${L.map(line).join('')}</div>`}).join('');
  const T12=M.reduce((s,k)=>s+tot(k),0),T12a=M.reduce((s,k)=>s+totA(k),0);
  return`<div class="card" style="margin-bottom:22px"><h3>À toucher dans les mois à venir</h3><p class="sub" style="margin:-4px 0 10px">Commission nette (après la part 3G Immo) des ventes en cours, placée au mois de la <b>date de l'acte</b>${anyReel?'':' ; « après cotisations » retire aussi les cotisations Urssaf de votre taux'+(ags.some(g=>rg(g).acreFin)?' (ACRE déduite jusqu\'au '+ags.filter(g=>rg(g).acreFin).map(g=>dfr(rg(g).acreFin)+(ags.length>1?' pour '+g:'')).join(', ')+')':'')}. Les biens sous offre sont des affaires pas encore sûres.</p>
   <div class="kpis" style="margin-bottom:12px"><div class="kpi"><b>${eur(T12)}</b><span>Sur les 12 prochains mois</span></div>${anyReel?'':`<div class="kpi"><b>${eur(T12a)}</b><span>Après cotisations</span></div>`}<div class="kpi"><b>${eur(A.filter(a=>a.etat==='Compromis'&&a.acte).reduce((s,a)=>s+a.net,0))}</b><span>Dont sous compromis</span></div><div class="kpi ${sans.length?'alert':''}"><b>${sans.length}</b><span>Vente${sans.length>1?'s':''} sans date d'acte</span></div></div>
   ${rows}
   ${passe.length?`<div class="avm"><div class="avh"><b class="late">Date d'acte dépassée</b><span class="avbar"></span><span class="avt"><b>${eur(passe.reduce((s,a)=>s+a.net,0))}</b></span></div>${passe.map(line).join('')}<p class="sub">Acte signé ? Passez le bien en « Vendu » ou indiquez la date réelle dans la vente.</p></div>`:''}
   ${sans.length?`<div class="avm"><div class="avh"><b class="late">Sans date d'acte</b><span class="avbar"></span><span class="avt"><b>${eur(sans.reduce((s,a)=>s+a.net,0))}</b></span></div>${sans.map(line).join('')}<p class="sub">Indiquez la date de l'acte (onglet Notaires → « Compléter la vente ») pour la placer dans le bon mois.</p></div>`:''}</div>`}
function vFinances(){
  const y=ui.fin.y,m=ui.fin.m||'';const ys=new Set([y,String(new Date().getFullYear())]);affaires().forEach(a=>{if(a.date)ys.add(a.date.slice(0,4))});
  const ags=ui.agent==='Tout'?AG:[ui.agent];const tab=ui.fin.tab;
  return pageHead('Finances','Calculé à partir des biens vendus, sous compromis et sous offre : honoraires, part 3G Immo, commission nette, charges, dépenses et kilomètres.',`<select id="finY" style="width:auto" aria-label="Année">${[...ys].sort().reverse().map(v=>`<option ${v===y?'selected':''}>${esc(v)}</option>`).join('')}</select> <select id="finM" style="width:auto" aria-label="Mois"><option value="">Toute l'année</option>${MOIS_LONG.map((l,i)=>`<option value="${pad(i+1)}" ${pad(i+1)===m?'selected':''}>${l}</option>`).join('')}</select>${canWrite?` <button class="ghost" data-oldsale="1">+ Ancienne vente</button>`:''}`)
   +`${finAVenir(ags)}<div class="grid g2" style="margin-bottom:22px">${ags.map(g=>finAgent(g,y,m)).join('')}</div>${finHisto()}${finDetail(y,m)}${recoCard()}
   <div class="filters">${tab==='trajets'&&canWrite?'<button class="ghost sm" data-kmag="1">Calculer depuis l\'agenda</button>':''}<div class="seg">${[['depenses','Dépenses'],['trajets','Kilomètres']].map(([k,l])=>`<button data-ftab="${k}" aria-pressed="${tab===k}">${l}</button>`).join('')}</div><span style="flex:1"></span>${addBtn(tab)}</div>`+listBlock(tab)}

/* ---------- paramètres ---------- */
function vParametres(){
  const me=meAgent();
  const regs=AG.map(g=>{const r=rg(g),dis=canWrite?'':'disabled',reel=r.regime==='reel';
    const txt=(k,l,cls='')=>`<label class="${cls}">${l}<input name="${k}" value="${esc(r[k]||'')}" ${dis}></label>`;
    const num=(k,l,cls='')=>`<label class="${cls}" ${cls==='rm'&&reel||cls==='rr'&&!reel?'hidden':''}>${l}<input type="number" step="any" name="${k}" value="${esc(r[k])}" ${dis}></label>`;
    return`<div class="card"><h3>Réglages · ${g}</h3><div class="form" data-reg="${g}">
     <label>Statut fiscal<select name="regime" ${dis}><option value="micro" ${reel?'':'selected'}>EI micro-entreprise</option><option value="reel" ${reel?'selected':''}>EI au réel</option></select></label>
     ${num('part3g','Part reversée au réseau 3G Immo (%)')}
     ${num('seuil','Plafond micro-entreprise (€)','rm')}${num('tva','Seuil franchise TVA (€)','rm')}${num('taux','Taux de cotisations Urssaf (%)','rm')}<label class="rm" ${reel?'hidden':''}>ACRE jusqu'au (date de fin)<input type="date" name="acreFin" value="${esc(r.acreFin||'')}" ${dis}></label>${num('acrePct','Exonération ACRE (% des cotisations)','rm')}${num('tauxTva','Taux de TVA (%)','rr')}
     ${num('cv','Puissance fiscale voiture (CV)')}
     <label class="w" style="margin-top:6px;font-weight:700;color:var(--acc)">Objectifs annuels</label>${num('objectif','Chiffre d\'affaires net (€)')}${num('objMandats','Nombre de mandats')}${num('objVentes','Nombre de ventes')}${num('objEstimations','Nombre d\'estimations')}
     <label class="w" style="margin-top:6px;font-weight:700;color:var(--acc)">Signature (mails, courriers, messages)</label>${txt('sigNom','Prénom et nom')}${txt('sigTel','Téléphone')}${txt('sigEmail','E-mail')}
     <label class="w" style="margin-top:6px;font-weight:700;color:var(--acc)">Avis clients</label>${txt('lienGoogle','Lien Google (laisser un avis)','w')}${txt('lienImmodvisor','Lien Immodvisor','w')}
     <label class="w" style="margin-top:6px;font-weight:700;color:var(--acc)">Kilomètres</label>${txt('depart','Adresse de départ : votre domicile (privée, sert au calcul des kilomètres)','w')}
     <label class="w">Mention légale (bons de visite)<textarea name="mention" ${dis}>${esc(r.mention)}</textarea></label></div>${canWrite?`<button class="ghost sm" style="margin-top:10px" data-savereg="${g}">Enregistrer</button>`:''}</div>`}).join('');
  const counts=COLS.filter(c=>c!=='activite').map(c=>`${E[c].title} : ${S[c].length}`).join(' · ');
  return pageHead('Paramètres','Profil, accès, imports et exports, données personnelles.')
  +(window.__webParams?window.__webParams():'')+`<div class="card" style="margin-bottom:16px"><h3>Réglages communs</h3><div class="form" data-com="1"><label>Coût de rénovation au m² (€ TTC)<input type="number" name="renoM2" value="${esc(COM().renoM2)}" ${canWrite?'':'disabled'}></label><label>Commission de recommandation par défaut (plafond, €)<input type="number" name="recoPlafond" value="${esc(COM().recoPlafond)}" ${canWrite?'':'disabled'}></label></div>${canWrite?'<button class="ghost sm" style="margin-top:10px" data-savecom="1">Enregistrer</button>':''}</div>`+`<div class="card" style="margin-bottom:16px"><h3>Sauvegardes automatiques ${canWrite?'<button class="more" data-bknow="1">Sauvegarder maintenant</button>':''}${window.__WEB?'':' <button class="more" data-zipexp="1">Exporter tout pour la web app (ZIP)</button>'}</h3><p class="sub">Une copie complète des données est faite chaque jour à l'ouverture du CRM et conservée 30 jours. Téléchargez-la en JSON si besoin.</p><div class="list" id="bkList"><div class="sub">Chargement…</div></div></div>`+`<div class="grid g2">
   ${window.__WEB?'':`<div class="card"><h3>Mon profil</h3><p class="sub">Chaque personne se connecte avec son propre compte Claude (mot de passe ou Google, double authentification possible). Indiquez qui vous êtes pour signer vos actions.</p>
    <div class="seg" style="width:max-content">${AG.map(g=>`<button data-iam="${g}" aria-pressed="${me===g}">${av(g,'sm')}Je suis ${g}</button>`).join('')}</div>
    <p class="sub" style="margin-top:14px"><b>Accès de Nathalie :</b> partagez l'outil depuis le menu Partager de claude.ai, au niveau <b>Contributeur</b> (fiches et fichiers) ou <b>Éditeur</b>. Les personnes sans accès ne voient aucune donnée.</p></div>`}
   <div class="card"><h3>Google</h3><p class="sub">Demandes du site (Gmail) : <span id="webStatus">${esc(webStatus||(mcp?'en attente':'indisponible ici'))}</span></p>${mcp&&canWrite?'<button class="ghost sm" data-web="1">Vérifier Gmail maintenant</button>':''}<p class="sub">Google Agenda : les rendez-vous, visites et estimations cochés « Ajouter à mon Google Agenda » y sont créés, et vos événements Google s'affichent dans l'Agenda.</p></div>
   <div class="card"><h3>Importer des contacts et des biens</h3><p class="sub"><b>Contacts du téléphone :</b> exportez une fiche vCard (.vcf) depuis l'app Contacts du Mac (sélectionnez tout, puis Fichier → Exporter → Exporter la vCard) ou depuis iCloud.com, puis « Importer des contacts ».</p><p class="sub">Excel : fichier .xlsx ou .csv avec une ligne d'en-têtes (Nom, Prénom, Téléphone, E-mail, Adresse, Code postal, Ville, Catégorie, Origine… / pour les biens : Adresse, Ville, Type, Prix, Surface, Pièces…). Les doublons sont ignorés.</p>${canWrite?`<div class="acts"><button class="ghost" data-imp="contacts">${ico('up')} Importer des contacts</button><button class="ghost" data-imp="biens">${ico('up')} Importer des biens</button>${window.__gContacts?`<button class="ghost" data-gimp="1">${ico('up')} Importer depuis Google Contacts</button>`:''}</div>`:''}</div>
   <div class="card"><h3>Exporter et sauvegarder</h3><p class="sub">${esc(counts)}</p><div class="acts"><button class="ghost" data-xlsall="1">${ico('xls')} Tout exporter en Excel</button><button class="ghost" data-backup="1">Sauvegarde complète (JSON)</button></div></div>
   <div class="card"><h3>Données personnelles (RGPD)</h3><p class="sub">${window.__WEB?'Les données sont hébergées chez Supabase (base privée) et accessibles uniquement aux comptes autorisés de Manon et Nathalie.':'Les données sont hébergées par Anthropic (claude.ai) et accessibles uniquement aux comptes autorisés.'} Depuis une fiche contact : <b>Exporter ses données</b> (droit d'accès) ou <b>Supprimer</b> (droit à l'effacement). Pensez à supprimer les prospects sans échange depuis 3 ans.</p>${(()=>{const old=S.contacts.filter(c=>String(c.categorie||'').startsWith('Prospect')&&String(c.dernierContact||c.creeLe||'')<addDays(-1095)&&(c.dernierContact||c.creeLe));return old.length?`<p class="late">${old.length} prospect${old.length>1?'s':''} sans échange depuis plus de 3 ans.</p>`:'<p class="sub">Aucun prospect inactif depuis plus de 3 ans.</p>'})()}</div>
   ${window.__WEB?`<div class="card"><h3>Installer l'application</h3><p class="sub">Sur ordinateur (Chrome ou Edge) : icône « Installer » dans la barre d'adresse. Sur iPhone : Safari → Partager → « Sur l'écran d'accueil ». Le CRM s'ouvre alors comme une application, avec son icône.</p></div>`:''}${window.__WEB?'':`<div class="card"><h3>Application de bureau</h3><p class="sub">Depuis l'application Claude pour ordinateur, installez le CRM avec sa propre fenêtre et son icône.</p>${desk&&desk.window?'<p class="sub">Vous utilisez déjà l\'application de bureau.</p><button class="ghost sm" data-notif="1">Activer les rappels en notification</button>':desk&&desk.install?'<button class="ghost sm" data-install="1">Installer sur le bureau</button>':'<p class="sub">Disponible dans l\'application Claude pour ordinateur.</p>'}</div>`}
   ${regs}</div>`}
/* =========================================================
   6. Rendu, événements, import/export, Google, démarrage
   ========================================================= */
let webStatus='';
function render(){
  renderNav();
  if(!loaded)return;
  const p=page(),v=$('#view');
  const act=document.activeElement,qa=act&&act.dataset?act.dataset.q:null,pos=qa&&act.selectionStart;
  const warn=!db?'<div class="banner"><span class="g">Base de données indisponible dans cette vue : ouvrez le CRM depuis claude.ai en étant connectée. Les saisies ne seraient pas enregistrées.</span></div>':(!canWrite?'<div class="banner i"><span class="g">Accès en lecture seule.</span></div>':'');
  const html={tableau:vTableau,contacts:()=>vList('contacts','Contacts','Vendeurs, acquéreurs, prospects, anciens clients et partenaires.',{imp:1,top:dupBanner('contacts')}),
   biens:()=>vList('biens','Biens immobiliers','Portefeuille complet, du bien à estimer au bien vendu.',{imp:1,top:g3Banner(),btn:canWrite&&S.biens.some(b=>!b.cadastre&&b.adresse)?`<button class="ghost" data-cad="all">Rechercher les cadastres manquants</button>`:''}),
   vendeurs:vVendeurs,pige:vPige,croisements:vCroisements,
   acquereurs:()=>vList('recherches','Prospects acquéreurs','Recherches en cours et rapprochement automatique avec les biens.',{top:newMatchesCard()}),
   estimations:()=>vList('estimations','Estimations','De la demande à l\'avis de valeur et au mandat.'),mandats:vMandats,
   visites:vVisites,ventes:vVentes,agenda:vAgenda,taches:vTaches,documents:vDocuments,prospection:vProspectionReg,partenaires:vPartenaires,argumentaires:vArgumentaires,
   statistiques:vStatistiques,finances:vFinances,repartition:vRepartition,parametres:vParametres,reseaux:vReseaux,avis:vAvis,plans:vPlans,annonces:vAnnonces,notaires:vNotaires}[p]();
  v.innerHTML=warn+html;
  if(qa){const e=v.querySelector(`[data-q="${qa}"]`);if(e){e.focus();try{e.setSelectionRange(pos,pos)}catch(_){}}}
  if(p==='reseaux')drawRS();
  if(p==='plans')planMount();
  if(p==='agenda')tgMount();
  if(p==='parametres')backupCard();
  mobileChrome(p);
  deskBadge()}
let rrT=null;function rerender(){clearTimeout(rrT);rrT=setTimeout(()=>{const busy=$('#modal').classList.contains('on')||(page()==='reseaux'&&document.activeElement&&document.activeElement.closest&&document.activeElement.closest('#rsPanel'))||(page()==='plans'&&(plDrag||(document.activeElement&&document.activeElement.closest&&document.activeElement.closest('.plside'))));if(!busy)render();refreshRec()},60)}
function remindBanner(){const r=dueSoon();return r.length?`<div class="banner"><span class="g"><b>Bientôt :</b> ${r.map(e=>`${esc(e.heure)} ${esc(e.title)}`).join(' · ')}</span></div>`:''}

/* ---------- rappels et notifications ---------- */
function dueSoon(){const now=new Date(),t=today();
  return eventsBetween(t,addDays(1)).filter(e=>e.heure&&e.kind!=='g'&&(!meAgent()||!e.agent||e.agent===meAgent())).filter(e=>{const st=new Date(e.date+'T'+e.heure+':00');const r=e.col==='rdv'?(byId('rdv',e.id)||{}).rappel:'1 h avant';const m=r==='15 min avant'?15:r==='La veille'?1440:r==='Aucun'?-1:60;const diff=(st-now)/60000;return m>0&&diff>0&&diff<=m})}
let notifOK=false;
function checkReminders(){
  let seen={};try{seen=JSON.parse(localStorage.getItem('lc_notif')||'{}')}catch(_){}
  for(const e of dueSoon()){const k=e.col+e.id+e.date+e.heure;if(seen[k])continue;seen[k]=1;
    toast('Rappel : '+e.heure+' · '+e.title,8000);
    if(desk&&desk.notification&&notifOK)desk.notification.show({body:'Rappel '+e.heure+' : '+e.title}).catch(()=>{})}
  try{localStorage.setItem('lc_notif',JSON.stringify(seen))}catch(_){}}


/* ---------- jours ouvrés, rappels de visite, bon de visite ---------- */
function paques(y){const a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),mo=Math.floor((h+l-7*m+114)/31),da=((h+l-7*m+114)%31)+1;return y+'-'+pad(mo)+'-'+pad(da)}
const feriesCache={};
function feries(y){if(feriesCache[y])return feriesCache[y];const p=paques(y);return feriesCache[y]=new Set(['01-01','05-01','05-08','07-14','08-15','11-01','11-11','12-25'].map(x=>y+'-'+x).concat([addTo(p,1),addTo(p,39),addTo(p,50)]))}
const ouvre=d=>{const w=new Date(d+'T12:00:00').getDay();return w!==0&&w!==6&&!feries(+d.slice(0,4)).has(d)};
function joursOuvres(d,k){let x=d,n=0;const s=k<0?-1:1;while(n<Math.abs(k)){x=addTo(x,s);if(ouvre(x))n++}return x}
function rdvCommeVisite(r){return r?{id:'r'+r.id,date:r.date,heure:r.heure,bienId:r.bienId,acquereurId:r.acquereurId,vendeurId:r.vendeurId,type:r.type,agent:r.agent,adresseBien:r.lieu}:null}
function visiteDeTache(tid){if(/^rprev-/.test(tid))return rdvCommeVisite(byId('rdv',tid.slice(6)));return byId('visites',tid.slice(6))}
async function rdvVendTask(r){if(!canWrite||!r||!r.date||!/visite/i.test(r.type||'')||r.date<today())return;const v=rdvCommeVisite(r);const b=byId('biens',r.bienId)||{};const vend=r.vendeurId||(b.vendeurs||[])[0]||'';
  let d=addTo(r.date,-2);if(d<today())d=today();const t={titre:`Prévenir ${vend?lbl('contacts',vend):'le vendeur'} : ${String(r.type).toLowerCase()} le ${dfr(r.date)}${r.heure?' à '+r.heure:''}`,echeance:d,priorite:'Haute',contactId:vend,bienId:r.bienId||'',agent:r.agent||defAgent(),description:`Prévenir le propriétaire de la ${String(r.type).toLowerCase()} du ${dfr(r.date)}. Ouvrez cette tâche puis « Message au vendeur ».`};
  const o=byId('taches','rprev-'+r.id);if(o&&o.echeance===t.echeance&&o.titre===t.titre)return;if(!o||o.echeance!==t.echeance)t.statut='À faire';try{await put('taches','rprev-'+r.id,t,{log:false})}catch(_){}}
async function visitTasks(id,v){
  if(!v||!v.date||!canWrite)return;
  const b=byId('biens',v.bienId)||{},bl=lbl('biens',v.bienId)||'le bien',acq=lbl('contacts',v.acquereurId)||'l\'acquéreur';
  const vend=(b.vendeurs||[])[0]||'',vn=vend?lbl('contacts',vend):'le propriétaire';
  const hr=v.heure?' à '+v.heure:'';
  let dPrev=addTo(v.date,-2);if(dPrev<today())dPrev=today();
  const dRet=joursOuvres(v.date,4);
  const items=[['vprev-'+id,{titre:`Prévenir ${vn} : visite le ${dfr(v.date)}${hr}`,echeance:dPrev,priorite:'Haute',contactId:vend,bienId:v.bienId||'',agent:v.agent||defAgent(),description:`Prévenir le propriétaire de la ${String(v.type||'visite').toLowerCase()} de ${bl} le ${dfr(v.date)}${hr} avec ${acq}. Ouvrez cette tâche puis « Message au vendeur ».`}],
   ['vveil-'+id,{titre:`Envoyer la confirmation de visite à ${acq}`,echeance:(()=>{let d=addTo(v.date,-1);return d<today()?today():d})(),priorite:'Haute',contactId:v.acquereurId||'',bienId:v.bienId||'',agent:v.agent||defAgent(),description:`Envoyer à ${acq} le message de confirmation de la visite de ${bl} le ${dfr(v.date)}${hr}. Ouvrez cette tâche puis « Ouvrir le message ».`}],
   ['vret-'+id,{titre:`Retour visite ${acq} – ${bl}`,echeance:dRet,priorite:'Normale',contactId:v.acquereurId||'',bienId:v.bienId||'',agent:v.agent||defAgent(),description:`1. Appeler ${acq} pour son retour sur la visite du ${dfr(v.date)}.\n2. Faire le compte rendu à ${vn}.`}]];
  if(String(id).startsWith('rv-')){const k=items.findIndex(x=>x[0]==='vprev-'+id);if(k>=0)items.splice(k,1)}
  const pieceOk=!!(v.pieceRecue||v.pieceNumero);
  if(v.date>=today()){let dP=joursOuvres(v.date,-1);if(dP<today())dP=today();
    items.push(['vpiece-'+id,{titre:`Pièce d'identité à récupérer : ${acq}`,echeance:dP,priorite:'Haute',contactId:v.acquereurId||'',bienId:v.bienId||'',agent:v.agent||defAgent(),description:`Demander à ${acq} une copie de sa pièce d'identité avant la visite de ${bl} le ${dfr(v.date)}${hr} (nécessaire pour le bon de visite). Cochez « Pièce d'identité reçue » sur la visite une fois reçue.`}])}
  const pt=byId('taches','vpiece-'+id);
  if(pieceOk){if(pt&&pt.statut!=='Terminé'){try{await put('taches','vpiece-'+id,{statut:'Terminé'},{log:false})}catch(_){}}items.splice(items.findIndex(x=>x[0]==='vpiece-'+id)>>>0,1)}
  for(const[tid,t]of items){const old=byId('taches',tid);if(old&&old.echeance===t.echeance&&old.titre===t.titre)continue;if(!old||old.echeance!==t.echeance)t.statut='À faire';try{await put('taches',tid,t,{log:false})}catch(_){}}}
const JOURS_L=['dimanche','lundi','mardi','mercredi','jeudi','vendredi','samedi'],MOIS_L=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
const dLong=d=>{const x=new Date(d+'T12:00:00'),j=x.getDate();return`${JOURS_L[x.getDay()]} ${j===1?'1er':j} ${MOIS_L[x.getMonth()]}`};
const AG_SIGN={Manon:'Manon MOREL\nLa Cabane Immobilière\n06 44 16 80 54',Nathalie:'Nathalie CHAUDET MOREL\nLa Cabane Immobilière'};
function salut(c){const civ=c.civilite||'';const nom=String(c.nom||'').trim();
  if(civ)return`${civ}${nom?' '+nom:''}`;return nom?`Madame, Monsieur ${nom}`:'Madame, Monsieur'}
function msgVeilleTxt(v){
  const c=byId('contacts',v.acquereurId)||{},b=byId('biens',v.bienId)||{},ag=v.agent||defAgent();
  const quand=v.date===addTo(today(),1)?`demain, ${dLong(v.date)}`:v.date===today()?`aujourd'hui`:`le ${dLong(v.date)}`;
  const t0=String(b.type||'').toLowerCase(),fem=/^(maison|longère|villa|propriété|demeure|chaumière|résidence)/.test(t0);
  const typ=t0?(/^[aeiouyéèh]/.test(t0)?"l'":fem?'la ':'le ')+t0:'le bien';
  const adr=lieuVisite(v);
  const h=v.heure?' à '+String(v.heure).replace(':','h'):'';
  return`Bonjour ${salut(c)},\n\nJe vous confirme notre visite ${quand}${h} pour ${typ}${adr?` situé${fem?'e':''} au ${adr}`:''}.\n\nRendez-vous directement à cette adresse. En cas d'empêchement ou de retard, n'hésitez pas à me prévenir.\n\nÀ très vite,\n${sigTxt(ag)}`}
function msgVendTxt(v){const b=byId('biens',v.bienId)||{},ag=v.agent||defAgent();const vend=byId('contacts',v.vendeurId||(b.vendeurs||[])[0])||{},acq=byId('contacts',v.acquereurId);
  const t0=String(b.type||'bien').toLowerCase(),fem=/^(maison|longère|villa|propriété)/.test(t0);const adr=lieuVisite(v);const h=v.heure?' à '+String(v.heure).replace(':','h'):'';
  const quand=v.date===addTo(today(),1)?`demain, ${dLong(v.date)}`:v.date===today()?`aujourd'hui`:`le ${dLong(v.date)}`;const kind=/contre/i.test(v.type||'')?'une contre-visite':'une visite';
  const qui=acq?` avec ${/^mme|madame/i.test(acq.civilite||'')?'Madame':/^m\.?$|monsieur/i.test(acq.civilite||'')?'Monsieur':''} ${acq.nom||cName(acq)}`.replace(/\s+/g,' '):'';
  return`Bonjour ${salut(vend)},\n\nJe vous informe que j'ai organisé ${kind} de votre ${t0}${adr?` (${adr})`:''} ${quand}${h}${qui}.\n\nMerci de prévoir l'accès au bien (clés, alarme, animaux…). Si ce créneau ne vous convient pas, n'hésitez pas à me prévenir.\n\nBien cordialement,\n${sigTxt(ag)}`}
async function msgVeille(v,taskId,vend){
  if(!v)return toast('Visite introuvable');
  const b0=byId('biens',v.bienId)||{};const c=byId('contacts',vend?(v.vendeurId||(b0.vendeurs||[])[0]):v.acquereurId)||{},tel=String(c.tel||'').replace(/[^\d+]/g,''),wa=tel.replace(/^\+/,'').replace(/^0/,'33');
  window._mv={v,c,tel,wa,taskId,vend};
  await ask(`<h2>${vend?'Prévenir le vendeur':'Confirmation de visite'}</h2>${vend&&!c.id?'<p class="late">Aucun vendeur rattaché au bien : ajoutez-le dans la fiche du bien.</p>':''}<p class="sub">À ${esc(cName(c)||(vend?'le vendeur':'l\'acquéreur'))}${c.tel?' · '+esc(c.tel):''}${c.email?' · '+esc(c.email):''}. Vous pouvez modifier le texte avant l'envoi.</p>
   <textarea id="mvTxt" style="width:100%;min-height:210px;font:inherit;margin-top:8px">${esc(vend?msgVendTxt(v):msgVeilleTxt(v))}</textarea>
   <div class="acts" style="flex-wrap:wrap;gap:8px;margin-top:10px">
    <button class="pri sm" data-mv="sms" ${tel?'':'disabled title="Pas de téléphone sur la fiche"'}>SMS</button>
    <button class="ghost sm" data-mv="wa" ${tel?'':'disabled'}>WhatsApp</button>
    <button class="ghost sm" data-mv="mail" ${c.email?'':'disabled title="Pas d\'e-mail sur la fiche"'}>E-mail</button>
    <button class="ghost sm" data-mv="copy">Copier</button></div>`,'Fermer',false,'');
}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-mv]');if(!b||!window._mv)return;e.stopPropagation();
  const {v,c,tel,wa,taskId,vend}=window._mv,t=$('#mvTxt').value,k=b.dataset.mv;
  if(k==='copy'){try{await navigator.clipboard.writeText(t);toast('Message copié')}catch(_){toast('Copie refusée : sélectionnez le texte')}}
  else{const u=k==='sms'?`sms:${tel}${/iPhone|iPad|Mac/.test(navigator.userAgent)?'&':'?'}body=${encodeURIComponent(t)}`:k==='wa'?`https://wa.me/${wa}?text=${encodeURIComponent(t)}`:`mailto:${encodeURIComponent(c.email)}?subject=${encodeURIComponent(window._mv.subj||((vend?'Visite de votre bien':'Confirmation de votre visite')+(v.date?' le '+dfr(v.date):'')))}&body=${encodeURIComponent(t)}`;
   const a=document.createElement('a');a.href=u;a.target=k==='wa'?'_blank':'_self';a.rel='noopener';document.body.appendChild(a);a.click();a.remove()}
  if(canWrite){const tid=taskId||((vend?'vprev-':'vveil-')+v.id);const tk=byId('taches',tid);if(tk&&tk.statut!=='Terminé'){try{await put('taches',tid,{statut:'Terminé'},{log:false})}catch(_){}}
   if(c.id&&k!=='copy'){try{await put('contacts',c.id,{historique:[...(c.historique||[]),{d:today(),type:k==='mail'?'E-mail':'SMS',txt:window._mv.hist||((vend?'Vendeur prévenu de la visite du ':'Confirmation de visite envoyée (')+dfr(v.date)+(vend?'':')')),par:meAgent()||''}],dernierContact:today()},{log:false})}catch(_){}}}
},true);
async function ensureVisitTasks(){if(!canWrite)return;
  for(const r of S.rdv)if(r.date>=today()&&/visite/i.test(r.type||'')&&!byId('taches','rprev-'+r.id))await rdvVendTask(r);
  for(const v of S.visites){if(v.date&&v.date>=addTo(today(),-3)&&v.date<today()&&v.acquereurId&&!byId('taches','avis-v-'+v.id)){await avisTaskVisite(v.id,v)}if(!v.date||v.date<today())continue;const pOk=!!(v.pieceRecue||v.pieceNumero);
    if(!byId('taches','vveil-'+v.id)||(!pOk&&!byId('taches','vpiece-'+v.id))){await visitTasks(v.id,v);await new Promise(r=>setTimeout(r,80))}}}
async function bonVisite(v){
  let doc;try{doc=await newPdf('portrait')}catch(_){return toast('Module PDF indisponible')}
  const b=byId('biens',v.bienId)||{},m=S.mandats.find(x=>x.bienId===v.bienId)||{},c=byId('contacts',v.acquereurId)||{},ag=v.agent||defAgent(),r=rg(ag);
  const W=182,L=14;let y=18;const line=(t,sz=10.5,st='normal',col=[14,26,49])=>{doc.setFont('helvetica',st);doc.setFontSize(sz);doc.setTextColor(...col);const tt=doc.splitTextToSize(String(t),W);doc.text(tt,L,y);y+=tt.length*sz*0.42+2};
  try{const bl=await (await fetch('logo.png')).blob();const url=await new Promise(res=>{const fr=new FileReader();fr.onload=()=>res(fr.result);fr.readAsDataURL(bl)});doc.addImage(url,'PNG',L,10,38,28.6)}catch(_){}
  doc.setFont('helvetica','bold');doc.setFontSize(20);doc.setTextColor(0,32,84);doc.text('BON DE VISITE',196,24,{align:'right'});
  doc.setFont('helvetica','normal');doc.setFontSize(9);doc.setTextColor(90);doc.text(`${ag==='Nathalie'?'Nathalie CHAUDET MOREL':'Manon MOREL'} · La Cabane Immobilière · Réseau 3G IMMO`,196,31,{align:'right'});
  y=48;const blank=(v2,n2=40)=>v2||'_'.repeat(n2);
  line('LE(S) VISITEUR(S)',11,'bold',[0,32,84]);
  line(`Nom et prénom : ${blank(c.nom?[c.nom,c.prenom].filter(Boolean).join(' '):'')}`);
  if(v.coVisiteurs)line(`Accompagné(e) de : ${v.coVisiteurs}`);
  line(`Adresse : ${blank(v.adresseVisiteur||[c.adresse,c.cp,c.ville].filter(Boolean).join(' '),60)}`);
  line(`Téléphone : ${blank(v.tel||c.tel,20)}      E-mail : ${blank(v.email||c.email,30)}`);
  line(`Pièce d'identité : ${blank(v.pieceType,25)}  n° ${blank(v.pieceNumero,20)}  délivrée le ${v.pieceDate?dfr(v.pieceDate):'____/____/______'}`);
  y+=3;line('LE BIEN VISITÉ',11,'bold',[0,32,84]);
  line(`Référence : ${b.ref||''}${m.numero?'   ·   Mandat n° '+m.numero:''}`);
  line(`${[b.type,b.surface?b.surface+' m²':'',b.pieces?b.pieces+' pièces':''].filter(Boolean).join(' · ')}`);
  line(`Adresse : ${blank([b.adresse!==b.ville?b.adresse:'',b.cp,b.ville].filter(Boolean).join(' '),60)}`);
  line(`Prix de présentation : ${b.prix?nf.format(b.prix).replace(/ | /g,' ')+' € honoraires inclus':'____________ €'}`);
  y+=3;line('DÉCLARATION',11,'bold',[0,32,84]);
  line(`Je soussigné(e) reconnais avoir visité ce jour, le ${v.date?dfr(v.date):'____/____/______'}${v.heure?' à '+v.heure:''}, le bien désigné ci-dessus, qui m'a été présenté par l'intermédiaire de ${ag==='Nathalie'?'Nathalie CHAUDET MOREL':'Manon MOREL'}, agent commercial du réseau 3G IMMO, mandaté par le propriétaire.`);
  line(`Je reconnais que ce bien m'a été présenté pour la première fois par cet intermédiaire. Je m'engage, en cas d'intérêt, à formuler toute offre et à traiter l'acquisition exclusivement par son intermédiaire, et à ne pas entrer en relation directement ou par un tiers avec le propriétaire, pendant toute la durée du mandat et de ses éventuels renouvellements, ainsi que pendant les douze mois suivant son expiration. À défaut, je pourrais être tenu(e) de verser des dommages et intérêts d'un montant au moins égal aux honoraires prévus au mandat.`);
  line(`Les informations recueillies sont utilisées uniquement pour le suivi de ma visite et de mon projet d'achat. Conformément au RGPD, je peux y accéder, les rectifier ou en demander la suppression auprès de l'agent.`,9,'normal',[90,100,120]);
  y+=4;line(`Fait à ____________________________, le ${v.date?dfr(v.date):'____/____/______'}, en deux exemplaires.`);
  y+=6;doc.setFont('helvetica','bold');doc.setFontSize(10);doc.setTextColor(14,26,49);doc.text('Le(s) visiteur(s)',L,y);doc.text("L'agent commercial",120,y);y+=5;
  doc.setFont('helvetica','italic');doc.setFontSize(8.5);doc.setTextColor(110);doc.text('Mention manuscrite « Lu et approuvé » et signature',L,y);doc.text('Signature',120,y);
  doc.setDrawColor(200);doc.rect(L,y+3,90,32);doc.rect(120,y+3,76,32);
  doc.setFont('helvetica','normal');doc.setFontSize(7.5);doc.setTextColor(120);doc.text(doc.splitTextToSize(r.mention||'',182),L,282);
  const fn=`bon-de-visite-${norm(c.nom||'visiteur').replace(/\W+/g,'-')}-${v.date||today()}.pdf`;
  await saveFile(fn,doc.output('blob'))}


/* ---------- réseaux sociaux ---------- */
const RS={bienId:'',src:'',srcName:'',photo:0,texte:'vous présente…',logo:46,grad:true,desc:'',busy:false};
let rsImg=null,rsImgSrc='',rsLogo=null;
function rsSource(){const b=byId('biens',RS.bienId);if(RS.src)return RS.src;const ph=b&&b.photos||[];return ph.length?photoUrl(ph[Math.min(RS.photo,ph.length-1)]):''}
function loadImg(src){return new Promise((ok,ko)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=ko;i.src=src})}
async function drawRS(){
  const cv=$('#rsCanvas');if(!cv)return;const src=rsSource();
  if(!src){cv.width=900;cv.height=1200;const x=cv.getContext('2d');x.fillStyle='#EDF2FA';x.fillRect(0,0,900,1200);x.fillStyle='#5D6A80';x.font='500 34px Montserrat, Arial';x.textAlign='center';x.fillText('Choisissez un bien ou une photo',450,600);return}
  try{if(rsImgSrc!==src){rsImg=await loadImg(src);rsImgSrc=src}if(!rsLogo)rsLogo=await loadImg('logo-blanc.png')}catch(_){return toast('Photo illisible')}
  try{await document.fonts.load('italic 300 40px Montserrat')}catch(_){}
  let W=rsImg.naturalWidth,H=rsImg.naturalHeight;const k=Math.min(1,4000/Math.max(W,H));W=Math.round(W*k);H=Math.round(H*k);
  cv.width=W;cv.height=H;const x=cv.getContext('2d');x.drawImage(rsImg,0,0,W,H);
  if(RS.grad){const g=x.createLinearGradient(0,H*0.45,0,H);g.addColorStop(0,'rgba(0,32,84,0)');g.addColorStop(0.45,'rgba(0,32,84,0.55)');g.addColorStop(1,'rgba(0,32,84,0.95)');x.fillStyle=g;x.fillRect(0,H*0.45,W,H*0.55)}
  const base=Math.min(W,H*0.75);const lw=base*RS.logo/100,lh=lw*rsLogo.naturalHeight/rsLogo.naturalWidth;
  const fs=Math.round(base*0.045);const textH=RS.texte?fs*1.9:0;const bottom=H-base*0.05-textH;
  x.drawImage(rsLogo,(W-lw)/2,bottom-lh,lw,lh);
  if(RS.texte){x.fillStyle='#fff';x.textAlign='center';x.textBaseline='alphabetic';x.font=`italic 300 ${fs}px Montserrat, "Helvetica Neue", Arial, sans-serif`;x.fillText(RS.texte,W/2,bottom+fs*1.45)}}
function vReseaux(){
  const biens=[...S.biens].filter(mine).sort((a,b)=>String(b.creeLe+b.maj).localeCompare(a.creeLe+a.maj));const b=byId('biens',RS.bienId);
  const ph=b&&b.photos||[];
  return pageHead('Réseaux sociaux','Photo de couverture avec votre logo, au format d\'origine, et texte de publication prêt à coller.')
  +`<div class="card" style="margin-bottom:18px"><h3>Mes comptes</h3><div class="acts">${[
     ['Instagram','https://www.instagram.com/lacabane.immobiliere/','#E1306C','<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r="0.8"/>'],
     ['Facebook','https://www.facebook.com/profile.php?id=61595392021521','#1877F2','<path d="M14 8.5h2.5V5H14a3.5 3.5 0 0 0-3.5 3.5V11H8v3.5h2.5V21H14v-6.5h2.5L17 11h-3V9a.5.5 0 0 1 .5-.5z"/>'],
     ['LinkedIn','https://www.linkedin.com/in/morelmanon','#0A66C2','<rect x="3.5" y="3.5" width="17" height="17" rx="2.5"/><path d="M8 10.5V16M8 8v.01M11.5 16v-3.2c0-1.3.9-2.3 2.1-2.3s2 .9 2 2.3V16M11.5 10.5V16"/>']
    ].map(([n,u,c,i])=>`<a class="btn" href="${u}" target="_blank" rel="noopener" data-stop="1" style="border-color:${c};color:${c};font-weight:600"><svg viewBox="0 0 24 24" style="width:18px;height:18px;stroke:currentColor;fill:none;stroke-width:1.6">${i}</svg>${n}</a>`).join('')}</div><p class="sub" style="margin:10px 0 0">Ouvre votre compte dans le navigateur, connecté avec vos identifiants habituels. Préparez l'image et le texte ci-dessous, puis publiez depuis l'application.</p></div>`
  +`<div class="grid g2" id="rsPanel"><div class="card"><h3>1. La photo</h3><div class="form"><label class="w">Bien<select id="rsBien"><option value="">— Choisir un bien —</option>${biens.map(x=>`<option value="${esc(x.id)}" ${x.id===RS.bienId?'selected':''}>${esc(LBL.biens(x))}${x.ville&&!LBL.biens(x).includes(x.ville)?' · '+esc(x.ville):''}</option>`).join('')}</select></label></div>
   ${ph.length&&!RS.src?`<div class="photos" style="margin-top:10px;grid-template-columns:repeat(auto-fill,minmax(80px,1fr))">${ph.map((p,i)=>`<figure><img src="${photoUrl(p)}" alt="Photo ${i+1}" data-rsph="${i}" style="cursor:pointer;outline:${i===RS.photo?'3px solid var(--acc)':'none'};outline-offset:2px"></figure>`).join('')}</div>`:''}
   <div class="acts" style="margin:12px 0"><button class="ghost sm" data-rsfile="1">${ico('up')} Utiliser une autre photo</button>${RS.src?`<button class="ghost sm" data-rsnofile="1">Revenir aux photos du bien</button> <span class="sub">${esc(RS.srcName)}</span>`:''}</div>
   <div class="form"><label>Texte sous le logo<input id="rsTexte" value="${esc(RS.texte)}"></label><label><span>Taille du logo : <span id="rsLogoV">${RS.logo}</span>\u00a0%</span><input id="rsLogo" type="range" min="25" max="70" value="${RS.logo}" style="padding:0;min-height:30px"></label><label class="ck w"><input type="checkbox" id="rsGrad" ${RS.grad?'checked':''}> Dégradé bleu marine en bas de la photo</label></div>
   <canvas id="rsCanvas" style="width:100%;height:auto;border-radius:12px;margin-top:12px;background:var(--soft);display:block"></canvas>
   <div class="acts" style="margin-top:12px"><button class="pri" data-rsdl="1">${ico('up')} Télécharger l'image</button>${b&&assets&&canWrite?'<button class="ghost" data-rssave="1">Ajouter aux photos du bien</button>':''}</div></div>
  <div class="card"><h3>2. Le texte de la publication</h3><p class="sub">Rédigé à partir de la fiche du bien (type, surface, ville, description, prix, DPE, référence, lien vers l'annonce). Relisez-le avant de publier.</p>
   <div class="acts" style="margin-bottom:10px"><button class="pri" data-rsgen="1" ${b?'':'disabled'}>Générer la description</button><button class="ghost" data-rscopy="1">Copier le texte</button>${b&&canWrite?'<button class="ghost" data-rskeep="1">Enregistrer sur la fiche</button>':''}</div>
   <textarea id="rsDesc" style="min-height:460px;font-size:15px;line-height:1.55" placeholder="Choisissez un bien puis « Générer la description ».">${esc(RS.desc)}</textarea><p class="sub" id="rsMsg"></p></div></div>`+rsJournal()}
function rsData(b){
  const ref=String(b.g3mandat||(b.ref||'').replace(/^3G-/,'')||'');
  return{type:b.type,pieces:b.pieces,chambres:b.chambres,surface:b.surface,terrain:b.terrain,ville:b.ville,cp:b.cp,adresse:b.adresse!==b.ville?b.adresse:'',prix:b.prix?nf.format(b.prix).replace(/ /g,' ')+' €':'',dpe:b.dpe,ges:b.ges,
    equipements:(b.equipements||[]).join(', '),charges:b.charges,annee:b.annee,description:String(b.description||'').slice(0,3500),ref,lien:b.g3id?'https://lacabane-immo.com/bien/'+b.g3id:''}}
function rsTemplate(b){const d=rsData(b);const t=(b.type||'Bien')+(b.pieces&&b.type==='Appartement'?' T'+b.pieces:b.pieces?' '+b.pieces+' pièces':'');
  const bul=[d.surface?d.surface+' m²'+(d.terrain?' sur '+nf.format(d.terrain)+' m² de terrain':''):'',b.chambres?b.chambres+' chambre'+(b.chambres>1?'s':''):'',d.equipements].filter(Boolean).map(x=>'🔷 '+x);
  return[`À VENDRE – ${t}${d.ville?' à '+d.ville:''}`,'',`[Accroche à écrire]`,'',...bul,'','Prêt à le découvrir ? Organisons une visite !','',d.ref?'Réf. '+d.ref:'',d.prix,d.dpe?'DPE '+d.dpe:'',d.lien?'\n🔗 Annonce complète via ce lien : '+d.lien:''].filter((x,i,a)=>x!==''||a[i-1]!=='').join('\n').trim()}
const RS_EX=`À VENDRE – Appartement T2 à Pornichet

Au calme d'une petite cour préservée, dans le secteur Saint-Sébastien, ce 2 pièces entièrement refait à neuf n'attend plus que vous.

🔷 21 m² rénovés, terrasse d'environ 7 m²
🔷 Chambre à l'étage avec coin dressing
🔷 Dépendance pour lave-linge et vélos
🔷 Copropriété de 3 lots, sans charges courantes
🔷 Plage de Bonne-Source à moins de 15 min à pied

Idéal pour un investissement locatif, une résidence secondaire ou un premier achat.

Prêt à le découvrir ? Organisons une visite !

Réf. 226136
136 500 €
DPE E

🔗 Annonce complète via ce lien : https://lacabane-immo.com/bien/2000023603`;
let rsSample=null,rsCtl=null;
async function rsGenerate(regen){
  const b=byId('biens',RS.bienId);if(!b)return;const ta=$('#rsDesc'),msg=$('#rsMsg');
  if(!rsSample){RS.desc=rsTemplate(b);ta.value=RS.desc;msg.textContent='Rédaction automatique indisponible ici : modèle à compléter.';return}
  const d=rsData(b);
  const prompt=`Tu écris le texte d'une publication Instagram et Facebook pour La Cabane Immobilière (agent immobilier sur la presqu'île guérandaise).
Reproduis EXACTEMENT la structure et le ton de cet exemple :
---
${RS_EX}
---
Règles :
- Ligne 1 : « À VENDRE – » + type court (ex. « Appartement T2 », « Maison 5 pièces », « Terrain ») + « à » + ville.
- Puis une accroche de 1 à 2 phrases, chaleureuse et concrète (quartier, ambiance, point fort).
- Puis 4 à 5 puces commençant par « 🔷 », courtes (une ligne chacune), avec les vrais atouts du bien.
- Puis une phrase « Idéal pour … » adaptée au bien.
- Puis « Prêt à le découvrir ? Organisons une visite ! »
- Puis sur des lignes séparées : « Réf. ${d.ref||'…'} », le prix, « DPE … ».
- ${d.lien?'Termine par « 🔗 Annonce complète via ce lien : '+d.lien+' »':'Pas de ligne de lien.'}
- Simple, efficace et percutant. N'invente AUCUNE information absente des données (pas de distance, de quartier ou d'équipement non mentionnés). Pas de hashtags, pas de guillemets autour du texte, pas d'introduction : réponds uniquement avec le texte de la publication.
Données du bien (JSON) :
${JSON.stringify(d)}`;
  rsCtl&&rsCtl.abort();rsCtl=new AbortController();msg.textContent='Rédaction en cours…';ta.value='';
  try{const r=await rsSample(prompt,{signal:rsCtl.signal,cache:regen?false:undefined,onText:({text})=>{ta.value=text;RS.desc=text}});RS.desc=r.text.trim();ta.value=RS.desc;msg.textContent='Texte prêt : relisez-le, modifiez-le si besoin, puis copiez-le.'}
  catch(e){if(e&&e.code==='cancelled')return;if(e&&e.text){ta.value=e.text;RS.desc=e.text}
    if(e&&['not_granted','sampling_disabled','capability_disabled','not_declared'].includes(e.code)){rsSample=null;RS.desc=rsTemplate(b);ta.value=RS.desc;msg.textContent='Rédaction automatique non autorisée : modèle à compléter.'}
    else msg.textContent=e&&e.code==='rate_limited'?'Trop de demandes : réessayez dans un moment.':'La rédaction a échoué, réessayez.'}}

/* ---------- bureau ---------- */
let lastBadge=null;
function deskBadge(){if(!desk||!desk.app)return;const k=urgentCount();const v=k?String(k):'';if(v!==lastBadge){lastBadge=v;desk.app.dock.setBadge(v).catch(()=>{})}}
async function deskInit(){
  try{desk=await window.claude.use('desktop')}catch(_){desk=null}
  if(!desk)return;
  if(desk.app&&desk.window){try{await desk.window.show()}catch(_){}try{await desk.window.place({anchor:'center',width:Math.min(1440,(screen.availWidth||1440)-80),height:Math.min(920,(screen.availHeight||920)-80)})}catch(_){}
try{const bl=await (await fetch('icon.png')).blob();const url=await new Promise(r=>{const fr=new FileReader();fr.onload=()=>r(fr.result);fr.readAsDataURL(bl)});desk.app.dock.setIcon(url).catch(()=>{})}catch(_){}deskBadge();try{notifOK=(await desk.permissions.state('notifications'))==='granted'}catch(_){}return}
  try{if(desk.install&&(await desk.install.state())==='available'){const b=$('#instBtn');b.hidden=false;b.onclick=installApp}}catch(_){}}
async function installApp(){try{const r=await desk.install.request();if(r==='installed'){$('#instBtn').hidden=true;toast('Application installée sur votre ordinateur')}else if(r==='failed')toast('Installation impossible pour le moment')}catch(_){toast('Installation impossible pour le moment')}}

/* ---------- bibliothèques (Excel, PDF) ---------- */
const libs={};
function loadLib(src){if(libs[src])return libs[src];libs[src]=new Promise((ok,ko)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>{delete libs[src];ko(new Error('lib'))};document.head.appendChild(s)});return libs[src]}
const XLSX_URL='https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js',JSPDF_URL='https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js',AUTOT_URL='https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.8.2/jspdf.plugin.autotable.min.js';
async function saveFile(filename,data){if(!downloads){toast('Téléchargement indisponible dans cette vue');return}try{await downloads.save({filename,data});}catch(e){if(e&&e.code==='declined')return;toast(e&&e.code==='host_unavailable'?'Ouvrez le CRM sur un ordinateur pour enregistrer ce fichier.':'Téléchargement impossible')}}
const plain=v=>Array.isArray(v)?v.join(', '):typeof v==='boolean'?(v?'oui':''):v??'';
function exportRows(c,rows){const fs=E[c].fields.filter(f=>f.t!=='sep').flatMap(f=>f.t==='jauge2'?[F(f.k1,'Budget minimum (€)','number'),F(f.k2,'Budget maximum (€)','number')]:[f]);return[fs.map(f=>f.l),...rows.map(r=>fs.map(f=>f.t==='ref'?lbl(f.o,r[f.k]):f.t==='refs'?(r[f.k]||[]).map(x=>lbl(f.o,x)).join(', '):f.t==='date'?dfr(r[f.k]):plain(r[f.k])))]}
async function exportXLS(c){try{await loadLib(XLSX_URL)}catch(_){return toast('Module Excel indisponible')}const wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,XLSX.utils.aoa_to_sheet(exportRows(c,rowsOf(c))),E[c].title.slice(0,31));await saveFile(`la-cabane-${c}-${today()}.xlsx`,new Blob([XLSX.write(wb,{type:'array',bookType:'xlsx'})]))}
async function exportAll(){try{await loadLib(XLSX_URL)}catch(_){return toast('Module Excel indisponible')}const wb=XLSX.utils.book_new();for(const c of Object.keys(E))XLSX.utils.book_append_sheet(wb,XLSX.utils.aoa_to_sheet(exportRows(c,S[c])),E[c].title.slice(0,31));await saveFile(`la-cabane-crm-${today()}.xlsx`,new Blob([XLSX.write(wb,{type:'array',bookType:'xlsx'})]))}
const strip=h=>{const d=document.createElement('div');d.innerHTML=h;return(d.textContent||'').replace(/\s+/g,' ').trim()};
async function newPdf(o='landscape'){await loadLib(JSPDF_URL);await loadLib(AUTOT_URL);const doc=new window.jspdf.jsPDF({orientation:o,unit:'mm',format:'a4'});return doc}
async function exportPDF(c){let doc;try{doc=await newPdf()}catch(_){return toast('Module PDF indisponible')}
  const L=LIST[c],rows=rowsOf(c);doc.setFont('helvetica','bold');doc.setFontSize(16);doc.setTextColor(0,32,84);doc.text('La Cabane Immobilière · '+E[c].title,14,16);doc.setFont('helvetica','normal');doc.setFontSize(9);doc.setTextColor(90);doc.text('Export du '+dfr(today())+' · '+rows.length+' ligne(s)',14,22);
  doc.autoTable({startY:27,head:[L.cols.map(k=>k[0])],body:rows.map(r=>L.cols.map(k=>strip(k[1](r)))),styles:{fontSize:8.5,cellPadding:2},headStyles:{fillColor:[0,32,84],textColor:255},alternateRowStyles:{fillColor:[240,244,250]}});
  await saveFile(`la-cabane-${c}-${today()}.pdf`,doc.output('blob'))}
async function fichePDF(b){let doc;try{doc=await newPdf('portrait')}catch(_){return toast('Module PDF indisponible')}
  const nv=[184,32,84];doc.setFillColor(0,32,84);doc.rect(0,0,210,28,'F');doc.setTextColor(255);doc.setFont('times','bold');doc.setFontSize(20);doc.text('La Cabane Immobilière',14,17);doc.setFontSize(10);doc.setFont('helvetica','normal');doc.text('Réf. '+(b.ref||''),196,17,{align:'right'});
  let y=38;doc.setTextColor(0,32,84);doc.setFont('times','bold');doc.setFontSize(18);doc.text(doc.splitTextToSize([b.type,b.ville].filter(Boolean).join(' · ')||'Bien immobilier',180),14,y);y+=8;
  doc.setFontSize(15);doc.text(b.prix?nf.format(b.prix).replace(/ | /g,' ')+' €':'',14,y);y+=6;doc.setFont('helvetica','normal');doc.setFontSize(10);doc.setTextColor(80);doc.text([b.adresse,b.cp,b.ville].filter(Boolean).join(', '),14,y);y+=6;
  if(b.photos&&b.photos[0]){try{const bl=await (await fetch(photoUrl(b.photos[0]))).blob();const url=await new Promise(r=>{const fr=new FileReader();fr.onload=()=>r(fr.result);fr.readAsDataURL(bl)});const im=new Image();await new Promise(r=>{im.onload=r;im.onerror=r;im.src=url});const w=182,h=Math.min(110,w*im.height/Math.max(1,im.width));doc.addImage(url,bl.type.includes('png')?'PNG':'JPEG',14,y,w,h);y+=h+6}catch(_){}}
  const rows=[['Surface habitable',b.surface?b.surface+' m²':''],['Terrain',b.terrain?b.terrain+' m²':''],['Pièces / chambres',[b.pieces,b.chambres].filter(Boolean).join(' / ')],['Salles de bains',b.sdb],['Année de construction',b.annee],['DPE / GES',[b.dpe,b.ges].filter(Boolean).join(' / ')],['Taxe foncière',b.taxeFonciere?b.taxeFonciere+' €':''],['Charges de copropriété',b.charges?b.charges+' €/an':''],['Prestations',(b.equipements||[]).join(', ')],['Honoraires',b.honoraires?nf.format(b.honoraires).replace(/ | /g,' ')+' €':'']].filter(r=>r[1]);
  {const t=travaux(b);if(t&&!t.manque){rows.push(['Budget travaux estimé',eur(t.budget).replace(/ | /g,' ')+' ('+t.coef+' %)']);if(t.total)rows.push(['Prix total (F.A.I. + notaire + travaux)',eur(t.total).replace(/ | /g,' ')])}}
  doc.autoTable({startY:y,body:rows.filter(r=>r[1]),theme:'plain',styles:{fontSize:10,cellPadding:1.6},columnStyles:{0:{textColor:[90,100,120],cellWidth:55},1:{textColor:[14,26,49]}}});y=doc.lastAutoTable.finalY+6;
  if(b.description){doc.setTextColor(14,26,49);doc.setFontSize(10.5);const t=doc.splitTextToSize(b.description,182);doc.text(t,14,y)}
  doc.setFontSize(8);doc.setTextColor(120);doc.text(sigLines(b.agent).join(' · '),105,286,{align:'center'});doc.setFontSize(6);doc.text(doc.splitTextToSize(rg(b.agent||defAgent()).mention||'',180),105,290,{align:'center'});
  await saveFile(`fiche-${(b.ref||'bien').toLowerCase()}.pdf`,doc.output('blob'))}

/* ---------- import Excel ---------- */
const MAPS={contacts:{prenom:['prenom','prénom','first name'],suffixe:['suffixe','suffix'],nom:['nom','name','nom de famille','last name'],tel:['telephone','téléphone','tel','tél','portable','mobile','phone'],email:['email','e-mail','mail','courriel'],adresse:['adresse','adresse postale','address'],cp:['code postal','cp','zip'],ville:['ville','commune','city'],categorie:['categorie','catégorie','type'],origine:['origine','source'],notes:['notes','commentaire','commentaires','remarques']},
 biens:{adresse:['adresse','adresse du bien'],cp:['code postal','cp'],ville:['ville','commune'],type:['type','type de bien'],prix:['prix','prix de vente'],surface:['surface','surface habitable'],terrain:['terrain','surface terrain'],pieces:['pieces','pièces'],chambres:['chambres'],dpe:['dpe'],statut:['statut'],description:['description']}};
async function importFile(c,file){
  try{await loadLib(XLSX_URL)}catch(_){return toast('Module Excel indisponible')}
  let rows;try{const wb=XLSX.read(await file.arrayBuffer(),{type:'array'});rows=XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]],{defval:''})}catch(_){return toast('Fichier illisible')}
  const map=MAPS[c],recs=[];
  for(const row of rows){const o={};for(const[h,v]of Object.entries(row)){const k=Object.keys(map).find(k2=>map[k2].includes(norm(h).replace(/[:.]/g,'')));if(k&&String(v).trim()!=='')o[k]=['prix','surface','terrain','pieces','chambres'].includes(k)?(+String(v).replace(/[^\d.,]/g,'').replace(',','.')||''):String(v).trim()}
    if(c==='contacts'&&!o.nom&&!o.prenom)continue;if(c==='biens'&&!o.adresse&&!o.ville)continue;
    if(c==='contacts'){if(!o.nom&&o.prenom){o.nom=o.prenom;o.prenom=''}if(!CAT_CONTACT.includes(o.categorie))o.categorie=o.categorie?(CAT_CONTACT.find(x=>norm(x).startsWith(norm(o.categorie)))||'Prospect vendeur'):'Prospect vendeur'}
    if(c==='biens'){if(!TYPES_BIEN.includes(o.type))o.type=TYPES_BIEN.find(x=>norm(x)===norm(o.type))||'Autre';if(!STATUTS_BIEN.includes(o.statut))o.statut='À estimer'}
    recs.push(o)}
  const isDup=o=>c==='contacts'?S.contacts.some(x=>(telN(o.tel).length>=9&&telN(x.tel)===telN(o.tel))||(o.email&&norm(x.email)===norm(o.email))||norm(x.prenom+' '+x.nom)===norm((o.prenom||'')+' '+o.nom)):S.biens.some(x=>norm(x.adresse)+'|'+norm(x.ville)===norm(o.adresse)+'|'+norm(o.ville));
  const fresh=[],seen=new Set();for(const o of recs){const k=JSON.stringify([telN(o.tel),norm(o.email),norm(o.nom),norm(o.adresse),norm(o.ville)]);if(!isDup(o)&&!seen.has(k)){seen.add(k);fresh.push(o)}}
  if(!recs.length)return ask(`<h2>Aucune ligne reconnue</h2><p>Vérifiez que la première ligne contient des en-têtes comme ${esc(Object.values(map).map(v=>v[0]).slice(0,6).join(', '))}.</p>`,'OK',false,'');
  if(!(await ask(`<h2>Importer ${fresh.length} ${c==='contacts'?'contact':'bien'}${fresh.length>1?'s':''} ?</h2><p>${recs.length} ligne${recs.length>1?'s':''} lue${recs.length>1?'s':''}, ${recs.length-fresh.length} doublon${recs.length-fresh.length>1?'s':''} ignoré${recs.length-fresh.length>1?'s':''}.</p>`,'Importer')))return;
  let k=0;for(const o of fresh){o.agent=o.agent||defAgent();if(c==='biens')o.ref=nextRefFrom(k);try{await put(c,null,o,{log:false});k++}catch(_){break}await new Promise(r=>setTimeout(r,60))}
  logAct('a importé',c,'',k+' '+E[c].title.toLowerCase());toast(k+' élément'+(k>1?'s':'')+' importé'+(k>1?'s':''))}
function nextRefFrom(i){const base=nextRef();const m=base.match(/(\d+)$/);return base.replace(/\d+$/,String(+m[1]+i).padStart(3,'0'))}


/* ---------- contacts du téléphone (vCard) ---------- */
function parseVcf(txt){
  const out=[];const unfold=String(txt).replace(/\r\n/g,'\n').replace(/\n[ \t]/g,'');
  const dec=v=>v.replace(/\\n/gi,'\n').replace(/\\,/g,',').replace(/\;/g,';').replace(/\\\\/g,'\\').trim();
  const qp=v=>{try{return decodeURIComponent(v.replace(/=\n/g,'').replace(/=([0-9A-F]{2})/gi,'%$1'))}catch(_){return v}};
  for(const card of unfold.split(/BEGIN:VCARD/i).slice(1)){
    const o={};const tels=[],mails=[];
    for(const line of card.split('\n')){const i=line.indexOf(':');if(i<0)continue;let key=line.slice(0,i),val=line.slice(i+1);
      const name=key.split(';')[0].replace(/^item\d+\./i,'').toUpperCase();if(/QUOTED-PRINTABLE/i.test(key))val=qp(val);
      if(name==='N'){const p2=val.split(';');o.nom=dec(p2[0]||'');o.prenom=dec(p2[1]||'');if(p2[4])o.suffixe=dec(p2[4])}
      else if(name==='FN')o.fn=dec(val);
      else if(name==='TEL')tels.push({v:dec(val).replace(/^tel:/i,''),m:/CELL|MOBILE|iPhone/i.test(key)});
      else if(name==='EMAIL')mails.push(dec(val));
      else if(name==='ADR'&&!o.adresse){const a=val.split(';').map(dec);o.adresse=[a[1],a[2]].filter(Boolean).join(' ').replace(/\n/g,', ');o.ville=a[3]||'';o.cp=a[5]||''}
      else if(name==='NOTE')o.notes=dec(val);
      else if(name==='ORG')o.org=dec(val.replace(/;+$/,''))}
    if(!o.nom&&!o.prenom&&o.fn){const ps=o.fn.split(/\s+/);o.prenom=ps.length>1?ps[0]:'';o.nom=ps.length>1?ps.slice(1).join(' '):ps[0]}
    if(!o.nom&&!o.prenom&&o.org)o.nom=o.org;
    if(!o.nom&&o.prenom){o.nom=o.prenom;o.prenom=''}
    if(!o.nom)continue;
    const t=tels.find(x=>x.m)||tels[0];if(t)o.tel=t.v;if(mails[0])o.email=mails[0];
    if(o.org&&o.org!==o.nom)o.notes=[o.org,o.notes].filter(Boolean).join('\n');
    delete o.fn;delete o.org;out.push(o)}
  return out}
async function importVcf(file){
  let recs;try{recs=parseVcf(await file.text())}catch(_){return toast('Fichier illisible')}
  if(!recs.length)return ask('<h2>Aucun contact trouvé</h2><p>Le fichier ne contient pas de fiche vCard lisible.</p>','OK',false,'');
  return importRecs(recs,'du téléphone')}
async function importGoogle(){
  if(!window.__gContacts)return toast('Disponible dans la web app');
  let r;toast('Lecture de Google Contacts…');
  try{r=await window.__gContacts()}catch(e){return ask('<h2>Google Contacts indisponible</h2><p>'+(e&&e.code==='no_client'?'La connexion Google n\'est pas encore configurée (Paramètres → Web app).':'Connectez votre compte Google (Paramètres → Web app → Se connecter à Google), puis réessayez.')+'</p>','OK',false,'')}
  const ppl=r.people||[];if(!ppl.length)return ask('<h2>Aucun contact Google</h2><p>Votre carnet Google Contacts est vide.</p>','OK',false,'');
  const grs=(r.groups||[]).filter(g=>g.groupType==='USER_CONTACT_GROUP'&&g.memberCount);
  let grp='';
  if(grs.length){const ok=await ask(`<h2>Importer depuis Google Contacts</h2><p>${ppl.length} contacts dans votre carnet Google. Pour ne pas importer vos contacts personnels, vous pouvez choisir un libellé.</p>
    <label class="form" style="display:block"><span class="sub">Contacts à importer</span><select id="gGrp"><option value="">Tous les contacts (${ppl.length})</option>${grs.map(g=>`<option value="${esc(g.resourceName)}">Libellé « ${esc(g.formattedName||g.name)} » (${g.memberCount})</option>`).join('')}</select></label>`,'Continuer',false,'Annuler');
    if(!ok)return;grp=($('#gGrp')||{}).value||''}
  const v=a=>(a&&a[0])||{};
  const recs=ppl.filter(p=>!grp||(p.memberships||[]).some(m=>m.contactGroupMembership&&m.contactGroupMembership.contactGroupResourceName===grp)).map(p=>{
    const n=v(p.names),ad=v(p.addresses),org=v(p.organizations),tels=p.phoneNumbers||[];
    const t=tels.find(x=>/mobile/i.test(x.type||''))||tels[0];
    const o={nom:n.familyName||'',prenom:n.givenName||'',suffixe:n.honorificSuffix||'',tel:t?t.value:'',email:v(p.emailAddresses).value||'',
      adresse:[ad.streetAddress,ad.extendedAddress].filter(Boolean).join(' '),cp:ad.postalCode||'',ville:ad.city||'',notes:[org.name,v(p.biographies).value].filter(Boolean).join('\n')};
    if(!o.nom&&!o.prenom&&n.displayName){const ps=n.displayName.split(/\s+/);o.prenom=ps.length>1?ps[0]:'';o.nom=ps.length>1?ps.slice(1).join(' '):ps[0]}
    if(!o.nom&&!o.prenom&&org.name)o.nom=org.name;if(!o.nom&&o.prenom){o.nom=o.prenom;o.prenom=''}
    for(const k of Object.keys(o))if(!o[k])delete o[k];return o}).filter(o=>o.nom);
  if(!recs.length)return ask('<h2>Aucun contact à importer</h2><p>Aucun contact avec un nom dans cette sélection.</p>','OK',false,'');
  return importRecs(recs,'de Google Contacts')}
async function importRecs(recs,src){
  const findDup=o=>S.contacts.find(x=>(telN(o.tel).length>=9&&telN(x.tel)===telN(o.tel))||(o.email&&norm(x.email)===norm(o.email))||norm((x.prenom||'')+' '+x.nom)===norm((o.prenom||'')+' '+o.nom));const isDup=o=>!!findDup(o);
  const upd=recs.map(o=>[findDup(o),o]).filter(([x,o])=>x&&o.suffixe&&x.suffixe!==o.suffixe);
  const seen=new Set();const fresh=recs.filter(o=>{const k=norm((o.prenom||'')+' '+o.nom)+'|'+telN(o.tel);if(isDup(o)||seen.has(k))return false;seen.add(k);return true});
  const ok=await ask(`<h2>Importer ${fresh.length} contact${fresh.length>1?'s':''} ${src} ?</h2><p>${recs.length} fiche${recs.length>1?'s':''} lue${recs.length>1?'s':''}, ${recs.length-fresh.length} déjà dans le CRM ou en double.</p>
    <label class="form" style="display:block"><span class="sub">Catégorie à leur donner</span><select id="impCat">${CAT_CONTACT.map(c=>`<option ${c==='Prospect vendeur'?'selected':''}>${esc(c)}</option>`).join('')}</select></label>
    <p class="sub">Vous pourrez changer la catégorie de chaque contact ensuite.</p>${upd.length?`<p class="sub">Le suffixe de ${upd.length} contact${upd.length>1?'s':''} déjà présent${upd.length>1?'s':''} sera aussi mis à jour.</p>`:''}`,fresh.length||upd.length?'Importer':'OK',false,fresh.length||upd.length?'Annuler':'');
  const cat=($('#impCat')||{}).value||'Prospect vendeur';
  if(!ok||!(fresh.length||upd.length))return;
  let k=0;toast('Import en cours…');
  for(const[x,o]of upd){try{await put('contacts',x.id,{suffixe:o.suffixe},{log:false})}catch(_){}await new Promise(r=>setTimeout(r,60))}
  for(const o of fresh){o.categorie=cat;o.origine='Apport (réseau perso)';o.agent=defAgent();try{await put('contacts',null,o,{log:false});k++}catch(_){break}await new Promise(r=>setTimeout(r,60))}
  logAct('a importé','contacts','',k+' contacts '+src);toast(k+' contact'+(k>1?'s':'')+' importé'+(k>1?'s':'')+(upd.length?', '+upd.length+' suffixe'+(upd.length>1?'s':'')+' mis à jour':''))}
function vcardOf(c){
  const e=v=>String(v||'').replace(/\\/g,'\\\\').replace(/\n/g,'\\n').replace(/,/g,'\\,').replace(/;/g,'\;');
  return['BEGIN:VCARD','VERSION:3.0',`N:${e(c.nom)};${e(c.prenom)};;;${e(c.suffixe)}`,`FN:${e(cName(c))}`,c.tel?`TEL;TYPE=CELL:${String(c.tel).replace(/[^\d+]/g,'')}`:'',c.email?`EMAIL:${e(c.email)}`:'',c.adresse||c.ville?`ADR;TYPE=HOME:;;${e(c.adresse)};${e(c.ville)};;${e(c.cp)};France`:'',c.categorie?`NOTE:${e(c.categorie+' – La Cabane Immobilière')}`:'','END:VCARD'].filter(Boolean).join('\r\n')}
const QR_URL='https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js';
async function showQr(c){
  const vc=vcardOf(c);let img='';
  try{await loadLib(QR_URL);const q=window.qrcode(0,'M');q.addData(unescape(encodeURIComponent(vc)),'Byte');q.make();img=q.createDataURL(6,2)}catch(_){}
  await ask(`<h2>Ajouter ${esc(cName(c))} à mon téléphone</h2>${img?`<p>Ouvrez l'appareil photo de l'iPhone et visez ce code, puis touchez la notification et « Créer un contact ».</p><img src="${img}" alt="QR code du contact" style="display:block;margin:12px auto;width:240px;height:240px;image-rendering:pixelated;background:#fff;padding:8px;border-radius:10px">`:'<p>Le QR code n\'a pas pu être généré ici.</p>'}<p class="sub">Vous êtes sur le téléphone ? Utilisez « Copier la fiche » puis collez-la dans Notes ou un message.</p><button class="ghost sm" id="vcCopy">Copier la fiche</button>`,'Fermer',false,'');
}
document.addEventListener('click',async e=>{if(e.target.id==='vcCopy'&&D){const c=byId('contacts',D.id);try{await navigator.clipboard.writeText([cName(c),c.tel,c.email,[c.adresse,c.cp,c.ville].filter(Boolean).join(' ')].filter(Boolean).join('\n'));toast('Fiche copiée')}catch(_){toast('Copie refusée')}}});

/* ---------- fichiers (photos, documents) ---------- */
function pickFiles(accept,multiple){return new Promise(res=>{const inp=$('#fileIn');inp.value='';inp.accept=accept;inp.multiple=!!multiple;inp.onchange=()=>res([...inp.files]);inp.click()})}
const upErr=e=>({too_large:'Fichier trop lourd (20 Mo maximum).',unsupported_type:'Format non accepté : déposez un PDF ou une image (convertissez les fichiers Word en PDF).',quota_or_state:'Espace de stockage plein.',rate_limited:'Trop d\'envois d\'un coup, réessayez dans un instant.'}[e&&e.code]||'Envoi impossible.');
async function uploadPhotos(){if(!D||D.c!=='biens'||!assets)return;const files=await pickFiles('image/jpeg,image/png,image/webp',true);if(!files.length)return;
  const ids=[];toast('Envoi de '+files.length+' photo'+(files.length>1?'s':'')+'…');
  for(const f of files){try{const r=await assets.upload(f,{type:['image/jpeg','image/png','image/webp'].includes(f.type)?f.type:'image/jpeg'});ids.push(r.id)}catch(e){toast(upErr(e))}}
  if(ids.length){const b=byId('biens',D.id);await put('biens',D.id,{photos:[...(b.photos||[]),...ids]},{log:false});toast(ids.length+' photo'+(ids.length>1?'s ajoutées':' ajoutée'))}}
async function uploadDoc(preset){if(!assets)return;const files=await pickFiles('application/pdf,image/*,text/plain,text/csv',true);if(!files.length)return;const cat=($('#upCat')||{}).value||'Autre';
  for(const f of files){const ext=(f.name.split('.').pop()||'').toLowerCase();const type=f.type||({pdf:'application/pdf',jpg:'image/jpeg',jpeg:'image/jpeg',png:'image/png',webp:'image/webp',txt:'text/plain',csv:'text/csv'}[ext]||'');
    try{toast('Envoi de '+f.name+'…');const r=await assets.upload(f,{type});await put('documents',null,Object.assign({nom:f.name.replace(/\.[^.]+$/,''),categorie:cat,agent:defAgent(),assetId:r.id,fichier:f.name,mime:r.contentType,taille:r.sizeBytes},preset));toast('Document ajouté')}catch(e){toast(upErr(e))}}}

/* ---------- import d'un mandat (PDF) : adresse du bien + mandants ---------- */
const PDFJS=[{lib:'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js',worker:'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js'},
 {mjs:'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.4.168/pdf.min.mjs',worker:'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.4.168/pdf.worker.min.mjs'}];
let pdfLib=null;
async function getPdfLib(){if(pdfLib)return pdfLib;
  for(const v of PDFJS){try{
    if(v.lib){await loadLib(v.lib);await loadLib(v.worker);const L=window.pdfjsLib;if(!L)throw 0;L.GlobalWorkerOptions.workerSrc=v.worker;return pdfLib=L}
    const L=await import(v.mjs);const W=await import(v.worker);globalThis.pdfjsWorker=W;L.GlobalWorkerOptions.workerSrc=v.worker;return pdfLib=L}catch(_){}}
  throw new Error('pdfjs')}
async function pdfText(file){const L=await getPdfLib();const doc=await L.getDocument({data:new Uint8Array(await file.arrayBuffer()),isEvalSupported:false}).promise;let out='';
  for(let i=1;i<=doc.numPages;i++){const pg=await doc.getPage(i);const tc=await pg.getTextContent();let y=null;
    for(const it of tc.items){const yy=it.transform?Math.round(it.transform[5]):y;if(y!==null&&yy!==y&&!out.endsWith('\n'))out+='\n';out+=it.str;if(it.hasEOL)out+='\n';else if(it.str&&!/\s$/.test(it.str))out+=' ';y=yy}out+='\n\n'}
  return out.replace(/[ \t ]+/g,' ').replace(/ *\n */g,'\n')}
const VOIE='rue|avenue|av\\.?|boulevard|bd|allée|allee|chemin|impasse|place|route|quai|square|cours|lieu[- ]dit|résidence|residence|domaine|esplanade|promenade|sentier|voie|passage|rond[- ]point|hameau|village|parc|cité|venelle|ruelle|traverse|faubourg|clos|mail|montée|corniche|levée';
const RX_ADR=new RegExp(`((?:\\d{1,4}\\s*(?:bis|ter|b|t)?\\s*,?\\s+)?(?:${VOIE})\\b[^\\n]{2,80}?)[,\\s]+(\\d{5})\\s+([A-ZÀ-Ÿa-zà-ÿ][A-ZÀ-Ÿa-zà-ÿ'’\\- ]{1,40}?)(?=[\\n,.;()]|\\s{2}|\\s+(?:t[ée]l|e-?mail|courriel|n[ée]e?\\b|de nationalit|mari|c[ée]libataire|pacs|divorc|veu|ci-apr|agissant|propri)|$)`,'i');
const RX_TEL=/(?:\+33\s?[1-9]|0[1-9])(?:[\s.\-]?\d{2}){4}/,RX_MAIL=/[\w.+\-]+@[\w\-]+(?:\.[\w\-]+)+/;
const capW=w=>w.toLowerCase().replace(/(^|[\s\-'’])(\p{L})/gu,(m,a,b)=>a+b.toUpperCase());
function cleanAdr(a){return String(a||'').replace(/\s+/g,' ').replace(/^[,\s:–-]+|[,\s:–-]+$/g,'').trim()}
function parseMandat(raw){
  const t=raw.replace(/\r/g,''),flat=t.replace(/\n/g,' '),o={mandants:[],bien:{}};
  let m=flat.match(/mandat[^.]{0,60}?n\s*[°ºo]\.?\s*:?\s*([A-Z]{0,4}[\-\s]?\d[\d\-\/ ]{1,15}\d)/i);if(m)o.numero=m[1].replace(/\s+/g,'');
  o.type=/semi[- ]?exclusi/i.test(flat)?'Semi-exclusif':/\bexclusi(f|vit)/i.test(flat)&&!/sans exclusivit|non exclusi/i.test(flat)?'Exclusif':/mandat\s+simple|sans exclusivit|non exclusi/i.test(flat)?'Simple':'';
  m=flat.match(/prix[^.€]{0,80}?(\d{1,3}(?:[\s .]\d{3})+|\d{4,7})(?:,\d{2})?\s*(?:€|euros?|eur\b)/i);if(m)o.prix=+m[1].replace(/\D/g,'');
  m=flat.match(/honoraires[^.€]{0,120}?(\d{1,3}(?:[\s .]\d{3})+|\d{4,6})(?:,\d{2})?\s*(?:€|euros?)/i);if(m)o.honoraires=+m[1].replace(/\D/g,'');
  const dts=[...flat.matchAll(/\b(\d{1,2})[\/.](\d{1,2})[\/.](\d{4})\b/g)].map(x=>`${x[3]}-${pad(x[2])}-${pad(x[1])}`).filter(d=>d>'2015'&&d<'2040');
  m=flat.match(/fait\s+(?:à|a)\s+[^,\n]{1,40},?\s+le\s+(\d{1,2})[\/.](\d{1,2})[\/.](\d{4})/i);o.dateSignature=m?`${m[3]}-${pad(m[2])}-${pad(m[1])}`:(dts.length?dts[dts.length-1]:'');
  m=flat.match(/dur[ée]e[^.]{0,80}?(\d{1,2}|trois|six|douze|dix-huit|vingt-quatre)\s+mois/i);
  if(m&&o.dateSignature){const n=isNaN(+m[1])?{trois:3,six:6,douze:12,'dix-huit':18,'vingt-quatre':24}[m[1].toLowerCase()]:+m[1];if(n){const d=new Date(o.dateSignature+'T12:00:00');d.setMonth(d.getMonth()+n);o.dateFin=ymd(d)}}
  // adresse du bien : section désignation / situation
  const iB=flat.search(/d[ée]signation|bien\s+(?:objet|concern|à vendre|vendu)|situ[ée]e?s?\s+(?:à|au|aux|en)\b|adresse\s+du\s+bien|sis(?:e|es)?\s+(?:à|au)\b/i);
  const zoneB=iB>=0?flat.slice(iB,iB+1500):'';let a=zoneB.match(RX_ADR);
  if(a)o.bien={adresse:cleanAdr(a[1]),cp:a[2],ville:capW(a[3].trim())};
  // mandants : zone avant « mandataire » / désignation
  let iM=flat.search(/(?:le|les)\s+(?:soussign[ée]s?|mandants?)\b|ci-apr[eè]s\s+(?:d[ée]nomm[ée]s?|appel[ée]s?)\s+[«"“]?\s*(?:le|les)\s+mandants?/i);if(iM<0)iM=0;
  let jM=flat.slice(iM+20).search(/\b(?:le|la|les)\s+mandataires?\b|d[ée]signation|3G\s*IMMO[- ]CONSULTANT|agent\s+commercial/i);
  let zone=flat.slice(Math.max(0,iM-1200),jM>=0?iM+20+jM:iM+3000);
  const RX_P=/(Monsieur|Madame|Mademoiselle|M\.|Mr\.?|Mme\.?|Mlle\.?)\s+((?:[A-ZÀ-Ÿ][A-ZÀ-Ÿa-zà-ÿ'’\-]+\s+){0,4}[A-ZÀ-Ÿ][A-ZÀ-Ÿa-zà-ÿ'’\-]+)/g;
  const seen=new Set();const hits=[...zone.matchAll(RX_P)];
  hits.forEach((h,k)=>{const words=h[2].split(/\s+/).filter(w=>!/^(Et|Ou|Né|Née|Demeurant|De|Du|La|Le)$/i.test(w));
    const cut=words.findIndex(w=>/^(né|née|demeurant|domicili|epouse|époux|épouse)/i.test(w));if(cut>0)words.length=cut;if(!words.length)return;
    const up=words.filter(w=>w.length>1&&w===w.toUpperCase()),lo=words.filter(w=>!(w.length>1&&w===w.toUpperCase()));
    let nom=up.length?up.join(' '):words[words.length-1],prenom=up.length?lo.join(' '):words.slice(0,-1).join(' ');
    if(/^(morel|chaudet|chaudet morel|toussaint)$/i.test(norm(nom))&&/manon|nathalie|guillaume/i.test(prenom))return;
    if(/immo|soci[ée]t[ée]|sas|sarl|notaire/i.test(nom))return;
    const key=norm(nom+' '+prenom);if(seen.has(key))return;seen.add(key);
    const civ=/^(Monsieur|M\.|Mr)/i.test(h[1])?'Monsieur':'Madame';
    const end=k+1<hits.length?hits[k+1].index:zone.length,seg=zone.slice(h.index,Math.min(end+0,h.index+700));
    const p={civilite:civ,nom:capW(nom).replace(/^(.)/,c=>c.toUpperCase()),prenom:capW(prenom)};
    p.nom=nom.toUpperCase()===nom?nom.charAt(0)+nom.slice(1).toLowerCase().replace(/([\s\-'’])(\p{L})/gu,(m2,x,y)=>x+y.toUpperCase()):nom;
    const da=seg.match(/(?:demeurant|domicili[ée]e?s?|r[ée]sidant|adresse)\s*(?:à|au|aux|:)?\s*([\s\S]{0,200})/i);const aa=da?da[1].match(RX_ADR):null;
    if(aa){p.adresse=cleanAdr(aa[1]);p.cp=aa[2];p.ville=capW(aa[3].trim())}
    const tl=seg.match(RX_TEL);if(tl)p.tel=tl[0].replace(/[^\d+]/g,'').replace(/^\+33/,'0').replace(/(\d{2})(?=\d)/g,'$1 ').trim();
    const ml=seg.match(RX_MAIL);if(ml&&!/lacabane|3gimmo/i.test(ml[0]))p.email=ml[0].toLowerCase();
    o.mandants.push(p)});
  // un seul bloc commun « demeurant ensemble » : partager l'adresse
  const withA=o.mandants.find(p=>p.adresse);o.mandants.forEach(p=>{if(!p.adresse&&withA){p.adresse=withA.adresse;p.cp=withA.cp;p.ville=withA.ville}});
  if(!o.bien.adresse&&!iB){}
  return o}
function findBienFor(o){
  if(o.numero){const m=S.mandats.find(x=>String(x.numero||'').replace(/\D/g,'')===o.numero.replace(/\D/g,''));if(m&&byId('biens',m.bienId))return m.bienId;
    const b=S.biens.find(x=>String(x.ref||'').replace(/\D/g,'')===o.numero.replace(/\D/g,''));if(b)return b.id}
  if(o.bien&&o.bien.adresse){const k=norm(o.bien.adresse).replace(/[^a-z0-9]/g,'');const b=S.biens.find(x=>x.adresse&&norm(x.adresse).replace(/[^a-z0-9]/g,'')===k);if(b)return b.id}
  return''}
function findContact(p){const tel=String(p.tel||'').replace(/\D/g,''),em=norm(p.email);
  return S.contacts.find(c=>(em&&norm(c.email)===em)||(tel.length>=9&&String(c.tel||'').replace(/\D/g,'').slice(-9)===tel.slice(-9))||(norm(c.nom)===norm(p.nom)&&p.prenom&&norm(c.prenom)===norm(p.prenom)))}
let MI=null;
async function importMandatPdf(preset={}){
  if(!canWrite)return;const files=await pickFiles('application/pdf',false);const f=files[0];if(!f)return;
  toast('Lecture du mandat…');let o={mandants:[],bien:{}},txt='';
  try{txt=await pdfText(f);o=parseMandat(txt)}catch(e){toast('Lecture automatique impossible : complétez à la main')}
  if(txt&&txt.replace(/\s/g,'').length<80)toast('Ce PDF semble être un scan : complétez à la main');
  if(!o.mandants.length)o.mandants=[{civilite:'',nom:'',prenom:''}];
  MI={o,file:f,bienId:preset.bienId||findBienFor(o),mandatId:preset.mandatId||''};
  if(!MI.mandatId&&MI.bienId){const m=S.mandats.find(x=>x.bienId===MI.bienId);if(m)MI.mandatId=m.id}
  miShow()}
function miRow(p,i){const inp=(k,l,w='')=>`<label style="${w}">${l}<input data-mik="${k}" data-mii="${i}" value="${esc(p[k]||'')}"></label>`;
  const ex=findContact(p);
  return`<div class="card" style="margin:8px 0;padding:10px 12px"><div style="display:flex;align-items:center;gap:8px"><b>Mandant ${i+1}</b>${ex&&p.nom?`<span class="tag ok">Déjà dans les contacts : ${esc(cName(ex))}</span>`:''}<span style="flex:1"></span><button class="ghost sm" data-midel="${i}">Retirer</button></div>
   <div class="form" style="margin-top:6px"><label>Civilité<select data-mik="civilite" data-mii="${i}">${CIVILITES.map(c=>`<option ${c===(p.civilite||'')?'selected':''}>${c}</option>`).join('')}</select></label>${inp('nom','Nom')}${inp('prenom','Prénom')}${inp('tel','Téléphone')}${inp('email','E-mail')}${inp('adresse','Adresse','grid-column:1/-1')}${inp('cp','Code postal')}${inp('ville','Ville')}</div></div>`}
function miShow(){const{o}=MI;const bopts=S.biens.slice().sort((a,b)=>String(a.adresse||a.ref).localeCompare(b.adresse||b.ref)).map(b=>`<option value="${esc(b.id)}" ${b.id===MI.bienId?'selected':''}>${esc(lbl('biens',b.id))}</option>`).join('');
  $('#mbox').innerHTML=`<h2>Mandat : ${esc(MI.file.name)}</h2><p class="sub">Vérifiez ce qui a été lu dans le mandat, corrigez si besoin, puis validez. Les mandants seront ajoutés aux contacts (catégorie Vendeur) et reliés au bien et au mandat.</p>
   <div style="max-height:62vh;overflow:auto;padding-right:4px">
   <h3 style="margin:12px 0 4px">Le bien</h3><div class="form"><label style="grid-column:1/-1">Relier au bien<select id="miBien"><option value="">+ Créer un nouveau bien</option>${bopts}</select></label>
    <label style="grid-column:1/-1">Adresse du bien<input id="miAdr" value="${esc(o.bien.adresse||'')}"></label><label>Code postal<input id="miCp" value="${esc(o.bien.cp||'')}"></label><label>Ville<input id="miVille" value="${esc(o.bien.ville||'')}"></label></div>
   <h3 style="margin:12px 0 4px">Le mandat</h3><div class="form"><label>N° de mandat<input id="miNum" value="${esc(o.numero||'')}"></label><label>Type<select id="miType">${['','Exclusif','Semi-exclusif','Simple'].map(x=>`<option ${x===(o.type||'')?'selected':''}>${x}</option>`).join('')}</select></label>
    <label>Signé le<input type="date" id="miSig" value="${esc(o.dateSignature||'')}"></label><label>Fin<input type="date" id="miFin" value="${esc(o.dateFin||'')}"></label><label>Prix (€)<input type="number" id="miPrix" value="${esc(o.prix||'')}"></label><label>Honoraires (€)<input type="number" id="miHon" value="${esc(o.honoraires||'')}"></label></div>
   <h3 style="margin:12px 0 4px">Mandant(s) <span class="sub" style="font:500 13px Montserrat">${o.mandants.filter(p=>p.nom).length} trouvé(s)</span></h3>
   ${o.mandants.map(miRow).join('')}<button class="ghost sm" data-miadd="1">+ Ajouter un mandant</button></div>
   <div class="acts" style="justify-content:flex-end;margin-top:14px"><button class="ghost" data-mi="0">Annuler</button><button class="pri" data-mi="1">Valider et ajouter</button></div>`;
  $('#modal').classList.add('on');$('#modal').onclick=null}
function trCalc(){const f=$('#dForm');if(!f||!D||D.c!=='transactions'||!f.elements.honoraires)return;const rec=D.id?byId('transactions',D.id):null;const ag=(f.elements.agent&&f.elements.agent.value)||defAgent();
  const pc=rec&&rec.agent===ag&&rec.part3gPct!=null&&rec.part3gPct!==''?n(rec.part3gPct):n(rg(ag).part3g);const b0=f.elements.bienId&&byId('biens',f.elements.bienId.value),E2=k=>f.elements[k]?n(f.elements[k].value):0;const hv=f.elements.honoraires.value||(b0?honoBien(b0,E2('prixAccepte')||E2('prixOffre')||E2('prixAffiche')):'');const x={honoraires:hv,part3gPct:pc,agent:ag,bienId:f.elements.bienId&&f.elements.bienId.value};
  f.elements.part3gPct.value=pc;f.elements.part3g.value=n(x.honoraires)?part3gOf(x):'';f.elements.commission.value=n(x.honoraires)?netOf(x):''}
document.addEventListener('input',e=>{if(['honoraires','prixAccepte','prixOffre','prixAffiche'].includes(e.target.name))trCalc()});
document.addEventListener('change',e=>{const t=e.target;if(t.name==='regime'&&t.closest('[data-reg]')){const box=t.closest('[data-reg]'),re=t.value==='reel';box.querySelectorAll('.rm').forEach(x=>x.hidden=re);box.querySelectorAll('.rr').forEach(x=>x.hidden=!re)}});document.addEventListener('change',e=>{if(['agent','honoraires','bienId'].includes(e.target.name))trCalc()});
document.addEventListener('input',e=>{const t=e.target;if(MI&&t.dataset&&t.dataset.mik)MI.o.mandants[+t.dataset.mii][t.dataset.mik]=t.value});
document.addEventListener('change',e=>{const t=e.target;if(MI&&t.dataset&&t.dataset.mik)MI.o.mandants[+t.dataset.mii][t.dataset.mik]=t.value;
  if(MI&&t.id==='miBien'){MI.bienId=t.value;const m=S.mandats.find(x=>x.bienId===t.value);MI.mandatId=m?m.id:''}});
document.addEventListener('click',async e=>{const b=e.target.closest('[data-mi],[data-miadd],[data-midel]');if(!b||!MI)return;e.stopPropagation();
  const keep=()=>{MI.o.bien={adresse:$('#miAdr').value,cp:$('#miCp').value,ville:$('#miVille').value};Object.assign(MI.o,{numero:$('#miNum').value,type:$('#miType').value,dateSignature:$('#miSig').value,dateFin:$('#miFin').value,prix:$('#miPrix').value,honoraires:$('#miHon').value});MI.bienId=$('#miBien').value};
  if(b.dataset.miadd){keep();MI.o.mandants.push({civilite:'',nom:'',prenom:''});miShow();return}
  if(b.dataset.midel!=null){keep();MI.o.mandants.splice(+b.dataset.midel,1);miShow();return}
  if(b.dataset.mi==='0'){$('#modal').classList.remove('on');MI=null;return}
  keep();b.disabled=true;try{await miSave()}catch(_){toast('Enregistrement impossible');b.disabled=false}});
async function miSave(){const{o,file}=MI;const ms=o.mandants.filter(p=>String(p.nom||'').trim());
  const ag=defAgent(),ids=[];
  for(const p of ms){const ex=findContact(p);const d={civilite:p.civilite||'',nom:p.nom.trim(),prenom:(p.prenom||'').trim(),tel:p.tel||'',email:p.email||'',adresse:p.adresse||'',cp:p.cp||'',ville:p.ville||''};
    if(ex){const up={};for(const k of Object.keys(d))if(d[k]&&!ex[k])up[k]=d[k];if(['Prospect vendeur','Estimation','Archivé',''].includes(ex.categorie||''))up.categorie='Vendeur';else if(/^Acquéreur$|^Prospect acquéreur$/.test(ex.categorie))up.categorie='Vendeur et acquéreur';
      if(Object.keys(up).length)await put('contacts',ex.id,up,{log:false});ids.push(ex.id)}
    else ids.push(await put('contacts',null,Object.assign(d,{categorie:'Vendeur',agent:ag,origine:'',creeLe:today(),notes:'Ajouté depuis le mandat'+(o.numero?' n° '+o.numero:'')})))}
  let bienId=MI.bienId;const bd={};if(o.bien.adresse)bd.adresse=o.bien.adresse;if(o.bien.cp)bd.cp=o.bien.cp;if(o.bien.ville)bd.ville=o.bien.ville;
  if(bienId){const b=byId('biens',bienId);const up={vendeurs:[...new Set([...(b.vendeurs||[]),...ids])]};
    if(bd.adresse&&(!b.adresse||b.g3id||/^\d{5}\b|^[^\d]*$/.test(b.adresse)))Object.assign(up,bd);else{if(bd.cp&&!b.cp)up.cp=bd.cp;if(bd.ville&&!b.ville)up.ville=bd.ville}
    if(o.prix&&!b.prix)up.prix=+o.prix;await put('biens',bienId,up,{log:false})}
  else bienId=await put('biens',null,Object.assign({ref:nextRef(),statut:'En commercialisation',agent:ag,vendeurs:ids,prix:+o.prix||'',honoraires:+o.honoraires||'',dateEnLigne:o.dateSignature||today()},bd));
  const md={bienId,vendeurId:ids[0]||'',mandants:ids};if(o.numero)md.numero=o.numero;if(o.type)md.type=o.type;if(o.dateSignature){md.dateSignature=o.dateSignature;md.etat='Signé'}if(o.dateFin)md.dateFin=o.dateFin;if(o.prix)md.prix=+o.prix;if(o.honoraires)md.honoraires=+o.honoraires;
  let mid=MI.mandatId||((S.mandats.find(x=>x.bienId===bienId)||{}).id);
  if(mid){const m=byId('mandats',mid);for(const k of ['numero','type','dateFin','prix','honoraires'])if(m[k]&&k!=='dateFin'&&k!=='type')delete md[k];await put('mandats',mid,md)}
  else mid=await put('mandats',null,Object.assign({etat:'Signé',agent:ag},md));
  if(assets){try{const r=await assets.upload(file,{type:'application/pdf'});await put('documents',null,{nom:'Mandat'+(o.numero?' n° '+o.numero:'')+' – '+(bd.adresse||lbl('biens',bienId)),categorie:'Mandats',agent:ag,assetId:r.id,fichier:file.name,mime:r.contentType,taille:r.sizeBytes,bienId,contactId:ids[0]||''},{log:false})}catch(_){}}
  $('#modal').classList.remove('on');MI=null;
  toast(`${ids.length} mandant${ids.length>1?'s':''} ajouté${ids.length>1?'s':''} et relié${ids.length>1?'s':''} au bien`);openWhenReady('biens',bienId)}

/* ---------- fiche descriptive (maison / appartement) : saisie, création du mandat, PDF rempli ---------- */
const PDFLIB_URL='https://cdnjs.cloudflare.com/ajax/libs/pdf-lib/1.17.1/pdf-lib.min.js';
let FICHE_DEF=null,FI=null;
async function ficheDef(){if(FICHE_DEF)return FICHE_DEF;const r=await fetch('fiche.json');if(!r.ok)throw new Error('def');return FICHE_DEF=await r.json()}
const FI_NUM=new Set(['prix_net_vendeur_souhaite','prix_plancher','prix_estime_net_vendeur','honoraires','prix_fai','frais_notaire','prix_global']);
const fiv=k=>FI&&FI.d[k]!=null?FI.d[k]:'';
function fiLine(items){let h='',i=0;
  while(i<items.length){const it=items[i];
    if(it[0]==='t'){h+=`<span class="fl">${esc(it[1])}</span>`;i++;continue}
    const[ ,k,cb,w]=it;
    if(cb){const nx=items[i+1];const lab=nx&&nx[0]==='t'?nx[1]:'';h+=`<label class="fcb"><input type="checkbox" data-ff="${k}" ${FI.d[k]?'checked':''}> ${esc(lab)}</label>`;i+=lab?2:1;continue}
    if(k==='observations'){h+=`<textarea data-ff="${k}" rows="8" style="flex:1 1 100%">${esc(fiv(k))}</textarea>`;i++;continue}
    const num=FI_NUM.has(k);h+=`<input data-ff="${k}" value="${esc(fiv(k))}" ${num?'inputmode="decimal"':''} style="flex:${Math.max(1,Math.round(w/60))} 1 ${Math.round(Math.min(w,520)*0.8)}px;min-width:${Math.min(90,Math.round(w*0.8))}px">`;i++}
  return h}
function fiBody(def){let h='',memo=[];const flush=()=>{if(memo.length){h+=`<div class="fmemo">${memo.join('<br>')}</div>`;memo=[]}};
  for(const pg of def){let k=0;
    while(k<pg.length){const[kind,items]=pg[k];
      if(kind==='m'||kind==='mh'){memo.push(kind==='mh'?`<b>${esc(items[0][1])}</b>`:esc(items.map(x=>x[1]).join(' ')));k++;continue}
      flush();
      if(kind==='p'){h+=`<div class="fpart">${esc(items[0][1])}</div>`;k++;continue}
      if(kind==='h'){h+=`<h3 class="fh">${esc(items[0][1])}</h3>`;k++;continue}
      if(kind==='sh'){h+=`<h4 class="fsh">${esc(items[0][1])}</h4>`;k++;continue}
      const isRow=x=>x&&!x[0]&&x[1].length>=3&&x[1].every(i=>i[0]==='f'&&!i[2]);
      const isHead=x=>x&&!x[0]&&x[1].length>=3&&x[1].filter(i=>i[0]==='t').length>=3;
      if(isHead(pg[k])&&isRow(pg[k+1])||isRow(pg[k])){let head=null;if(!isRow(pg[k])){head=pg[k][1];k++}
        let rows=[];while(isRow(pg[k])){rows.push(pg[k][1]);k++}
        const hf=head?head.filter(i=>i[0]==='f'):[];const ht=head?head.filter(i=>i[0]==='t').map(i=>i[1]):[];
        h+=`<div class="scroll"><table class="ftab">${head?`<thead><tr>${ht.map((t,j)=>`<th>${esc(t)}${j===0&&hf.length?` <input data-ff="${hf[0][1]}" value="${esc(fiv(hf[0][1]))}" style="width:110px">`:''}</th>`).join('')}</tr></thead>`:''}<tbody>${rows.map(r=>`<tr>${r.map(i=>`<td><input data-ff="${i[1]}" value="${esc(fiv(i[1]))}"></td>`).join('')}</tr>`).join('')}</tbody></table></div>`;continue}
      h+=`<div class="frow">${fiLine(items)}</div>`;k++}
    flush()}
  return h}
async function openFiche(mandatId,preset={}){
  let def;try{def=await ficheDef()}catch(_){return toast('Fiche descriptive indisponible')}
  const m=mandatId?byId('mandats',mandatId):null;
  const d=Object.assign({},m&&m.fiche||{});
  const b=byId('biens',(m&&m.bienId)||preset.bienId);
  if(b&&!m?.fiche){if(!d.entete_adresse)d.entete_adresse=[b.adresse,[b.cp,b.ville].filter(Boolean).join(' ')].filter(Boolean).join(', ');if(b.surface&&!d.surface_habitable)d.surface_habitable=b.surface;if(b.terrain&&!d.surface_terrain)d.surface_terrain=b.terrain;if(b.pieces&&!d.carac_nombre_de_pieces)d.carac_nombre_de_pieces=b.pieces;if(b.chambres&&!d.carac_nombre_de_chambres)d.carac_nombre_de_chambres=b.chambres;if(b.annee&&!d.annee_construction)d.annee_construction=b.annee;
    if(b.type==='Appartement')d.ap_bien_autre=d.ap_bien_autre||false;else if(b.type)d.bien_maison=true;if(b.dpe)d['diag_dpe_'+b.dpe.toLowerCase()]=true;if(b.taxeFonciere)d.taxes_taxe_fonciere=b.taxeFonciere;
    (b.vendeurs||[]).slice(0,4).forEach((id,i)=>{const c=byId('contacts',id);if(c){d[`mandant${i+1}_nom`]=c.nom||'';d[`mandant${i+1}_prenoms`]=c.prenom||'';d[`mandant${i+1}_tel`]=c.tel||'';d[`mandant${i+1}_mail`]=c.email||'';d[`mandant${i+1}_adresse_actuelle`]=[c.adresse,[c.cp,c.ville].filter(Boolean).join(' ')].filter(Boolean).join(', ')}})}
  FI={mandatId,bienId:(m&&m.bienId)||preset.bienId||'',d,dirty:false};
  let el=$('#ficheView');if(!el){el=document.createElement('div');el.id='ficheView';el.className='fview';document.body.appendChild(el)}
  el.innerHTML=`<div class="fbar"><div class="g"><b>Fiche descriptive · Maison / Appartement</b><div class="sub">${esc(FI.bienId?lbl('biens',FI.bienId):'Nouveau bien')}${m?' · mandat '+esc(m.numero||''):''}</div></div>
   ${canWrite?`<button class="pri" data-fi="save">Enregistrer le mandat</button>`:''}<button class="ghost" data-fi="pdf">${ico('pdf')} PDF rempli</button><button class="ghost" data-fi="close">Fermer</button></div>
   <div class="fbody"><p class="sub" style="margin:0 0 12px">Remplissez ce que vous savez, le reste peut attendre. « Enregistrer le mandat » crée ou met à jour le bien, les mandants (contacts « Vendeur ») et le mandat dans le CRM. Les honoraires (4 %), le prix F.A.I., les frais de notaire (8 %) et le prix global se calculent tout seuls.</p>${fiBody(def)}</div>`;
  if(!canWrite)el.querySelectorAll('[data-ff]').forEach(x=>x.disabled=true);
  el.classList.add('on');document.body.style.overflow='hidden'}
const fiN=v=>{const x=parseFloat(String(v??'').replace(/\s/g,'').replace(',','.'));return isFinite(x)?x:0};
function fiCalc(){const d=FI.d,set=(k,v)=>{d[k]=v?String(Math.round(v)):'';const e=document.querySelector(`#ficheView [data-ff="${k}"]`);if(e)e.value=d[k]};
  const net=fiN(d.prix_estime_net_vendeur),sou=fiN(d.prix_net_vendeur_souhaite);
  if(net){set('honoraires',net*0.04);set('prix_fai',net*1.04)}
  if(sou)set('frais_notaire',sou*0.08);
  if(fiN(d.prix_fai)||fiN(d.frais_notaire))set('prix_global',fiN(d.prix_fai)+fiN(d.frais_notaire))}
document.addEventListener('input',e=>{const t=e.target;if(!FI||!t.dataset||!t.dataset.ff)return;FI.d[t.dataset.ff]=t.type==='checkbox'?t.checked:t.value;FI.dirty=true;
  if(['prix_estime_net_vendeur','prix_net_vendeur_souhaite','prix_fai','frais_notaire'].includes(t.dataset.ff))fiCalc()});
document.addEventListener('click',async e=>{const b=e.target.closest('[data-fi]');if(!b||!FI)return;const a=b.dataset.fi;
  if(a==='close'){if(FI.dirty&&canWrite&&!(await ask('<h2>Fermer sans enregistrer ?</h2><p>Les informations saisies depuis le dernier enregistrement seront perdues.</p>','Fermer sans enregistrer',true)))return;$('#ficheView').classList.remove('on');document.body.style.overflow='';FI=null;return}
  if(a==='pdf'){fichePdfRempli();return}
  if(a==='save'){b.disabled=true;try{await ficheSave();toast('Mandat enregistré : bien, mandants et mandat à jour');const bid=FI.bienId;setTimeout(()=>{const el=$('#ficheView .fbar .sub');if(el&&byId('biens',bid))el.textContent=lbl('biens',bid)+' · mandat enregistré'},900)}catch(err){toast('Enregistrement impossible')}b.disabled=false}});
function fiSplitAdr(s){s=String(s||'').replace(/\s+/g,' ').trim();const m=s.match(/^(.*?)[,\s]+(\d{5})\s+(.+)$/);return m?{adresse:m[1].replace(/[,\s]+$/,''),cp:m[2],ville:m[3].trim()}:{adresse:s,cp:'',ville:''}}
async function ficheSave(){const d=FI.d,ag=defAgent(),y=k=>!!d[k],v=k=>String(d[k]??'').trim(),nb=k=>fiN(d[k])||'';
  // mandants
  const ids=[];
  for(let i=1;i<=4;i++){const nom=v(`mandant${i}_nom`);if(!nom)continue;const a=fiSplitAdr(v(`mandant${i}_adresse_actuelle`));
    const p={nom,prenom:v(`mandant${i}_prenoms`),tel:v(`mandant${i}_tel`),email:v(`mandant${i}_mail`).toLowerCase(),adresse:a.adresse,cp:a.cp,ville:a.ville};
    const ex=findContact(p);
    if(ex){const up={};for(const k of Object.keys(p))if(p[k]&&!ex[k])up[k]=p[k];if(['Prospect vendeur','Estimation','Archivé',''].includes(ex.categorie||''))up.categorie='Vendeur';else if(/^(Acquéreur|Prospect acquéreur)$/.test(ex.categorie))up.categorie='Vendeur et acquéreur';if(Object.keys(up).length)await put('contacts',ex.id,up,{log:false});ids.push(ex.id)}
    else ids.push(await put('contacts',null,Object.assign(p,{categorie:'Vendeur',agent:ag,creeLe:today(),notes:'Ajouté depuis la fiche descriptive'})))}
  // bien
  const adr=fiSplitAdr([v('entete_adresse'),v('entete_adresse_2'),v('entete_adresse_3')].filter(Boolean).join(', '));
  const apt=Object.keys(d).some(k=>/^ap_bien_/.test(k)&&d[k]===true);
  const bd={};if(adr.adresse)bd.adresse=adr.adresse;if(adr.cp)bd.cp=adr.cp;if(adr.ville)bd.ville=adr.ville;
  if(apt)bd.type='Appartement';else if(y('bien_maison')||y('bien_propriete'))bd.type='Maison';
  const map={surface:nb('surface_habitable')||nb('surface_carrez'),terrain:nb('surface_terrain'),pieces:nb('carac_nombre_de_pieces'),chambres:nb('carac_nombre_de_chambres'),sdb:(fiN(d.carac_nb_de_salles_de_bain)+fiN(d.carac_nb_de_salles_d_eau))||'',annee:nb('annee_construction'),taxeFonciere:nb('taxes_taxe_fonciere'),charges:nb('ap_copro_charges_annuelles'),prix:nb('prix_fai'),prixNet:nb('prix_estime_net_vendeur'),honoraires:nb('honoraires')};
  for(const k in map)if(map[k])bd[k]=map[k];if(bd.honoraires){bd.honoAuto=false;bd.honoPct=4}
  const dpe=['a','b','c','d','e','f','g'].find(l=>y('diag_dpe_'+l));if(dpe)bd.dpe=dpe.toUpperCase();
  const eq=new Set();if(y('stationnement_oui'))eq.add('Garage');if(fiN(d.stationnement_nb_de_parkings_couverts)+fiN(d.stationnement_nb_de_parkings_exterieurs))eq.add('Parking');if(y('exterieurs_oui_9'))eq.add('Piscine');if(y('exterieurs_oui_2'))eq.add('Terrasse');if(y('exterieurs_oui_5'))eq.add('Balcon');
  if(fiN(d.exterieurs_surface_3)||y('terrain_terrain')||y('terrain_grand_terrain'))eq.add('Jardin');if(y('carac_ascenseur')||y('ap_communes_ascenseur'))eq.add('Ascenseur');if(y('carac_plain_pied')||y('construction_plain_pied'))eq.add('Plain-pied');if(y('vue_vue_mer'))eq.add('Vue mer');if(y('prestation_cave'))eq.add('Cave');
  if(y('clim_oui')||y('clim_reversible'))eq.add('Climatisation');if(['cheminee_foyer_ouvert','cheminee_foyer_ferme','cheminee_poele_bois','cheminee_poele_granules'].some(y))eq.add('Cheminée');
  let bienId=FI.bienId;const old=bienId?byId('biens',bienId):null;
  if(old){const up=Object.assign({},bd,{vendeurs:[...new Set([...(old.vendeurs||[]),...ids])],equipements:[...new Set([...(old.equipements||[]),...eq])]});if(old.g3id){delete up.prix}await put('biens',bienId,up,{log:false})}
  else bienId=await put('biens',null,Object.assign({ref:nextRef(),statut:'Mandat à signer',agent:ag,vendeurs:ids,equipements:[...eq]},bd,{adresse:bd.adresse||'Adresse à compléter'}));
  FI.bienId=bienId;
  // mandat
  const type=y('mandat_exclusif')?'Exclusif':y('mandat_semi_exclusif')?'Semi-exclusif':y('mandat_simple')?'Simple':'';
  const md={bienId,fiche:Object.assign({},d),mandants:ids,vendeurId:ids[0]||''};if(type)md.type=type;if(bd.prix)md.prix=bd.prix;if(bd.honoraires)md.honoraires=bd.honoraires;
  let mid=FI.mandatId||((S.mandats.find(x=>x.bienId===bienId)||{}).id);
  if(mid){const m0=byId('mandats',mid);md.mandants=[...new Set([...(m0.mandants||[]),...ids])];md.vendeurId=m0.vendeurId||md.vendeurId;await put('mandats',mid,md)}
  else mid=await put('mandats',null,Object.assign({etat:'À signer',agent:ag},md));
  FI.mandatId=mid;FI.dirty=false}
async function fichePdfRempli(){if(!FI)return;toast('Préparation du PDF…');
  try{await loadLib(PDFLIB_URL);const bytes=await (await fetch('fiche.pdf')).arrayBuffer();const doc=await PDFLib.PDFDocument.load(bytes,{ignoreEncryption:true});const form=doc.getForm();
    for(const[k,val]of Object.entries(FI.d)){let f;try{f=form.getField(k)}catch(_){continue}
      try{if(f.constructor.name==='PDFCheckBox'||typeof f.check==='function'){val?f.check():f.uncheck()}else if(typeof f.setText==='function')f.setText(String(val??''))}catch(_){}}
    try{form.updateFieldAppearances()}catch(_){}
    const out=await doc.save();const b=FI.bienId?byId('biens',FI.bienId):null;
    saveFile(`fiche-descriptive-${norm(b?(nomsBien(b)||b.ref||'bien'):'bien').replace(/\W+/g,'-')}.pdf`,new Blob([out],{type:'application/pdf'}))}
  catch(e){toast('PDF impossible à générer')}}

/* =========================================================
   SAUVEGARDE AUTOMATIQUE (avant toute évolution, une fois par jour)
   ========================================================= */
async function autoBackup(force){
  if(!db||!canWrite)return;const t=today();if(!force&&CFG.meta&&CFG.meta.lastBackup===t)return;
  const ts=new Date().toISOString().replace(/[:.]/g,'-'),cols=COLS;let n=0;
  try{for(const c of cols){const L=S[c]||[];for(let i=0;i<Math.max(1,L.length);i+=150){await db.collection('sauvegardes').doc(`${ts}__${c}__${i/150}`).set({at:ts,jour:t,col:c,part:i/150,par:meAgent()||'',data:L.slice(i,i+150)});n++}}
    await db.collection('sauvegardes').doc(`${ts}__config__0`).set({at:ts,jour:t,col:'config',part:0,par:meAgent()||'',data:[JSON.parse(JSON.stringify(CFG))]});
    CFG.meta=Object.assign({},CFG.meta||{},{lastBackup:t});await db.doc('config/meta').set(CFG.meta);
    // ménage : on garde 30 jours de sauvegardes
    try{const snap=await db.collection('sauvegardes').get();const lim=addTo(t,-30);for(const d of snap.docs){const o=d.data();if(o.jour&&o.jour<lim)await db.collection('sauvegardes').doc(d.id).delete()}}catch(_){}
    if(force)toast('Sauvegarde enregistrée');}catch(e){if(force)toast('Sauvegarde impossible')}}
async function listBackups(){try{const snap=await db.collection('sauvegardes').get();const by={};snap.docs.forEach(d=>{const o=d.data();(by[o.at]=by[o.at]||[]).push(o)});return by}catch(_){return{}}}
async function downloadBackup(at){const by=await listBackups();const L=by[at];if(!L)return toast('Sauvegarde introuvable');const o={sauvegarde:at};L.sort((a,b)=>a.part-b.part).forEach(p=>{if(p.col==='config')o.config=p.data[0];else o[p.col]=(o[p.col]||[]).concat(p.data)});saveFile(`la-cabane-sauvegarde-${at.slice(0,16)}.json`,JSON.stringify(o,null,1))}
async function backupCard(){const el=$('#bkList');if(!el)return;const by=await listBackups();const ks=Object.keys(by).sort().reverse();
  el.innerHTML=ks.length?ks.slice(0,30).map(k=>{const L=by[k],nb=L.filter(p=>p.col!=='config').reduce((s,p)=>s+p.data.length,0);return`<div class="it"><span class="dot n"></span><div class="g"><span class="b">${esc(new Date(k.slice(0,10)+'T'+k.slice(11,19).replace(/-/g,':')+'Z').toLocaleString('fr-FR'))}</span> <span class="sub">${nb} éléments${L[0].par?' · '+esc(L[0].par):''}</span></div><button class="ghost sm" data-bkdl="${esc(k)}">Télécharger</button></div>`}).join(''):'<div class="sub">Aucune sauvegarde pour l\'instant.</div>'}
document.addEventListener('click',e=>{const b=e.target.closest('[data-bkdl],[data-bknow]');if(!b)return;if(b.dataset.bkdl)downloadBackup(b.dataset.bkdl);else autoBackup(true).then(backupCard)});

/* =========================================================
   7. DOUBLONS DANS LES CONTACTS
   ========================================================= */
const tel9=s=>{const d=telN(s);return d.length>=9?d.slice(-9):''};
function lev(a,b){if(a===b)return 0;const m=a.length,n=b.length;if(!m||!n)return m||n;let p=[...Array(n+1).keys()];for(let i=1;i<=m;i++){const c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[n]}
function dupReason(a,b){const r=[];const ta=tel9(a.tel),tb=tel9(b.tel);if(ta&&ta===tb)r.push('même téléphone');const ea=norm(a.email),eb=norm(b.email);if(ea&&ea===eb)r.push('même e-mail');
  const na=norm(a.nom),nb2=norm(b.nom),pa=norm(a.prenom),pb=norm(b.prenom);
  if(na&&nb2&&na.length>2){const sameN=na===nb2||lev(na,nb2)<=1;const sameP=pa&&pb?(pa===pb||pa.startsWith(pb)||pb.startsWith(pa)||lev(pa,pb)<=1):false;if(sameN&&sameP)r.push('nom et prénom proches');else if(!pa&&!pb&&na===nb2&&(ta||ea||tb||eb)&&r.length)r.push('même nom')}
  return r}
function dupPairs(){const C=S.contacts,ign=new Set((CFG.meta&&CFG.meta.notDup)||[]),out=[];
  for(let i=0;i<C.length;i++)for(let j=i+1;j<C.length;j++){const a=C[i],b=C[j];const k=[a.id,b.id].sort().join('|');if(ign.has(k))continue;const r=dupReason(a,b);if(r.length)out.push({a,b,k,r})}
  return out}
let dupCache={at:0,v:[]};const dups=()=>{if(Date.now()-dupCache.at>3000){dupCache={at:Date.now(),v:dupPairs()}}return dupCache.v};
function dupBanner(where){const P=dups();if(!P.length)return'';
  if(where==='tableau')return`<div class="banner"><span class="g"><b>${P.length} doublon${P.length>1?'s':''} possible${P.length>1?'s':''}</b> dans les contacts (même téléphone, même e-mail ou nom proche).</span><button class="sm" data-go="contacts">Vérifier</button></div>`;
  if(!ui.dupOpen)return`<div class="banner"><span class="g"><b>${P.length} doublon${P.length>1?'s':''} possible${P.length>1?'s':''}</b> dans les contacts.</span><button class="sm" data-dupopen="1">Voir et fusionner</button></div>`;
  return`<div class="card" style="margin-bottom:16px"><h3>Doublons possibles <span class="sub" style="font:500 13px Montserrat">${P.length}</span> <button class="more" data-dupopen="0">Masquer</button></h3><div class="list">${P.slice(0,15).map(p=>`<div class="it"><span class="dot r"></span><div class="g"><span class="b" data-open="contacts" data-id="${esc(p.a.id)}" style="cursor:pointer">${esc(cName(p.a))}</span> ↔ <span class="b" data-open="contacts" data-id="${esc(p.b.id)}" style="cursor:pointer">${esc(cName(p.b))}</span><div class="sub">${esc(p.r.join(', '))} · ${esc([p.a.tel||p.a.email,p.b.tel||p.b.email].filter(Boolean).join(' / '))}</div></div>${canWrite?`<button class="pri sm" data-merge="${esc(p.k)}">Fusionner</button><button class="ghost sm" data-notdup="${esc(p.k)}">Pas un doublon</button>`:''}</div>`).join('')}</div>${P.length>15?`<div class="sub" style="margin-top:6px">… et ${P.length-15} autre(s).</div>`:''}</div>`}
const REF_ONE=['contactId','vendeurId','acquereurId','recommandePar','partenaireId','apporteurId'],REF_MANY=['vendeurs','mandants','partenaires','envoyeA'];
async function mergeContacts(keepId,dropId){const k=byId('contacts',keepId),d=byId('contacts',dropId);if(!k||!d)return;
  const up={};for(const[f,v]of Object.entries(d)){if(['id','creeLe','creePar','maj','majPar','historique','notes'].includes(f))continue;if((k[f]==null||k[f]===''||(Array.isArray(k[f])&&!k[f].length))&&v!=null&&v!=='')up[f]=v}
  const h=[...(k.historique||[]),...(d.historique||[])];if(h.length)up.historique=h.sort((a,b)=>String(a.d).localeCompare(b.d));
  if(d.notes&&d.notes!==k.notes)up.notes=[k.notes,d.notes].filter(Boolean).join('\n— fusion : ');
  const cats=[k.categorie,d.categorie];if(cats.some(c=>/^Vendeur$/.test(c||''))&&cats.some(c=>/Acquéreur/.test(c||'')))up.categorie='Vendeur et acquéreur';
  if(d.creeLe&&(!k.creeLe||d.creeLe<k.creeLe))up.creeLe=d.creeLe;if(d.dernierContact&&(!k.dernierContact||d.dernierContact>k.dernierContact))up.dernierContact=d.dernierContact;
  up.fusionne=[...(k.fusionne||[]),{id:dropId,nom:cName(d),le:today()}];
  await put('contacts',keepId,up);
  for(const c of COLS){if(c==='activite')continue;for(const r of S[c]){const ch={};for(const f of REF_ONE)if(r[f]===dropId)ch[f]=keepId;for(const f of REF_MANY)if(Array.isArray(r[f])&&r[f].includes(dropId))ch[f]=[...new Set(r[f].map(x=>x===dropId?keepId:x))];if(Object.keys(ch).length){try{await put(c,r.id,ch,{log:false})}catch(_){}}}}
  await db.collection('contacts').doc(dropId).delete();dupCache.at=0;toast('Fiches fusionnées')}
async function mergeDialog(key){const[i1,i2]=key.split('|');const a=byId('contacts',i1),b=byId('contacts',i2);if(!a||!b)return;
  const F=['civilite','nom','prenom','tel','email','adresse','cp','ville','categorie','agent','origine'],FL={civilite:'Civilité',nom:'Nom',prenom:'Prénom',tel:'Téléphone',email:'E-mail',adresse:'Adresse',cp:'Code postal',ville:'Ville',categorie:'Catégorie',agent:'Agent',origine:'Origine'};
  const ok=await ask(`<h2>Fusionner ces deux fiches ?</h2><p class="sub">Toutes les informations et tout l'historique des deux fiches sont conservés. Les biens, mandats, visites, ventes et tâches de la fiche fusionnée sont rattachés à la fiche gardée.</p>
   <div class="scroll"><table class="ftab"><thead><tr><th></th><th><label style="display:inline-flex;gap:6px;align-items:center;font-weight:700;color:var(--acc);white-space:nowrap"><input type="radio" name="mkeep" style="width:auto;min-height:0" value="${esc(a.id)}" checked> Garder celle-ci</label></th><th><label style="display:inline-flex;gap:6px;align-items:center;font-weight:700;color:var(--acc);white-space:nowrap"><input type="radio" name="mkeep" style="width:auto;min-height:0" value="${esc(b.id)}" > Garder celle-ci</label></th></tr></thead><tbody>${F.map(f=>`<tr><td class="sub">${FL[f]}</td><td>${esc(a[f]||'')}</td><td>${esc(b[f]||'')}</td></tr>`).join('')}<tr><td class="sub">Historique</td><td>${(a.historique||[]).length} échange(s)</td><td>${(b.historique||[]).length} échange(s)</td></tr></tbody></table></div>
   <p class="sub">En cas de différence, la valeur de la fiche gardée est conservée ; les champs vides sont complétés avec l'autre fiche.</p>`,'Fusionner');
  if(!ok)return;const keep=(document.querySelector('[name=mkeep]:checked')||{}).value||a.id;await mergeContacts(keep,keep===a.id?b.id:a.id)}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-merge],[data-notdup]');if(!b||!canWrite)return;e.stopPropagation();
  if(b.dataset.merge){await mergeDialog(b.dataset.merge);return}
  const L=new Set((CFG.meta&&CFG.meta.notDup)||[]);L.add(b.dataset.notdup);CFG.meta=Object.assign({},CFG.meta||{},{notDup:[...L]});try{await db.doc('config/meta').set(CFG.meta)}catch(_){}dupCache.at=0;render()},true);

/* =========================================================
   1. PARTENAIRES  ·  14. APPORTEURS D'AFFAIRES
   ========================================================= */
const PART_CATS=['Notaires','Courtiers','Diagnostiqueurs','Syndics','Artisans','Confrères'];
const PART_LBL={Confrères:'Autres agents (confrères)'};
const isPart=c=>c&&PART_CATS.includes(c.categorie);
function partStats(p){const id=p.id,nm=norm(p.nom);
  const par=[...S.contacts.filter(c=>c.recommandePar===id).map(c=>({c:'contacts',id:c.id})),...S.mandats.filter(m=>m.recommandePar===id).map(m=>({c:'mandats',id:m.id}))];
  const a=[...S.contacts.filter(c=>(c.partenaires||[]).includes(id)).map(c=>({c:'contacts',id:c.id})),...S.biens.filter(b=>(b.partenaires||[]).includes(id)).map(b=>({c:'biens',id:b.id})),
    ...S.transactions.filter(t=>(t.partenaires||[]).includes(id)||(nm.length>2&&p.categorie==='Notaires'&&[t.notaireVendeur,t.notaireAcquereur].some(x=>norm(x).includes(nm)))).map(t=>({c:'transactions',id:t.id}))];
  return{par,a,tot:par.length+a.length}}
function vPartenaires(){const cat=ui.partCat||'Tous';
  const L=S.contacts.filter(isPart).filter(c=>cat==='Tous'||c.categorie===cat).map(c=>Object.assign({s:partStats(c)},c)).sort((x,y)=>y.s.tot-x.s.tot||byNom(x,y));
  const tabs=['Tous',...PART_CATS].map(k=>`<button data-pcat="${k}" aria-pressed="${cat===k}">${esc(PART_LBL[k]||k)} <span class="sub">${k==='Tous'?S.contacts.filter(isPart).length:S.contacts.filter(c=>c.categorie===k).length}</span></button>`).join('');
  const top=L.filter(x=>x.s.tot).slice(0,5);
  return pageHead('Partenaires','Notaires, courtiers, diagnostiqueurs, syndics, artisans et confrères : coordonnées, dossiers échangés et classement.',canWrite?`<button class="pri" data-new="contacts" data-preset="${esc(JSON.stringify({categorie:cat==='Tous'?'Notaires':cat}))}">${ico('plus')} Nouveau partenaire</button>`:'')
   +`<div class="filters"><div class="seg" style="flex-wrap:wrap">${tabs}</div></div>`
   +(top.length?`<div class="card" style="margin-bottom:16px"><h3>Classement des dossiers échangés</h3><div class="bars">${top.map(x=>`<div class="r" data-open="contacts" data-id="${esc(x.id)}" style="cursor:pointer"><span>${esc(cName(x))}</span><i style="width:${x.s.tot/top[0].s.tot*100}%"></i><span class="num">${x.s.par.length} reçus · ${x.s.a.length} envoyés</span></div>`).join('')}</div></div>`:'')
   +`<div class="card"><div class="scroll"><table class="stack"><thead><tr><th>Partenaire</th><th>Catégorie</th><th>Spécialité · secteur</th><th>Téléphone</th><th class="num" title="Clients qu'il nous a envoyés">Nous a envoyé</th><th class="num" title="Clients que nous lui avons envoyés">Nous lui avons envoyé</th><th class="num">Total</th></tr></thead><tbody>
   ${L.map((x,i)=>`<tr data-open="contacts" data-id="${esc(x.id)}" tabindex="0"><td data-label="Partenaire"><span class="b">${x.s.tot&&i<3?'★ ':''}${esc(cName(x))}</span><div class="sub">${esc(x.email||'')}</div></td><td data-label="Catégorie">${tag(PART_LBL[x.categorie]||x.categorie)}</td><td data-label="Spécialité">${esc([x.specialite,x.secteur].filter(Boolean).join(' · '))}</td><td data-label="Téléphone">${esc(x.tel||'')}</td><td class="num" data-label="Reçus de lui">${x.s.par.length}</td><td class="num" data-label="Envoyés à lui">${x.s.a.length}</td><td class="num" data-label="Total"><b>${x.s.tot}</b></td></tr>`).join('')||'<tr><td colspan="7" class="sub">Aucun partenaire dans cette catégorie.</td></tr>'}</tbody></table></div>
   <p class="sub" style="margin-top:8px">« Nous a envoyé » : contacts et mandats dont le champ « Recommandé par » est ce partenaire. « Nous lui avons envoyé » : contacts, biens et ventes où il figure dans « Partenaires du dossier » (et, pour un notaire, les ventes où son nom est indiqué).</p></div>`}
function partExtra(r){const s=partStats(r);const row=x=>`<div class="it" data-open="${x.c}" data-id="${esc(x.id)}"><span class="dot n"></span><div class="g"><span class="b">${esc(lbl(x.c,x.id))}</span> <span class="sub">${esc(E[x.c].one)}</span></div></div>`;
  return`<div class="card" style="margin-bottom:12px"><h3>Dossiers échangés avec ce partenaire <span class="sub" style="font:500 13px Montserrat">${s.tot}</span></h3><div class="grid g2"><div><div class="sub" style="font-weight:600;margin-bottom:4px">Clients qu'il nous a envoyés (${s.par.length})</div><div class="list">${s.par.map(row).join('')||'<div class="sub">Aucun.</div>'}</div></div><div><div class="sub" style="font-weight:600;margin-bottom:4px">Clients que nous lui avons envoyés (${s.a.length})</div><div class="list">${s.a.map(row).join('')||'<div class="sub">Aucun.</div>'}</div></div></div></div>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-pcat]');if(!b)return;ui.partCat=b.dataset.pcat;render()});
/* apporteurs : commission de recommandation à la vente */
function apporteurDe(t){const m=S.mandats.find(x=>x.bienId===t.bienId&&x.recommandePar);if(m)return m.recommandePar;const b=byId('biens',t.bienId);
  for(const id of [...((b&&b.vendeurs)||[]),t.vendeurId,t.acquereurId].filter(Boolean)){const c=byId('contacts',id);if(c&&c.recommandePar)return c.recommandePar}return''}
async function recoOnSale(id,d){if(d.etape!=='Vente réalisée')return;const ap=d.commRecoA||apporteurDe(d);if(!ap)return;
  const pl=n((CFG.reglages&&CFG.reglages.commun&&CFG.reglages.commun.recoPlafond)||1000);
  const up={};if(!d.commRecoA)up.commRecoA=ap;if(!d.commRecoMontant)up.commRecoMontant=pl;if(!d.commRecoStatut)up.commRecoStatut='À verser';
  if(Object.keys(up).length)await put('transactions',id,up,{log:false});
  if(!byId('taches','reco-'+id))await put('taches','reco-'+id,{titre:`Commission de recommandation à verser à ${lbl('contacts',ap)}`,echeance:addTo(d.dateActe||today(),7),priorite:'Normale',statut:'À faire',contactId:ap,bienId:d.bienId||'',agent:d.agent||defAgent(),description:`Vente de ${lbl('biens',d.bienId)} conclue. Montant prévu : ${eur(up.commRecoMontant||d.commRecoMontant)} (modifiable dans la vente). Indiquez « Versée » et la date une fois réglée.`},{log:false})}
function recoCard(){const T=S.transactions.filter(t=>t.commRecoA&&agOk(t.agent||defAgent()));if(!T.length)return'';const av_=T.filter(t=>t.commRecoStatut!=='Versée'),ve=T.filter(t=>t.commRecoStatut==='Versée');
  return`<div class="card" style="margin-bottom:22px"><h3>Commissions de recommandation <span class="sub" style="font:500 13px Montserrat">à verser ${eur(av_.reduce((s,t)=>s+n(t.commRecoMontant),0))} · versées ${eur(ve.reduce((s,t)=>s+n(t.commRecoMontant),0))}</span></h3><div class="scroll"><table><thead><tr><th>Apporteur</th><th>Vente</th><th class="num">Montant</th><th>Statut</th><th class="num">Versée le</th></tr></thead><tbody>${T.map(t=>`<tr data-open="transactions" data-id="${esc(t.id)}" tabindex="0"><td>${esc(lbl('contacts',t.commRecoA))}</td><td>${bTag(t.bienId)}</td><td class="num">${eur(t.commRecoMontant)}</td><td>${tag(t.commRecoStatut||'À verser')}</td><td class="num">${dfr(t.commRecoDate)}</td></tr>`).join('')}</tbody></table></div></div>`}

/* =========================================================
   SIGNATURE DE L'AGENT (réglages) — utilisée par tous les messages
   ========================================================= */
function sigLines(ag){const r=rg(ag||defAgent());return[r.sigNom||ag,'Agent commercial indépendant','La Cabane Immobilière','Réseau 3G Immo',r.sigTel,r.sigEmail].filter(Boolean)}
const sigTxt=ag=>sigLines(ag).join('\n');

/* =========================================================
   5. RAPPEL CADEAUX CLIENTS (J-10 et jour de l'acte)
   ========================================================= */
async function giftTasks(id,d){const acte=d.dateActe||d.dateSignature;if(!acte||d.etape==='Annulée')return;
  const bl=lbl('biens',d.bienId),who=[...(((byId('biens',d.bienId)||{}).vendeurs)||[]),d.vendeurId,d.acquereurId].filter(Boolean).map(x=>lbl('contacts',x));
  const items=[['cad1-'+id,{titre:'Prévoir les cadeaux clients (vendeur et acquéreur)',echeance:(()=>{const x=addTo(acte,-10);return x<today()?today():x})(),priorite:'Normale',description:`Acte prévu le ${dfr(acte)} pour ${bl}. Clients : ${[...new Set(who)].join(', ')||'—'}.`}],
   ['cad2-'+id,{titre:'Remise des cadeaux',echeance:acte,priorite:'Normale',description:`Jour de l'acte : ${bl}.`}]];
  for(const[tid,t]of items){const o=byId('taches',tid);if(o&&o.echeance===t.echeance)continue;Object.assign(t,{statut:'À faire',bienId:d.bienId||'',contactId:d.vendeurId||'',agent:d.agent||defAgent()});try{await put('taches',tid,t,{log:false})}catch(_){}}}

/* =========================================================
   8. MAIL AU NOTAIRE
   ========================================================= */
/* ---------- onglet Notaires : ventes en cours ---------- */
const VENTE_FINIES=['Bien en commercialisation','Acte authentique signé','Vente finalisée','Annulée'];
function ventesEnCours(){const T=S.transactions.filter(mine).filter(t=>!VENTE_FINIES.includes(t.etape)&&!t.dateActe);
  const seen=new Set(T.map(t=>t.bienId));
  const B=S.biens.filter(mine).filter(b=>['Sous offre','Compromis signé','Acte authentique prévu'].includes(b.statut)&&!seen.has(b.id));
  return[...T.map(t=>({t,b:byId('biens',t.bienId)})),...B.map(b=>({t:null,b}))].filter(x=>x.b)}
function notCard(txt,ids,x){const nm=String(txt||'').trim();let c=(ids||[]).map(id=>byId('contacts',id)).find(Boolean)||(nm?notaireDe(nm):null);
  if(x&&(x.tel||x.email||x.adr)){c=Object.assign({},c||{nom:nm},x.tel?{tel:x.tel}:{},x.email?{email:x.email}:{},x.adr?{adresse:x.adr,cp:'',ville:''}:{})}
  if(!nm&&!c)return'<div class="sub late">Notaire à renseigner</div>';
  return`<div><b>${esc(nm||cName(c))}</b>${c&&nm&&!norm(nm).includes(norm(c.nom))?' <span class="sub">('+esc(cName(c))+')</span>':''}${c?coordLines(c):''}</div>`}
function coordLines(c){const tel=c.tel?`<a href="tel:${esc(telHref(c.tel))}">${esc(c.tel)}</a>`:'<span class="sub late">tél. manquant</span>';const mail=c.email?`<a href="mailto:${esc(c.email)}">${esc(c.email)}</a>`:'<span class="sub late">e-mail manquant</span>';
  const adr=[c.adresse,[c.cp,c.ville].filter(Boolean).join(' ')].filter(Boolean).join(', ').replace(/\s+/g,' ');
  return`<div class="sub" style="display:flex;flex-direction:column;gap:2px;margin-top:2px"><span>📞 ${tel}</span><span>✉️ ${mail}</span><span>📍 ${adr?`<a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(adr)}" target="_blank" rel="noopener">${esc(adr)}</a>`:'<span class="late">adresse manquante</span>'}</span></div>`}
function partyBlock(titre,ids){const C=[...new Set(ids.filter(Boolean))].map(id=>byId('contacts',id)).filter(Boolean);
  return`<div class="nb"><div class="nt">${titre}</div>${C.length?C.map(c=>`<div style="margin-bottom:6px"><span data-open="contacts" data-id="${esc(c.id)}" class="b" style="cursor:pointer;text-decoration:underline">${esc((c.civilite?c.civilite+' ':'')+cName(c))}</span>${coordLines(c)}</div>`).join(''):'<div class="sub late">À renseigner</div>'}</div>`}
function vNotaires(){const L=ventesEnCours().sort((x,y)=>String((x.t&&(x.t.dateSignature||x.t.datePret||x.t.dateCompromis))||'9').localeCompare(String((y.t&&(y.t.dateSignature||y.t.datePret||y.t.dateCompromis))||'9')));
  const cards=L.map(({t,b})=>{const pv=b.promesse||{};const tt=t||{};const ag=datesAgendaVente(b);
    const fai=n(tt.prixAccepte)||n(pv.prix)||n(tt.prixOffre)||n(b.prix);const hono=n(tt.honoraires)||n(pv.hono)||honoBien(Object.assign({},b,{prix:fai}));
    const chargeV=pv.honoCharge==='vendeur';const net=chargeV?fai:fai-hono;
    const vend=[tt.vendeurId,...(b.vendeurs||[])],acq=[tt.acquereurId,pv.acq1,pv.acq2];
    const etape=t?tt.etape:b.statut;const dates=[tt.dateOffre?'Offre acceptée le '+dfr(tt.dateOffre):pv.dateOffre?'Offre acceptée le '+dfr(pv.dateOffre):''].filter(Boolean);
    return`<div class="card ncard"><div class="nh">${bTag(b.id,true)}<span style="flex:1"></span>${tag(etape)}</div>
     ${dates.length?`<div class="sub" style="margin:6px 0 0">${esc(dates.join(' · '))}</div>`:''}
     <div class="ndates">${[['Promesse / compromis',tt.dateCompromis||tt.datePromesse||pv.datePromesse,ag.promesse],['Financement',null,null],['Acte authentique',tt.dateActe||tt.dateSignature||pv.dateActe,ag.acte]].map(([l,d0,A])=>{if(l==='Financement')return`<div><span class="sub">Financement</span>${tt.financementOk?'<b>Accepté ✓</b>':(tt.datePret||pv.datePret)?`<b>en attente</b><span class="sub" style="font-size:11px">limite le ${dfr(tt.datePret||pv.datePret)}</span>`:'<span class="late" style="font-weight:600">en attente</span>'}</div>`;const d=d0||(A&&A.date);const dist=l==='Acte authentique'?tt.acteDist:l.startsWith('Promesse')?tt.compDist:'';const qui=l==='Acte authentique'?tt.acteDistQui:tt.compDistQui;const autres=A?A.toutes.filter(x=>x!==d):[];return`<div><span class="sub">${l}</span>${d?`<b class="${d<today()&&l!=='Promesse de vente'&&!tt.dateActe?'late':''}">${dfr(d)}</b>${!d0&&A?`<span class="sub" style="font-size:11px">d'après l'agenda${A.heure?' · '+esc(A.heure):''}</span>`:''}${autres.length?`<span class="sub late" style="font-size:11px">autre date dans l'agenda : ${autres.map(dfr).join(', ')}</span>`:''}`:'<span class="late" style="font-weight:600">à renseigner</span>'}${dist==='Oui'?`<span class="sub" style="font-size:11px">à distance : ${esc((qui||[]).join(', ')||'à préciser')}</span>`:dist?'<span class="sub" style="font-size:11px">tous sur place</span>':''}</div>`}).join('')}</div>
     <div class="nprix"><div><span class="sub">Prix FAI</span><b>${fai?eur(fai):'–'}</b></div><div><span class="sub">Honoraires${chargeV?' (vendeur)':''}</span><b>${hono?eur(hono):'–'}</b></div><div><span class="sub">Net vendeur</span><b>${fai?eur(net):'–'}</b></div></div>
     <div class="ngrid">${partyBlock('Vendeur'+((b.vendeurs||[]).length>1?'s':''),vend)}<div class="nb"><div class="nt">Notaire du vendeur</div>${notCard(tt.notaireVendeur||pv.notVend||ag.notaire,[],{tel:tt.notVendTel,email:tt.notVendMail,adr:tt.notVendAdr})}</div>
      ${partyBlock('Acquéreur'+(acq.filter(Boolean).length>1?'s':''),acq)}<div class="nb"><div class="nt">Notaire de l'acquéreur</div>${notCard(tt.notaireAcquereur||pv.notAcq,[],{tel:tt.notAcqTel,email:tt.notAcqMail,adr:tt.notAcqAdr})}</div></div>
     <div class="acts" style="margin-top:10px;gap:8px">${t?`<button class="ghost sm" data-open="transactions" data-id="${esc(t.id)}">Compléter la vente</button>`:canWrite?`<button class="ghost sm" data-new="transactions" data-preset="${esc(JSON.stringify({bienId:b.id,etape:b.statut==='Sous offre'?'Offre acceptée':'Compromis signé',vendeurId:(b.vendeurs||[])[0]||'',prixAffiche:n(b.prix)||'',agent:b.agent||''}))}">Compléter la vente</button>`:''}<button class="ghost sm" data-open="biens" data-id="${esc(b.id)}">Fiche du bien</button><button class="ghost sm" data-notcopy="${esc(b.id)}|${esc(t?t.id:'')}">Copier les coordonnées</button></div></div>`}).join('');
  return pageHead('Notaires','Ventes en cours : coordonnées des vendeurs, des acquéreurs et de leurs notaires, prix FAI et net vendeur.')
   +(L.length?`<div class="nlist">${cards}</div>`:'<div class="empty">Aucune vente en cours. Les biens « Sous offre », « Compromis signé » ou « Acte authentique prévu » apparaissent ici.</div>')
   +`<p class="sub" style="margin-top:10px">Pour compléter un acquéreur, un notaire ou le prix accepté, cliquez sur « Compléter la vente ». Les coordonnées viennent des fiches contacts. Sans date saisie dans la vente, les dates de promesse et d'acte sont reprises des rendez-vous de l'agenda (« Signature compromis », « Signature acte authentique », ou un titre qui contient « compromis », « promesse » ou « acte » avec le nom du vendeur).</p>`+annuaireNotaires()}
function notairesTexte(b,t){const tt=t||{},pv=b.promesse||{};const fai=n(tt.prixAccepte)||n(pv.prix)||n(tt.prixOffre)||n(b.prix);const hono=n(tt.honoraires)||n(pv.hono)||honoBien(Object.assign({},b,{prix:fai}));const net=pv.honoCharge==='vendeur'?fai:fai-hono;
  const P=ids=>[...new Set(ids.filter(Boolean))].map(id=>byId('contacts',id)).filter(Boolean).map(c=>'- '+[(c.civilite?c.civilite+' ':'')+cName(c),c.tel,c.email].filter(Boolean).join(' – '));
  const desc=[b.type,b.surface?b.surface+' m²':'',anVille?anVille(b):b.ville].filter(Boolean).join(' · ');
  return[`${desc}${b.g3mandat?' (réf. '+b.g3mandat+')':''}`,`Prix FAI : ${fai?eur(fai):'–'} · Honoraires : ${hono?eur(hono):'–'} · Net vendeur : ${fai?eur(net):'–'}`,`Promesse de vente : ${(tt.dateCompromis||pv.datePromesse)?dfr(tt.dateCompromis||pv.datePromesse):'à renseigner'} · Obtention du prêt : ${(tt.datePret||pv.datePret||tt.finConditions)?dfr(tt.datePret||pv.datePret||tt.finConditions):'à renseigner'} · Acte : ${(tt.dateActe||tt.dateSignature||pv.dateActe)?dfr(tt.dateActe||tt.dateSignature||pv.dateActe):'à renseigner'}`,'','VENDEUR(S)',...P([tt.vendeurId,...(b.vendeurs||[])]),`Notaire du vendeur : ${tt.notaireVendeur||pv.notVend||'à renseigner'}`,'','ACQUÉREUR(S)',...P([tt.acquereurId,pv.acq1,pv.acq2]),`Notaire de l'acquéreur : ${tt.notaireAcquereur||pv.notAcq||'à renseigner'}`].join('\n')}

/* ---------- mail au notaire : préparation de la promesse / du compromis de vente ---------- */
let PV=null;
const pvCiv=c=>c?((c.civilite?c.civilite+' ':'')+[c.prenom,c.nom].filter(Boolean).join(' ')).trim()||cName(c):'';
function pvParty(c){if(!c)return'';const nee=c.civilite==='Madame'?'née':'né';return[pvCiv(c),c.dateNaissance||c.lieuNaissance?`${nee}${c.dateNaissance?' le '+dfr(c.dateNaissance):''}${c.lieuNaissance?' à '+c.lieuNaissance:''}`:'',[c.situationFamiliale,c.regimeMatrimonial].filter(Boolean).join(', '),c.profession,c.tel,c.email,[c.adresse,c.cp,c.ville].filter(Boolean).join(' ')].filter(Boolean).join(' – ')}
function pvInit(b){const T=S.transactions.filter(t=>t.bienId===b.id).sort((x,y)=>String(y.dateOffre||y.creeLe||'').localeCompare(String(x.dateOffre||x.creeLe||'')))[0]||{};
  const N=notairesDe(Object.assign({bienId:b.id},T));const sv=b.promesse||{};const prix=n(T.prixAccepte)||n(T.prixOffre)||n(b.prix);const hono=n(T.honoraires)||honoBien(Object.assign({},b,{prix}));
  return Object.assign({not:N[0]?N[0].id:'',notAutre:'',notAcq:T.notaireAcquereur||'',notVend:T.notaireVendeur||'',acq1:T.acquereurId||'',acq2:(T.coAcquereurs||[])[0]||'',prix:prix||'',hono:hono||'',honoCharge:'acquéreur',
    depot:'',financement:T.montantPret===0?'Comptant':'Prêt',pret:T.montantPret||'',duree:T.dureePret||'',taux:T.tauxPret||'',apport:T.apportPerso||'',datePret:T.datePret||T.finConditions||'',dateOffre:T.dateOffre||'',datePromesse:T.dateCompromis||'',dateActe:T.dateSignature||'',mobilier:'',valMobilier:'',autresCond:T.conditions||'',obs:''},sv,{docs:null})}
function pvMail(b){const p=PV,ag=b.agent||defAgent();const V=(b.vendeurs||[]).map(id=>byId('contacts',id)).filter(Boolean),A=[p.acq1,p.acq2].filter(Boolean).map(id=>byId('contacts',id)).filter(Boolean);
  const nt=byId('contacts',p.not);const adr=[b.adresse,[b.cp,b.ville].filter(Boolean).join(' ')].filter(Boolean).join(', ')||'[adresse du bien]';
  const prix=n(p.prix),hono=n(p.hono),net=p.honoCharge==='acquéreur'?prix-hono:prix;const e=v=>v?eur(v):'[à compléter]';const d=v=>v?dfr(v):'[à compléter]';
  const desc=[b.type,b.pieces?b.pieces+' pièces':'',b.surface?b.surface+' m²':'',b.terrain?'terrain de '+nf.format(b.terrain)+' m²':''].filter(Boolean).join(', ');
  const ref=String(b.g3mandat||'');const mandat=S.mandats.find(m=>m.bienId===b.id);
  const docs=[...(p.docs||[])].map(id=>byId('documents',id)).filter(Boolean);
  const fin=p.financement==='Comptant'?'Achat comptant, sans recours à un prêt (l\'acquéreur le reconnaîtra par une mention manuscrite).':`Condition suspensive d'obtention d'un prêt de ${e(n(p.pret))}${p.duree?' sur '+p.duree+' ans':''}${p.taux?' au taux maximum de '+String(p.taux).replace('.',',')+' % (hors assurance)':''}${p.apport?', avec un apport personnel de '+e(n(p.apport)):''}. Date limite d'obtention du prêt : ${d(p.datePret)}.`;
  const sujet=`Préparation de la promesse de vente – ${V.map(c=>c.nom).filter(Boolean).join(' / ')||'vendeur'} / ${A.map(c=>c.nom).filter(Boolean).join(' / ')||'acquéreur'} – ${adr}`;
  const L=[`Bonjour Maître${nt&&nt.nom?' '+nt.nom:''},`,'§',
   `Une offre d'achat ayant été acceptée${p.dateOffre?' le '+dfr(p.dateOffre):''}, je vous remercie de bien vouloir préparer la promesse de vente (compromis) concernant le bien suivant :`,'§',
   'LE BIEN',`- ${desc||'[type et surface]'}`,`- Adresse : ${adr}`,b.cadastre?`- Références cadastrales : ${b.cadastre.commune||''}, ${cadRef(b.cadastre)} (contenance ${nf.format(n(b.cadastre.contenance))} m²)`:'',ref?`- Référence de l'annonce : ${ref}`:'',mandat&&mandat.numero?`- Mandat de vente n° ${mandat.numero}${mandat.type?' ('+mandat.type.toLowerCase()+')':''}${mandat.dateSignature?' signé le '+dfr(mandat.dateSignature):''}`:'',b.dpe?`- DPE : classe ${b.dpe}${b.ges?', GES '+b.ges:''}`:'',b.copro!==false&&(b.copro||b.type==='Appartement')?'- Bien en copropriété':'','§',
   `VENDEUR${V.length>1?'S':''}`,...(V.length?V.map(c=>'- '+pvParty(c)):['- [à compléter]']),p.notVend?`- Notaire du vendeur : ${p.notVend}`:'','§',
   `ACQUÉREUR${A.length>1?'S':''}`,...(A.length?A.map(c=>'- '+pvParty(c)):['- [à compléter]']),p.notAcq?`- Notaire de l'acquéreur : ${p.notAcq}`:'','§',
   'CONDITIONS FINANCIÈRES',`- Prix de vente : ${e(prix)}${hono?(p.honoCharge==='acquéreur'?` honoraires de négociation inclus, soit ${e(net)} net vendeur`:' net vendeur'):''}`,
   hono?`- Honoraires de négociation : ${e(hono)} TTC à la charge ${p.honoCharge==='acquéreur'?'de l\'acquéreur':'du vendeur'}, payables le jour de l'acte authentique`:'',
   `- Dépôt de garantie / séquestre : ${e(n(p.depot))}`,p.mobilier?`- Mobilier inclus : ${p.mobilier}${p.valMobilier?' (valeur estimée '+e(n(p.valMobilier))+')':''}`:'','§',
   'FINANCEMENT ET CONDITIONS SUSPENSIVES',`- ${fin}`,p.autresCond?`- Autres conditions : ${p.autresCond}`:'','§',
   'CALENDRIER SOUHAITÉ',`- Signature de la promesse : ${p.datePromesse?'le '+dfr(p.datePromesse)+' ou dès que possible':'dès que possible'}`,`- Signature de l'acte authentique : ${p.dateActe?'vers le '+dfr(p.dateActe):'[à convenir]'}`,'§',
   docs.length?'PIÈCES JOINTES':'',...docs.map(x=>'- '+(x.nom||x.fichier)),docs.length?'§':'',
   p.obs?`Observations : ${p.obs}`:'',p.obs?'§':'',
   'Je reste à votre disposition pour vous transmettre tout document complémentaire (titre de propriété, diagnostics, documents de copropriété, pièces d\'identité) et pour convenir d\'une date de signature.','§',
   'Bien cordialement,','§',sigTxt(ag)];
  const corps=L.filter(x=>x!=='').map(x=>x==='§'?'':x).join('\n').replace(/\n{3,}/g,'\n\n');
  return{sujet,corps,to:nt&&nt.email||p.notAutre||''}}
async function openPromesse(b){PV=pvInit(b);PV.bienId=b.id;
  const ids=new Set([...(b.vendeurs||[]),PV.acq1].filter(Boolean));PV.docs=new Set();
  const m=pvMail(b);const txt='Objet : '+m.sujet+'\n\n'+m.corps;
  await ask(`<h2>Mail au notaire – promesse de vente</h2><textarea id="pvTout" style="width:100%;min-height:440px;font:inherit;line-height:1.45">${esc(txt)}</textarea>
   <div class="acts" style="margin-top:10px"><button class="pri" data-pvgo="copy">Copier le mail</button></div>`,'Fermer',false,'');
  PV=null}
document.addEventListener('input',e=>{if(!PV)return;const t=e.target;if(t.dataset&&t.dataset.pv){PV[t.dataset.pv]=t.value;PV.draw&&PV.draw()}});
document.addEventListener('change',e=>{if(!PV)return;const t=e.target;if(t.dataset&&t.dataset.pv){PV[t.dataset.pv]=t.value;PV.draw&&PV.draw()}if(t.dataset&&t.dataset.pvdoc){t.checked?PV.docs.add(t.dataset.pvdoc):PV.docs.delete(t.dataset.pvdoc);PV.draw&&PV.draw()}});
document.addEventListener('click',async e=>{const x=e.target.closest('[data-pvgo]');if(!x||!PV)return;e.stopPropagation();const k=x.dataset.pvgo;
  if(k==='copy'){const t=$('#pvTout');try{await navigator.clipboard.writeText(t?t.value:'');toast('Mail copié')}catch(_){if(t){t.select()}toast('Copie refusée : le texte est sélectionné, faites Cmd + C')}return}},true);

let MN=null;
function notairesDe(t){const P=[...(t.partenaires||[]),...((byId('biens',t.bienId)||{}).partenaires||[])].map(id=>byId('contacts',id)).filter(c=>c&&c.categorie==='Notaires');
  const txt=[t.notaireVendeur,t.notaireAcquereur].filter(Boolean);txt.forEach(x=>{const c=S.contacts.find(c=>c.categorie==='Notaires'&&norm(c.nom).length>2&&norm(x).includes(norm(c.nom)));if(c&&!P.includes(c))P.push(c)});return P}
function partyLine(c){return c?[cName(c),c.tel,c.email,[c.adresse,c.cp,c.ville].filter(Boolean).join(' ')].filter(Boolean).join(' – '):''}
function mailNotaire(t,docIds,notId){const b=byId('biens',t.bienId)||{},ag=t.agent||b.agent||defAgent();
  const V=[...new Set([...(b.vendeurs||[]),t.vendeurId].filter(Boolean))].map(id=>byId('contacts',id)).filter(Boolean),A=[t.acquereurId].filter(Boolean).map(id=>byId('contacts',id)).filter(Boolean);
  const vn=V.map(c=>cName(c)).join(' et ')||'[vendeur(s)]',an=A.map(c=>cName(c)).join(' et ')||'[acquéreur(s)]',adr=[b.adresse,[b.cp,b.ville].filter(Boolean).join(' ')].filter(Boolean).join(', ')||'[adresse du bien]';
  const nt=byId('contacts',notId);const docs=docIds.map(id=>byId('documents',id)).filter(Boolean);
  const autres=notairesDe(t).filter(c=>c.id!==notId).map(partyLine);const txtN=[t.notaireVendeur&&'Notaire du vendeur : '+t.notaireVendeur,t.notaireAcquereur&&'Notaire de l\'acquéreur : '+t.notaireAcquereur].filter(Boolean);
  const sujet=`Vente ${vn} / ${an} – ${adr}`;
  const corps=`Bonjour Maître${nt&&nt.nom?' '+nt.nom:''},\n\nJe vous prie de trouver ci-joint les documents relatifs à la vente de ${vn} à ${an}, portant sur le bien situé ${adr}${n(t.prixAccepte)?`, au prix de ${eur(t.prixAccepte)}`:''}.\n\nPièces jointes :\n${docs.length?docs.map(d=>'- '+(d.nom||d.fichier)).join('\n'):'- (aucune pièce cochée)'}\n\nJe vous remercie de bien vouloir me tenir informée de la date de signature${t.etape&&/Compromis|Offre/.test(t.etape)?' du compromis puis de l\'acte authentique':' de l\'acte authentique'}.\n\nCoordonnées des parties :\nVendeur${V.length>1?'s':''} :\n${V.map(c=>'- '+partyLine(c)).join('\n')||'- à compléter'}\nAcquéreur${A.length>1?'s':''} :\n${A.map(c=>'- '+partyLine(c)).join('\n')||'- à compléter'}${autres.length||txtN.length?`\nAutres notaires :\n${[...autres,...txtN].map(x=>'- '+x).join('\n')}`:''}\n\nJe reste à votre disposition pour tout complément.\n\nBien cordialement,\n\n${sigTxt(ag)}`;
  return{sujet,corps,to:nt&&nt.email||''}}
async function openMailNotaire(t){const b=byId('biens',t.bienId)||{};const N=notairesDe(t);
  const ids=new Set([t.vendeurId,t.acquereurId,...(b.vendeurs||[])].filter(Boolean));
  const D=S.documents.filter(d=>d.transactionId===t.id||(d.bienId&&d.bienId===t.bienId)||(d.contactId&&ids.has(d.contactId)));
  MN={t,docs:new Set(D.map(d=>d.id)),not:N[0]?N[0].id:''};
  const draw=()=>{if(!MN||!$('#mnSujet'))return;const m=mailNotaire(t,[...MN.docs],MN.not);$('#mnSujet').value=m.sujet;$('#mnCorps').value=m.corps;MN.to=m.to};MN.redraw=draw;setTimeout(draw,30);
  await ask(`<h2>Mail au notaire</h2>
   <div class="form" style="margin-bottom:8px"><label>Notaire destinataire<select id="mnNot">${N.map(c=>`<option value="${esc(c.id)}">${esc(cName(c))}${c.email?' · '+esc(c.email):' · sans e-mail'}</option>`).join('')}<option value="" ${N.length?'':'selected'}>Autre (à saisir dans la messagerie)</option></select></label></div>
   <div class="sub" style="font-weight:600;margin:6px 0">Pièces jointes du dossier (cochez celles à envoyer)</div>
   <div style="max-height:140px;overflow:auto">${D.length?D.map(d=>`<label style="display:flex;gap:8px;align-items:center;font-size:13px;margin:3px 0"><input type="checkbox" data-mndoc="${esc(d.id)}" checked style="width:auto;min-height:0"> ${esc(d.nom||d.fichier)} <span class="sub">${esc(d.categorie||'')}</span></label>`).join(''):'<div class="sub">Aucun document dans le dossier (bien, vente, vendeurs, acquéreur). Ajoutez-les dans Documents.</div>'}</div>
   <label class="sub" style="display:block;margin-top:10px">Objet<input id="mnSujet" style="width:100%"></label>
   <label class="sub" style="display:block;margin-top:8px">Message<textarea id="mnCorps" style="width:100%;min-height:240px;font:inherit"></textarea></label>
   <div class="acts" style="gap:8px;margin-top:10px"><button class="pri sm" data-mn="mail">Ouvrir dans la messagerie</button><button class="ghost sm" data-mn="copy">Copier le message</button></div>
   <p class="sub">Les pièces jointes sont à joindre dans la messagerie (téléchargez-les depuis Documents).</p>`,'Fermer',false,'');
  MN=null}
document.addEventListener('change',e=>{if(!MN)return;const t=e.target;if(t.id==='mnNot'){MN.not=t.value;MN.redraw&&MN.redraw()}if(t.dataset&&t.dataset.mndoc){t.checked?MN.docs.add(t.dataset.mndoc):MN.docs.delete(t.dataset.mndoc);MN.redraw&&MN.redraw()}});
document.addEventListener('click',async e=>{const b=e.target.closest('[data-mn]');if(!b||!MN)return;e.stopPropagation();const s=$('#mnSujet').value,c=$('#mnCorps').value;
  if(b.dataset.mn==='copy'){try{await navigator.clipboard.writeText('Objet : '+s+'\n\n'+c);toast('Message copié')}catch(_){toast('Copie refusée')}return}
  const a=document.createElement('a');a.href=`mailto:${encodeURIComponent(MN.to||'')}?subject=${encodeURIComponent(s)}&body=${encodeURIComponent(c)}`;document.body.appendChild(a);a.click();a.remove()},true);

/* =========================================================
   2. COÛT DE RÉNOVATION
   ========================================================= */
const COM=()=>Object.assign({renoM2:1500,recoPlafond:1000},(CFG.reglages&&CFG.reglages.commun)||{});

function travaux(b){if(!b||!['À rénover','À rafraîchir'].includes(b.etatBien))return null;const s=n(b.surface);if(!s)return{manque:'surface'};
  const coef=b.renoCoef===''||b.renoCoef==null?(b.etatBien==='À rafraîchir'?40:100):n(b.renoCoef);const m2=COM().renoM2;const budget=Math.round(s*m2*coef/100);
  const fai=n(b.prix),net=n(b.prixNet)||(fai?fai-honoBien(b):0),notaire=Math.round(net*0.08);return{s,coef,m2,budget,fai,notaire,total:fai?fai+notaire+budget:0}}
function travauxCard(b){const t=travaux(b);if(!t)return'';if(t.manque)return`<div class="card" style="margin-bottom:12px"><h3>Budget travaux estimé</h3><div class="sub">Renseignez la surface habitable pour estimer le budget travaux.</div></div>`;
  return`<div class="card" style="margin-bottom:12px"><h3>Budget travaux estimé <span class="sub" style="font:500 13px Montserrat">${esc(b.etatBien)}</span></h3><div class="kpis" style="margin:0">
   <div class="kpi"><b>${eur(t.budget)}</b><span>${nf.format(t.s)} m² × ${eur(t.m2)} × ${t.coef} %</span></div>${t.fai?`<div class="kpi"><b>${eur(t.fai)}</b><span>Prix F.A.I.</span></div><div class="kpi"><b>${eur(t.notaire)}</b><span>Frais de notaire (8 % du net vendeur)</span></div><div class="kpi alert"><b>${eur(t.total)}</b><span>Prix total avec travaux</span></div>`:''}</div>
   <p class="sub" style="margin:8px 0 0">Coût au m² modifiable dans Paramètres. Coefficient (% de rénovation) modifiable sur la fiche du bien : 100 % pour une rénovation complète, 40 % par défaut pour un rafraîchissement.</p></div>`}

/* =========================================================
   9. OBJECTIFS ANNUELS
   ========================================================= */
function objData(y){y=y||today().slice(0,4);const ags=ui.agent==='Tout'?AG:[ui.agent];const ok=a=>ags.includes(a||defAgent());
  const AF=affaires().filter(a=>a.etat==='Vendu'&&String(a.date).startsWith(y)&&ags.includes(a.agent));
  const val={ca:AF.reduce((s,a)=>s+a.net,0),ventes:new Set(AF.map(a=>a.bienId)).size,
    mandats:S.mandats.filter(m=>ok(m.agent)&&String(m.dateSignature||m.dateDebut||'').startsWith(y)).length,
    estimations:S.estimations.filter(e=>ok(e.agent)&&EST_STATUTS.indexOf(e.statut)>=2&&e.statut!=='Sans suite'&&String(e.dateRdv||e.creeLe).startsWith(y)).length};
  const obj={ca:ags.reduce((s,g)=>s+n(rg(g).objectif),0),ventes:ags.reduce((s,g)=>s+n(rg(g).objVentes),0),mandats:ags.reduce((s,g)=>s+n(rg(g).objMandats),0),estimations:ags.reduce((s,g)=>s+n(rg(g).objEstimations),0)};
  return{val,obj,y}}
function objCard(){const{val,obj,y}=objData();const L=[['ca','Chiffre d\'affaires net',eur],['mandats','Mandats',v=>nf.format(v)],['ventes','Ventes',v=>nf.format(v)],['estimations','Estimations',v=>nf.format(v)]].filter(x=>obj[x[0]]);
  const now=new Date(),cur=String(now.getFullYear())===y,start=new Date(+y,0,1),end=new Date(+y+1,0,1),frac=cur?Math.max(.02,(now-start)/(end-start)):1,mLeft=cur?12-now.getMonth():0;
  if(!L.length&&page()==='tableau')return'';
  if(!L.length)return`<div class="card"><h3>Objectifs ${y}</h3><div class="sub">Fixez vos objectifs annuels (chiffre d'affaires, mandats, ventes, estimations) dans Paramètres.${canWrite?' <button class="more" data-go="parametres">Paramètres →</button>':''}</div></div>`;
  return`<div class="card"><h3>Objectifs ${y} <span class="sub" style="font:500 13px Montserrat">${ui.agent==='Tout'?'Manon et Nathalie':esc(ui.agent)}</span></h3>${L.map(([k,l,f])=>{const v=val[k],o=obj[k],pc=Math.round(v/o*100),proj=cur?v/frac:v,rest=Math.max(0,o-v);
    return`<div style="margin:10px 0"><div style="display:flex;justify-content:space-between;gap:8px;font-size:13px"><b>${l}</b><span><b>${f(v)}</b> / ${f(o)} · ${pc} %</span></div><div class="meter"><i class="${pc>=100?'':pc<frac*100*0.8?'hot':''}" style="width:${Math.min(100,pc)}%"></i></div>
     <div class="sub">${rest?`Reste ${f(Math.round(rest))}`:'Objectif atteint'}${cur?` · projection fin ${y} au rythme actuel : <b>${f(Math.round(proj))}</b>${rest&&mLeft?` · à faire : <b>${f(Math.ceil(rest/mLeft*(k==='ca'?1:10))/(k==='ca'?1:10))}</b> par mois`:''}`:''}</div></div>`}).join('')}</div>`}

/* =========================================================
   16. DOCUMENTS DÉPOSÉS → FICHES DU BIEN (diagnostics, copropriété, plan, descriptive, synthétique)
   Lecture locale des PDF (texte) + vérification par l'agent avant génération. Rien n'est inventé :
   les champs non trouvés restent vides et n'apparaissent pas dans les fiches acquéreurs.
   ========================================================= */
const DIAG_F=[['carrez','Surface loi Carrez (m²)'],['habitable','Surface habitable (m²)'],['annee','Année de construction'],['dpe','Classe énergie (A à G)'],['ges','Classe climat GES (A à G)'],['conso','Consommation (kWh/m²/an)'],['emis','Émissions (kg CO₂/m²/an)'],['coutMin','Coût annuel de l\'énergie : minimum (€)'],['coutMax','Coût annuel de l\'énergie : maximum (€)'],['dpeRef','N° du DPE (ADEME)'],['dpeDate','Date du DPE'],['diagnostiqueur','Diagnostiqueur (cabinet, nom)'],
  ['t_dpe','DPE : résultat et travaux recommandés (avec coûts)','a'],['t_elec','Électricité : chaque anomalie (laquelle, où, ce que cela implique)','a'],['t_amiante','Amiante : logement et parties communes','a'],['t_termites','Termites','a'],['t_erp','État des risques (ERP)','a'],['t_gaz','Gaz : chaque anomalie','a'],['t_plomb','Plomb (CREP), si concerné','a'],['t_autre','Autres diagnostics (Carrez, assainissement, mérule…)','a'],['conclusion','En conclusion','a'],['refs','Références des rapports (un par ligne)','a']];
const COPRO_F=[['chargesT','Charges courantes par trimestre (€)'],['annee','Année de construction'],['marquants','Éléments marquants (bandeau)','a'],['residence','La résidence (lots, bâtiments, équipements)','a'],['syndic','Syndic'],['asl','ASL / association syndicale'],['exercice','Exercice comptable'],['appels','Appels de fonds (périodicité, dates)'],['t1','Charges du lot : 1er trimestre (€)'],['t2','2e trimestre (€)'],['t3','3e trimestre (€)'],['t4','4e trimestre (€)'],['reelles','Charges réelles et évolution','a'],['travauxFaits','Travaux déjà réalisés','a'],['ag','Décisions des dernières AG','a'],['pppt','PPPT : explication et situation de la copropriété','a'],['projets','Projets à suivre / points à connaître','a'],['asavoir','À savoir (location saisonnière, règles de la résidence)','a'],['conclusion','En conclusion','a'],['docs','Documents utilisés (un par ligne)','a']];
async function pdfTextOf(file){try{return await pdfText(file)}catch(_){return''}}
const rx1=(t,re,f=x=>x)=>{const m=t.match(re);return m?f(m[1]).toString().trim():''};
const frN=s=>String(s).replace(/\s/g,'').replace(',','.');
function extractDiag(t){const o={};const T=t.replace(/ /g,' ');
  o.carrez=rx1(T,/(?:loi\s+)?carrez[^\d]{0,60}(\d{1,4}(?:[.,]\d{1,2})?)\s*m/i,frN);o.habitable=rx1(T,/surface\s+habitable[^\d]{0,40}(\d{1,4}(?:[.,]\d{1,2})?)\s*m/i,frN);
  o.annee=rx1(T,/ann[ée]e\s+de\s+construction[^\d]{0,30}((?:18|19|20)\d{2})/i);
  o.dpeRef=rx1(T,/N°\s*(?:DPE|ADEME)?\s*:?\s*(\d{4}[A-Z]\d{7}[A-Z])/i);o.dpeDate=rx1(T,/[ée]tabli(?:ssement)?\s+le\s*:?\s*(\d{2}\/\d{2}\/\d{4})/i);
  o.conso=rx1(T,/(\d{1,3})\s*kWh\/m²?[\s.]*an/i);o.emis=rx1(T,/(\d{1,3})\s*kg\s*CO.?\s*\/m²?[\s.]*an/i);
  const c=T.match(/entre\s+(\d[\d\s]{1,7})\s*€\s*et\s+(\d[\d\s]{1,7})\s*€/i);if(c){o.coutMin=c[1].replace(/\s/g,'');o.coutMax=c[2].replace(/\s/g,'')}
  o.dpe=rx1(T,/classe\s+(?:[ée]nergie|DPE|[ée]nerg[ée]tique)\s*:?\s*([A-G])\b/i);o.ges=rx1(T,/classe\s+(?:climat|GES|[ée]missions?)\s*:?\s*([A-G])\b/i);
  const lines=T.split(/\n+/).map(x=>x.trim()).filter(Boolean);const pick=(re,max=8)=>lines.filter(l=>re.test(l)).slice(0,max).join('\n');
  o.t_elec=pick(/^B\.?\d|anomalie.*(?:électri|install)|(?:électri|install).*anomalie/i);o.t_gaz=pick(/^A[12]\b|anomalie.*gaz|gaz.*anomalie/i,6);
  o.t_amiante=pick(/amiante/i,4);o.t_termites=pick(/termite/i,3);o.t_erp=pick(/(?:sismicit|radon|inondation|PPR|risque)/i,5);o.t_plomb=pick(/plomb|CREP/i,3);
  o.diagnostiqueur=rx1(T,/(?:cabinet|soci[ée]t[ée]|diagnostiqueur)\s*:?\s*([A-Z][^\n]{2,50})/);
  return o}
function extractCopro(t){const o={};const T=t.replace(/ /g,' ');o.syndic=rx1(T,/syndic\s*:?\s*([A-Z][^\n,]{2,60})/);o.exercice=rx1(T,/exercice\s+(?:du\s+)?([0-9\/]{8,10}\s*(?:au|-)\s*[0-9\/]{8,10})/i);
  o.annee=rx1(T,/(?:construit|construction)[^\d]{0,30}((?:18|19|20)\d{2})/i);const ap=T.match(/(?:appel\s+de\s+fonds|provision)[^\n€]{0,80}?(\d[\d\s]{0,6}[.,]\d{2})\s*€/i);if(ap)o.chargesT=frN(ap[1]);
  if(/PPPT|plan\s+pluriannuel/i.test(T))o.pppt=(T.match(/[^\n]*(?:PPPT|plan pluriannuel)[^\n]*/gi)||[]).slice(0,3).join('\n');
  o.ag=(T.match(/[^\n]*(?:r[ée]solution|adopt[ée]e|vote)[^\n]*/gi)||[]).slice(0,6).join('\n');return o}
function contradictions(b,o,map){const L=[];for(const[k,bk,lab]of map){const a=o[k],v=b[bk];if(a&&v&&String(frN(a)).toLowerCase()!==String(frN(v)).toLowerCase())L.push(`${lab} : document ${a} / fiche du bien ${v}`)}return L}
const DIAG_MAP=[['annee','annee','Année de construction'],['dpe','dpe','Classe énergie'],['ges','ges','Classe GES'],['habitable','surface','Surface habitable'],['carrez','carrez','Surface Carrez'],['coutMin','coutMin','Coût énergie min.'],['coutMax','coutMax','Coût énergie max.']];
async function ficheEditor(title,F,o,warn,note){
  const h=`<h2>${esc(title)}</h2>${note?`<p class="sub">${note}</p>`:''}${warn&&warn.length?`<div class="banner" style="margin:8px 0"><span class="g"><b>À vérifier — données contradictoires</b><br>${warn.map(esc).join('<br>')}</span></div>`:''}
   <div style="max-height:58vh;overflow:auto;padding-right:4px"><div class="form">${F.map(([k,l,t])=>t==='a'?`<label class="w">${esc(l)}<textarea data-fe="${k}" style="min-height:70px">${esc(o[k]||'')}</textarea></label>`:`<label>${esc(l)}<input data-fe="${k}" value="${esc(o[k]||'')}"></label>`).join('')}</div></div>`;
  const ok=await new Promise(res=>{ask(h,'Enregistrer et générer le PDF').then(res);});
  if(!ok)return null;return o}
function feRead(){const o={};document.querySelectorAll('[data-fe]').forEach(e=>o[e.dataset.fe]=e.value.trim());return o}
/* le modal se ferme au clic : on lit les valeurs juste avant */
document.addEventListener('click',e=>{const b=e.target.closest('#mbox [data-m="1"]');if(b&&document.querySelector('#mbox [data-fe]'))window.__fe=feRead()},true);
async function editAndGen(kind,b,o,warn){const F=kind==='diag'?DIAG_F:COPRO_F;
  const ok=await ficheEditor(kind==='diag'?'Fiche diagnostics : vérifiez avant génération':'Fiche copropriété : vérifiez avant génération',F,o,warn,'Les champs vides n\'apparaîtront pas dans la fiche. Rien n\'est déduit automatiquement au-delà de ce qui est lu dans les documents : complétez et corrigez si besoin.');
  if(!ok)return;const v=window.__fe||{};window.__fe=null;
  const up={[kind]:v};if(kind==='diag'){if(v.dpe)up.dpe=v.dpe.toUpperCase();if(v.ges)up.ges=v.ges.toUpperCase();if(v.annee&&!b.annee)up.annee=+v.annee;if(v.carrez)up.carrez=+v.carrez;if(v.habitable&&!b.surface)up.surface=+v.habitable;if(v.coutMin)up.coutMin=+v.coutMin;if(v.coutMax)up.coutMax=+v.coutMax}
  if(kind==='copro'&&v.chargesT&&!b.charges)up.charges=Math.round(n(v.chargesT)*4);
  up.fichesARegen=(b.fichesARegen||[]).filter(x=>x!==kind&&x!=='synth');await put('biens',b.id,up,{log:false});
  const nb=Object.assign({},b,up);if(kind==='diag')await pdfDiag(nb);else await pdfCopro(nb)}
async function deposerDoc(b){if(!assets)return toast('Dépôt indisponible dans cette vue');
  const type=await new Promise(res=>{ask(`<h2>Déposer un document</h2><p class="sub">Choisissez le type de document : le CRM lit le PDF, vous montre ce qu'il a trouvé pour vérification, puis prépare la fiche.</p><div class="form"><label class="w">Type<select id="ddType"><option value="diag">Rapport de diagnostics (DDT complet)</option><option value="copro">Documents de copropriété (appels de fonds, PV d'AG, PPPT…)</option><option value="plan">Plan du bien (image ou PDF)</option><option value="fiche">Fiche descriptive remplie (PDF)</option><option value="autre">Autre document</option></select></label></div>`,'Choisir le fichier').then(ok=>res(ok?($('#ddType')||{}).value||window.__ddType:null))});
  if(!type)return;const files=await pickFiles(type==='plan'?'image/*,application/pdf':'application/pdf,image/*',true);if(!files.length)return;
  const cat={diag:'Diagnostics',copro:'Copropriété',plan:'Plans',fiche:'Mandats',autre:'Autre'}[type];
  for(const f of files){try{toast('Envoi de '+f.name+'…');const r=await assets.upload(f,{type:f.type||'application/pdf'});await put('documents',null,{nom:f.name.replace(/\.[^.]+$/,''),categorie:cat,agent:defAgent(),assetId:r.id,fichier:f.name,mime:r.contentType,taille:r.sizeBytes,bienId:b.id},{log:false})}catch(e){toast(upErr(e))}}
  if(type==='autre')return toast('Document ajouté');
  if(type==='plan'){if(b.diag)return planEnergie(b,files[0]);toast('Plan ajouté. Renseignez la fiche diagnostics pour l\'encart énergie.');return planEnergie(b,files[0])}
  if(type==='fiche')return importFicheRemplie(b,files[0]);
  let txt='';for(const f of files)if(/pdf/i.test(f.type)||/\.pdf$/i.test(f.name))txt+=await pdfTextOf(f)+'\n';
  if(txt.replace(/\s/g,'').length<200)toast('Document scanné ou illisible : complétez les champs à la main');
  const ex=type==='diag'?extractDiag(txt):extractCopro(txt);const prev=b[type]||{};
  const o=Object.assign({},prev);for(const[k,v]of Object.entries(ex))if(v&&!o[k])o[k]=v;
  if(type==='diag'){const dl=S.documents.filter(d=>d.bienId===b.id&&d.categorie==='Diagnostics').map(d=>d.nom);if(!o.refs)o.refs=dl.join('\n')}else{const dl=S.documents.filter(d=>d.bienId===b.id&&d.categorie==='Copropriété').map(d=>d.nom);o.docs=dl.join('\n')}
  const warn=type==='diag'?contradictions(b,ex,DIAG_MAP):contradictions(b,ex,[['annee','annee','Année de construction']]);
  if(b[type]){await put('biens',b.id,{fichesARegen:[...new Set([...(b.fichesARegen||[]),type,'synth'])]},{log:false});toast('Nouveau document : les fiches concernées sont à régénérer')}
  await editAndGen(type,byId('biens',b.id)||b,o,warn)}
async function importFicheRemplie(b,f){try{await loadLib(PDFLIB_URL);const doc=await PDFLib.PDFDocument.load(await f.arrayBuffer(),{ignoreEncryption:true});const d={};
    for(const fl of doc.getForm().getFields()){const k=fl.getName();try{if(typeof fl.isChecked==='function'){if(fl.isChecked())d[k]=true}else if(typeof fl.getText==='function'){const t=fl.getText();if(t)d[k]=t}}catch(_){}}
    if(!Object.keys(d).length){toast('Aucun champ rempli lu : PDF scanné ou photo. Ouverture de la fiche vierge à compléter.')}
    const m=S.mandats.find(x=>x.bienId===b.id);if(m){await put('mandats',m.id,{fiche:Object.assign({},m.fiche||{},d)},{log:false});openFiche(m.id)}
    else{const mid=await put('mandats',null,{bienId:b.id,etat:'À signer',agent:b.agent||defAgent(),fiche:d},{log:false});setTimeout(()=>openFiche(mid),700)}
  }catch(_){toast('Lecture impossible : ouvrez la fiche descriptive et complétez-la')}}
/* --- mise en page PDF commune --- */
const NAVY=[0,32,84],SKY=[151,175,212],RED=[197,72,70],INK=[14,26,49],GREY=[93,106,128];
const pdfT=s=>String(s??'').replace(/[  ]/g,' ').replace(/[’]/g,"'").replace(/CO₂/g,'CO2').replace(/[≤]/g,'<=');
function pHead(doc,title,b){doc.setFillColor(...NAVY);doc.rect(0,0,210,24,'F');doc.setTextColor(255);doc.setFont('helvetica','bold');doc.setFontSize(15);doc.text(pdfT(title),14,11);doc.setFont('helvetica','normal');doc.setFontSize(9);
  doc.text(pdfT([b.type,b.adresse,[b.cp,b.ville].filter(Boolean).join(' ')].filter(Boolean).join(' · ')),14,18);doc.setFontSize(8);doc.text('La Cabane Immobilière',196,11,{align:'right'});doc.text(pdfT('Réf. '+(b.ref||'')),196,18,{align:'right'});return 32}
function pFoot(doc,b,extra){const ag=b.agent||defAgent(),N=doc.getNumberOfPages();for(let i=1;i<=N;i++){doc.setPage(i);doc.setDrawColor(...SKY);doc.line(14,276,196,276);doc.setFontSize(7.5);doc.setTextColor(...GREY);
  if(extra){doc.setFont('helvetica','italic');doc.text(pdfT(extra),105,280,{align:'center'});doc.setFont('helvetica','normal')}
  doc.text(pdfT(sigLines(ag).join(' · ')),105,284,{align:'center'});doc.setFontSize(5.8);doc.text(doc.splitTextToSize(pdfT(rg(ag).mention||''),182),105,288,{align:'center'});doc.text(`${i}/${N}`,196,292,{align:'right'})}}
function pBand(doc,y,items){items=items.filter(x=>x[1]);if(!items.length)return y;const w=182/items.length;items.forEach(([l,v],i)=>{const x=14+i*w;doc.setFillColor(237,242,250);doc.roundedRect(x+1,y,w-2,17,2,2,'F');doc.setTextColor(...NAVY);doc.setFont('helvetica','bold');doc.setFontSize(11.5);doc.text(pdfT(v),x+w/2,y+8,{align:'center'});doc.setFont('helvetica','normal');doc.setFontSize(7);doc.setTextColor(...GREY);doc.text(pdfT(l),x+w/2,y+13.5,{align:'center'})});return y+22}
function pSec(doc,y,title,txt){if(!txt)return y;const L=doc.splitTextToSize(pdfT(txt),182);if(y+10+L.length*4.4>270){doc.addPage();y=20}doc.setTextColor(...NAVY);doc.setFont('helvetica','bold');doc.setFontSize(10.5);doc.text(pdfT(title),14,y);doc.setDrawColor(...SKY);doc.line(14,y+1.5,196,y+1.5);
  doc.setFont('helvetica','normal');doc.setFontSize(9.2);doc.setTextColor(...INK);doc.text(L,14,y+6.5);return y+8+L.length*4.4}
function pConcl(doc,y,txt){if(!txt)return y;const L=doc.splitTextToSize(pdfT(txt),172);const h=10+L.length*4.4;if(y+h>270){doc.addPage();y=20}doc.setFillColor(237,242,250);doc.setDrawColor(...NAVY);doc.roundedRect(14,y,182,h,2,2,'FD');doc.setTextColor(...NAVY);doc.setFont('helvetica','bold');doc.setFontSize(10);doc.text('En conclusion',19,y+6);doc.setFont('helvetica','normal');doc.setFontSize(9.2);doc.setTextColor(...INK);doc.text(L,19,y+11);return y+h+4}
async function saveFicheDoc(doc,b,nom,kind){const blob=doc.output('blob');const fn=`${nom} – ${(nomsBien(b)||b.ref||'bien')}.pdf`.replace(/[\/\\:]/g,'-');
  if(assets){try{const r=await assets.upload(new File([blob],fn,{type:'application/pdf'}),{type:'application/pdf'});const old=S.documents.find(d=>d.bienId===b.id&&d.fiche===kind);
    const data={nom:nom+' (générée le '+dfr(today())+')',categorie:'Fiches générées',agent:b.agent||defAgent(),assetId:r.id,fichier:fn,mime:'application/pdf',taille:r.sizeBytes,bienId:b.id,fiche:kind};
    if(old){await put('documents',old.id,data,{log:false});try{if(old.assetId)await assets.delete(old.assetId)}catch(_){}}else await put('documents',null,data,{log:false})}catch(_){}}
  await saveFile(fn,blob);toast(nom+' générée et classée dans Documents')}
async function pdfDiag(b){const o=b.diag||{};let doc;try{doc=await newPdf('portrait')}catch(_){return toast('Module PDF indisponible')}
  let y=pHead(doc,'Fiche diagnostics',b);
  y=pBand(doc,y,[['Surface Carrez',o.carrez&&o.carrez+' m²'],['DPE / GES',[o.dpe,o.ges].filter(Boolean).join(' / ')],['Coût annuel énergie',o.coutMin&&o.coutMax?`${nf.format(o.coutMin)} – ${nf.format(o.coutMax)} €`:''],['Construction',o.annee]]);
  const syn=[['DPE',o.dpe?`Classe ${o.dpe}${o.ges?' / GES '+o.ges:''}${o.conso?` · ${o.conso} kWh/m²/an`:''}`:'',o.dpeDate||''],['Électricité',o.t_elec?o.t_elec.split('\n')[0].slice(0,80):'',''],['Amiante',o.t_amiante?o.t_amiante.split('\n')[0].slice(0,80):'',''],['Termites',o.t_termites?o.t_termites.split('\n')[0].slice(0,80):'',''],['État des risques',o.t_erp?o.t_erp.split('\n')[0].slice(0,80):'',''],['Gaz',o.t_gaz?o.t_gaz.split('\n')[0].slice(0,80):'',''],['Plomb',o.t_plomb?o.t_plomb.split('\n')[0].slice(0,80):'','']].filter(r=>r[1]);
  if(syn.length){doc.setTextColor(...NAVY);doc.setFont('helvetica','bold');doc.setFontSize(10.5);doc.text('Synthèse des résultats',14,y);doc.autoTable({startY:y+2,head:[['Diagnostic','Résultat','Date']],body:syn.map(r=>r.map(pdfT)),theme:'grid',styles:{fontSize:8.6,cellPadding:1.8,textColor:INK},headStyles:{fillColor:NAVY,textColor:255},columnStyles:{0:{cellWidth:34,fontStyle:'bold'},2:{cellWidth:24}}});y=doc.lastAutoTable.finalY+7}
  y=pSec(doc,y,'DPE — performance énergétique',[o.dpe&&`Classe énergie ${o.dpe}${o.conso?` (${o.conso} kWh/m²/an)`:''}${o.ges?`, classe climat ${o.ges}${o.emis?` (${o.emis} kg CO2/m²/an)`:''}`:''}.`,o.coutMin&&o.coutMax&&`Estimation des coûts annuels d'énergie : entre ${nf.format(o.coutMin)} € et ${nf.format(o.coutMax)} €.`,o.t_dpe].filter(Boolean).join('\n'));
  y=pSec(doc,y,'Électricité',o.t_elec);y=pSec(doc,y,'Amiante',o.t_amiante);y=pSec(doc,y,'Termites',o.t_termites);y=pSec(doc,y,'État des risques',o.t_erp);y=pSec(doc,y,'Gaz',o.t_gaz);y=pSec(doc,y,'Plomb',o.t_plomb);y=pSec(doc,y,'Autres diagnostics',o.t_autre);
  y=pConcl(doc,y,o.conclusion);y=pSec(doc,y,'Références des rapports',[o.refs,o.diagnostiqueur&&'Diagnostiqueur : '+o.diagnostiqueur,o.dpeRef&&'N° DPE : '+o.dpeRef].filter(Boolean).join('\n'));
  pFoot(doc,b,'Seuls les rapports complets font foi. Document informatif, non contractuel.');await saveFicheDoc(doc,b,'Fiche diagnostics','diag')}
async function pdfCopro(b){const o=b.copro||{};let doc;try{doc=await newPdf('portrait')}catch(_){return toast('Module PDF indisponible')}
  let y=pHead(doc,'Fiche copropriété',b);const t=n(o.chargesT);
  y=pBand(doc,y,[['Charges / trimestre',t?eur(t):''],['Charges / mois',t?eur(Math.round(t/3)):''],['Charges / an',t?eur(t*4):''],['Construction',o.annee]]);
  if(o.marquants){y=pConcl(doc,y,o.marquants).valueOf()}
  y=pSec(doc,y,'La résidence',o.residence);y=pSec(doc,y,'Gestion',[o.syndic&&'Syndic : '+o.syndic,o.asl&&'ASL : '+o.asl,o.exercice&&'Exercice : '+o.exercice,o.appels&&'Appels de fonds : '+o.appels].filter(Boolean).join('\n'));
  const TR=[['1er trimestre',o.t1],['2e trimestre',o.t2],['3e trimestre',o.t3],['4e trimestre',o.t4]].filter(x=>n(x[1]));
  if(TR.length){if(y>230){doc.addPage();y=20}doc.setTextColor(...NAVY);doc.setFont('helvetica','bold');doc.setFontSize(10.5);doc.text('Charges du lot par trimestre',14,y);doc.autoTable({startY:y+2,head:[['Période','Montant']],body:[...TR.map(x=>[x[0],pdfT(eur(x[1]))]),['Total annuel',pdfT(eur(TR.reduce((s,x)=>s+n(x[1]),0)))]],theme:'grid',styles:{fontSize:9},headStyles:{fillColor:NAVY},columnStyles:{1:{halign:'right'}}});y=doc.lastAutoTable.finalY+7}
  y=pSec(doc,y,'Charges réelles et évolution',o.reelles);y=pSec(doc,y,'Travaux déjà réalisés',o.travauxFaits);y=pSec(doc,y,'Décisions des dernières AG',o.ag);y=pSec(doc,y,'PPPT (plan pluriannuel de travaux)',o.pppt);y=pSec(doc,y,'Projets à suivre / points à connaître',o.projets);y=pSec(doc,y,'À savoir',o.asavoir);
  y=pConcl(doc,y,o.conclusion);y=pSec(doc,y,'Documents utilisés',o.docs);
  pFoot(doc,b,'Document informatif établi à partir des documents de copropriété transmis. Seuls les documents originaux font foi.');await saveFicheDoc(doc,b,'Fiche copropriété','copro')}
/* --- c) plan + étiquette énergie --- */
const DPE_COL={A:'#009C6D',B:'#52B153',C:'#78BD76',D:'#F4E70F',E:'#F0B40F',F:'#EB8235',G:'#D7221F'},GES_COL={A:'#A4DBF8',B:'#8CB4D3',C:'#7792B1',D:'#5F708F',E:'#4A5170',F:'#343352',G:'#1E1838'};
async function planImage(file){if(/pdf/i.test(file.type)||/\.pdf$/i.test(file.name)){const L=await getPdfLib();const d=await L.getDocument({data:new Uint8Array(await file.arrayBuffer()),isEvalSupported:false}).promise;const pg=await d.getPage(1);const vp=pg.getViewport({scale:2});const c=document.createElement('canvas');c.width=vp.width;c.height=vp.height;await pg.render({canvasContext:c.getContext('2d'),viewport:vp}).promise;return c}
  const url=URL.createObjectURL(file);const im=new Image();await new Promise((r,j)=>{im.onload=r;im.onerror=j;im.src=url});return im}
async function planEnergie(b,file){if(!file){const f=await pickFiles('image/*,application/pdf',false);file=f[0];if(!file)return}
  const ok=await ask(`<h2>Plan avec étiquette énergie</h2><div class="form"><label>Titre / niveau<input id="plTitre" value="${esc((b.type||'Plan')+' – '+(b.ville||''))}"></label><label>Orientation du nord (degrés, 0 = haut)<input id="plNord" type="number" value="0"></label></div><p class="sub">L'encart « Performance énergétique » reprend la fiche diagnostics : ${b.diag&&b.diag.dpe?'DPE '+esc(b.diag.dpe)+(b.diag.ges?' / GES '+esc(b.diag.ges):''):'<b>aucune donnée DPE</b> (déposez d\'abord le rapport de diagnostics)'}.</p>`,'Générer');
  if(!ok)return;const titre=window.__plT||'',nord=+(window.__plN||0);let src;try{src=await planImage(file)}catch(_){return toast('Plan illisible')}
  const W=2480,H=1754,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,W,H);
  x.fillStyle='#002054';x.font='700 54px Montserrat, sans-serif';x.fillText(titre,80,110);x.fillStyle='#97AFD4';x.fillRect(80,135,W-160,4);
  const box={x:80,y:170,w:W-160-620,h:H-260};const sc=Math.min(box.w/src.width,box.h/src.height);const iw=src.width*sc,ih=src.height*sc;x.drawImage(src,box.x+(box.w-iw)/2,box.y+(box.h-ih)/2,iw,ih);
  // boussole
  const cx=W-380,cy=360;x.save();x.translate(cx,cy);x.rotate(nord*Math.PI/180);x.fillStyle='#002054';x.beginPath();x.moveTo(0,-110);x.lineTo(34,30);x.lineTo(0,10);x.lineTo(-34,30);x.closePath();x.fill();x.fillStyle='#C54846';x.font='700 56px Montserrat, sans-serif';x.textAlign='center';x.fillText('N',0,-125);x.restore();
  x.strokeStyle='#97AFD4';x.lineWidth=4;x.beginPath();x.arc(cx,cy,140,0,Math.PI*2);x.stroke();
  // encart énergie
  const d=b.diag||{},ex=W-600,ey=520;x.fillStyle='#EDF2FA';x.fillRect(ex,ey,520,1060);x.fillStyle='#002054';x.font='700 38px Montserrat, sans-serif';x.textAlign='left';x.fillText('Performance énergétique',ex+30,ey+70);
  const scale=(y0,cols,val,lab)=>{x.font='600 22px Montserrat, sans-serif';x.fillStyle='#5D6A80';x.fillText(lab,ex+30,y0-14);'ABCDEFG'.split('').forEach((l,i)=>{const w=150+i*38,yy=y0+i*50,on=l===val;x.fillStyle=cols[l];x.fillRect(ex+30,yy,w,42);x.fillStyle=i>3&&cols===GES_COL||cols===DPE_COL&&i===3?'#000':'#fff';if(cols===GES_COL)x.fillStyle=i<3?'#000':'#fff';x.font='700 28px Montserrat, sans-serif';x.fillText(l,ex+42,yy+31);if(on){x.strokeStyle='#002054';x.lineWidth=6;x.strokeRect(ex+26,yy-4,w+8,50);x.fillStyle='#002054';x.font='700 30px Montserrat, sans-serif';x.fillText('◀ '+l,ex+50+w,yy+31)}})};
  scale(ey+140,DPE_COL,d.dpe,'Consommation énergie'+(d.conso?` : ${d.conso} kWh/m²/an`:''));scale(ey+560,GES_COL,d.ges,'Émissions GES'+(d.emis?` : ${d.emis} kg CO₂/m²/an`:''));
  if(d.coutMin&&d.coutMax){x.fillStyle='#002054';x.font='600 26px Montserrat, sans-serif';x.fillText('Coût annuel estimé de l\'énergie :',ex+30,ey+990);x.font='700 30px Montserrat, sans-serif';x.fillText(`${nf.format(d.coutMin)} € à ${nf.format(d.coutMax)} €`,ex+30,ey+1030)}
  x.fillStyle='#5D6A80';x.font='400 24px Montserrat, sans-serif';x.fillText(sigLines(b.agent).slice(0,4).join(' · '),80,H-40);
  let doc;try{await loadLib(JSPDF_URL);doc=new window.jspdf.jsPDF({orientation:'landscape',unit:'mm',format:'a4'})}catch(_){return toast('Module PDF indisponible')}
  doc.addImage(c.toDataURL('image/jpeg',0.92),'JPEG',0,0,297,210);await saveFicheDoc(doc,b,'Plan et performance énergétique','plan')}
document.addEventListener('click',e=>{const b=e.target.closest('#mbox [data-m="1"]');if(b&&$('#plTitre')){window.__plT=$('#plTitre').value;window.__plN=$('#plNord').value}if(b&&$('#ddType'))window.__ddType=$('#ddType').value},true);
/* --- e) fiche synthétique 1 page --- */
async function pdfSynth(b){const m=S.mandats.find(x=>x.bienId===b.id)||{},f=m.fiche||{},d=b.diag||{},cp=b.copro||{};let doc;try{doc=await newPdf('portrait')}catch(_){return toast('Module PDF indisponible')}
  const V=(b.vendeurs||[]).map(id=>byId('contacts',id)).filter(Boolean);let y=pHead(doc,'Fiche synthétique',b);
  doc.setFontSize(8.5);doc.setTextColor(...GREY);doc.text(pdfT(['Secteur : '+(b.ville||''),V.length?'Vendeurs : '+V.map(c=>cName(c)).join(', '):''].filter(Boolean).join('   ·   ')),14,y);y+=4;
  const acc=[f.code_portail&&'Code portail '+f.code_portail,f.code_hall&&'Hall '+f.code_hall,f.boite_a_cles&&'Boîte à clés '+f.boite_a_cles].filter(Boolean).join(' · ');if(acc){doc.text(pdfT('Accès : '+acc),14,y+3);y+=4}y+=3;
  const typo=[b.type,b.pieces&&b.pieces+' pièces'].filter(Boolean).join(' · '),ext=(b.equipements||[]).filter(e=>['Jardin','Terrasse','Balcon','Piscine'].includes(e)).join(', ');
  y=pBand(doc,y,[['Surface Carrez',(d.carrez||b.carrez)&&(d.carrez||b.carrez)+' m²'],['Typologie',typo],['Extérieur',ext],['Classe énergie',b.dpe||d.dpe],['Prix F.A.I.',b.prix&&eur(b.prix)]]);
  const blk=[];const add=(t,body)=>{if(body&&body.length)blk.push([t,body])};
  add('01 Prix et honoraires',[b.prixNet&&'Net vendeur : '+eur(b.prixNet),honoBien(b)&&'Honoraires : '+eur(honoBien(b)),b.prix&&'Prix F.A.I. : '+eur(b.prix)].filter(Boolean).join('\n'));
  add('02 Le bien',[b.surface&&'Surface habitable '+b.surface+' m²',b.terrain&&'Terrain '+b.terrain+' m²',b.chambres&&b.chambres+' chambre(s)',b.sdb&&b.sdb+' salle(s) d\'eau/bains',b.annee&&'Construit en '+b.annee,b.etatBien&&'État : '+b.etatBien].filter(Boolean).join('\n'));
  add('03 Énergie et équipements',[d.dpe&&`DPE ${d.dpe}${d.ges?' / GES '+d.ges:''}`,d.coutMin&&d.coutMax&&`Énergie : ${nf.format(d.coutMin)}–${nf.format(d.coutMax)} €/an`,(b.equipements||[]).length&&'Points forts : '+(b.equipements||[]).join(', ')].filter(Boolean).join('\n'));
  add('04 Copropriété',[n(cp.chargesT)&&`Charges : ${eur(cp.chargesT)}/trimestre (${eur(Math.round(n(cp.chargesT)/3))}/mois)`,cp.syndic&&'Syndic : '+cp.syndic,b.charges&&!cp.chargesT&&'Charges annuelles : '+eur(b.charges)].filter(Boolean).join('\n'));
  add('05 Mandants',V.map(c=>[cName(c),c.tel].filter(Boolean).join(' – ')).join('\n'));
  doc.setFontSize(9);let col=0,yy=y,ymax=y;blk.forEach(([t,body],i)=>{const x0=14+col*93;const L=doc.splitTextToSize(pdfT(body),87);doc.setTextColor(...NAVY);doc.setFont('helvetica','bold');doc.setFontSize(9.5);doc.text(pdfT(t),x0,yy);doc.setFont('helvetica','normal');doc.setFontSize(8.6);doc.setTextColor(...INK);doc.text(L,x0,yy+5);ymax=Math.max(ymax,yy+7+L.length*3.9);col++;if(col===2){col=0;yy=ymax+4}});y=Math.max(ymax,yy)+4;
  const P=[];['rdc','etage1','etage2','sous_sol','dependance','autre'].forEach(lv=>{for(let i=1;i<=8;i++){const nm=f[`piece_${lv}_${i}_nom`];if(nm)P.push([nm,{rdc:'RDC',etage1:'1er',etage2:'2e',sous_sol:'Sous-sol',dependance:'Dépendance',autre:f.piece_autre_niveau||'Autre'}[lv],f[`piece_${lv}_${i}_surf`]?f[`piece_${lv}_${i}_surf`]+' m²':'',f[`piece_${lv}_${i}_sol`]||'',f[`piece_${lv}_${i}_obs`]||''])}});
  if(P.length){doc.setTextColor(...NAVY);doc.setFont('helvetica','bold');doc.setFontSize(9.5);doc.text('06 Détail des pièces',14,y);doc.autoTable({startY:y+1.5,head:[['Pièce','Niveau','Surface','Sol','Remarques']],body:P.map(r=>r.map(pdfT)),theme:'grid',styles:{fontSize:7.8,cellPadding:1.2},headStyles:{fillColor:NAVY},margin:{left:14,right:14}});y=doc.lastAutoTable.finalY+5}
  const ann=[(b.equipements||[]).includes('Garage')&&'Garage',(b.equipements||[]).includes('Cave')&&'Cave',f.ap_communes_ascenseur&&'Ascenseur',f.ap_communes_local_velos&&'Local vélos',f.ap_communes_piscine_commune&&'Piscine commune'].filter(Boolean).join(', ');
  y=pSec(doc,y,'07 Annexes et parties communes',ann);
  y=pSec(doc,y,'08 Diagnostics à retenir',[d.t_elec&&'Électricité : '+d.t_elec.split('\n')[0],d.t_amiante&&'Amiante : '+d.t_amiante.split('\n')[0],d.t_termites&&'Termites : '+d.t_termites.split('\n')[0]].filter(Boolean).join('\n'));
  y=pSec(doc,y,'09 Environnement',[f.env_axe&&`${f.env_axe}${f.env_axe_distance?' ('+f.env_axe_distance+')':''}`,...[1,2,3,4].map(i=>f[`repere_${i}_nom`]&&`${f[`repere_${i}_nom`]}${f[`repere_${i}_distance`]?' ('+f[`repere_${i}_distance`]+')':''}`)].filter(Boolean).join('\n'));
  pFoot(doc,b,'Document informatif, non contractuel.');await saveFicheDoc(doc,b,'Fiche synthétique','synth')}
function fichesCard(b){if(!b||!b.id)return'';const rg_=b.fichesARegen||[];const has=k=>S.documents.some(d=>d.bienId===b.id&&d.fiche===k);const lb=(k,l)=>`${l}${rg_.includes(k)?' <span class="tag al">à régénérer</span>':has(k)?' <span class="tag ok">faite</span>':''}`;
  return`<div class="card" style="margin-bottom:12px"><h3>Documents et fiches du bien</h3><p class="sub" style="margin:0 0 8px">Déposez le rapport de diagnostics, les documents de copropriété, le plan ou la fiche descriptive : le CRM les classe dans Documents, lit les informations, vous les fait vérifier puis prépare la fiche en PDF.</p>
   <div class="acts" style="flex-wrap:wrap;gap:8px">${canWrite?`<button class="pri sm" data-fb="depot">${ico('up')} Déposer un document</button>`:''}<button class="ghost sm" data-fb="diag">${lb('diag','Fiche diagnostics')}</button><button class="ghost sm" data-fb="copro">${lb('copro','Fiche copropriété')}</button><button class="ghost sm" data-fb="plan">${lb('plan','Plan + énergie')}</button><button class="ghost sm" data-fb="fiche">Fiche descriptive</button><button class="ghost sm" data-fb="synth">${lb('synth','Fiche synthétique')}</button><button class="ghost sm" data-fb="vierge">Fiche descriptive vierge (PDF)</button></div></div>`}
document.addEventListener('click',async e=>{const t=e.target.closest('[data-fb]');if(!t||!D||D.c!=='biens')return;const b=byId('biens',D.id);if(!b)return;const k=t.dataset.fb;
  if(k==='depot')return deposerDoc(b);
  if(k==='diag'||k==='copro'){if(!b[k]&&!(await ask(`<h2>${k==='diag'?'Fiche diagnostics':'Fiche copropriété'}</h2><p>Aucun document lu pour ce bien. Voulez-vous saisir les informations à la main ? (Sinon, utilisez « Déposer un document ».)</p>`,'Saisir à la main')))return;return editAndGen(k,b,Object.assign({},b[k]||{}),[])}
  if(k==='plan')return planEnergie(b);
  if(k==='synth')return pdfSynth(b);
  if(k==='vierge'){try{const blob=await (await fetch('fiche.pdf')).blob();saveFile('Fiche descriptive vierge – Maison Appartement.pdf',blob)}catch(_){toast('Téléchargement impossible')}return}
  if(k==='fiche'){const m=S.mandats.find(x=>x.bienId===b.id);closeRec();return openFiche(m?m.id:null,{bienId:b.id})}});

/* =========================================================
   11. COMPTES RENDUS DE VISITE DICTÉS
   ========================================================= */
let DIC=null;
const INT_MAP={chaud:'Très intéressé','tiède':'Intéressé',froid:'Pas intéressé'};
function parseCR(txt){const T=String(txt||'').replace(/\s+/g,' ').trim();const lo=norm(T);const o={positifs:[],negatifs:[],suite:[],interet:'',prix:''};
  const sec=(re)=>{const m=T.match(re);return m?m[1].split(/[.;\n]| et puis /).map(x=>x.trim()).filter(Boolean):null};
  const P=sec(/points?\s+positifs?\s*:?\s*(.*?)(?=points?\s+n[ée]gatifs?|int[ée]r[êe]t|prix|suite|$)/i),N=sec(/points?\s+n[ée]gatifs?\s*:?\s*(.*?)(?=points?\s+positifs?|int[ée]r[êe]t|prix|suite|$)/i);
  const S2=T.split(/(?<=[.!?])\s+|\s*;\s*|\n|,\s*(?:mais|par contre|en revanche)\s+/i).map(x=>x.trim()).filter(Boolean);
  const NEG=/n'?aim(e|ent)? pas|pas aim|ne (lui|leur) pla[iî]t pas|trop |bruit|sombre|petit|travaux|cher|vis-?[àa]-?vis|dommage|probl[èe]me|manque|d[ée]faut|humidit|n[ée]gatif|inconv[ée]nient|bof|d[ée][çc]u/i,POS=/aim|pla[iî]t|appr[ée]ci|super|beau|belle|lumineu|coup de c(œ|oe)ur|bien plac|calme|parfait|agr[ée]able|top|s[ée]dui|positif|atout|charme|vue/i,SUI=/rappeler|relancer|contre-?visite|seconde visite|deuxi[èe]me visite|offre|envoyer|banque|courtier|financement|suite|revenir|r[ée]fl[ée]chi/i;
  for(const s of S2){if(/^points?\s+(positifs?|n[ée]gatifs?)/i.test(s))continue;if(SUI.test(s))o.suite.push(s);if(NEG.test(s))o.negatifs.push(s);else if(POS.test(s))o.positifs.push(s)}
  if(P)o.positifs=P;if(N)o.negatifs=N;
  if(/froid|pas int[ée]ress|ne donne pas suite|pas pour (eux|lui|elle)|pas du tout/.test(lo))o.interet='froid';else if(/chaud|tres int[ée]ress|coup de c(œ|oe)ur|faire une offre|veut faire une offre|pret a faire/.test(lo))o.interet='chaud';else if(/ti[eè]de|int[ée]ress|reflechi|contre-?visite|revoir|seconde visite|deuxieme visite/.test(lo))o.interet='tiède';
  const pm=T.match(/(\d{2,3}(?:[\s.]\d{3})+|\d{2,3}\s?(?:k|mille|000)|\d{5,7})\s*(?:€|euros?)?/i);if(pm&&/prix|offre|propos|budget|€|euro|mille|k\b/i.test(T)){let v=pm[1].replace(/[\s.]/g,'');if(/k|mille/i.test(v))v=String(parseInt(v)*1000);else if(/^\d{2,3}000$/.test(v))v=v;o.prix=v}
  return o}
async function openDictee(v){const SR=window.SpeechRecognition||window.webkitSpeechRecognition;DIC={v,rec:null,on:false};
  const ok=await ask(`<h2>Dicter le compte rendu</h2><p class="sub">Parlez librement : ce qui a plu, ce qui a moins plu, l'intérêt (froid, tiède, chaud), le prix évoqué et la suite à donner.${SR?'':' <b>La dictée du navigateur n\'est pas disponible ici</b> : utilisez la dictée du clavier (Mac : appuyez deux fois sur fn ; iPhone : micro du clavier) dans la zone ci-dessous.'}</p>
   ${SR?'<button class="pri sm" id="dicBtn">🎤 Démarrer la dictée</button> <span class="sub" id="dicSt"></span>':''}
   <textarea id="dicTxt" style="width:100%;min-height:180px;margin-top:10px;font:inherit" placeholder="Ex. : Ils ont aimé la luminosité et le jardin. Par contre la cuisine est trop petite. Intérêt tiède, ils évoquent 280 000 €. À rappeler lundi après leur rendez-vous banque.">${esc(v.dictee||'')}</textarea>`,'Mettre en forme et classer');
  try{DIC.rec&&DIC.rec.stop()}catch(_){}
  const txt=window.__dicTxt!=null?window.__dicTxt:'';window.__dicTxt=null;DIC=null;if(!ok||!txt.trim())return;
  const o=parseCR(txt);const up={dictee:txt};if(o.positifs.length)up.positifs=o.positifs.join('\n');if(o.negatifs.length)up.negatifs=o.negatifs.join('\n');if(o.suite.length)up.suite=o.suite.join(' ');if(o.interet)up.interet=INT_MAP[o.interet];if(o.prix)up.prixEvoque=+o.prix;
  const ok2=await ask(`<h2>Compte rendu mis en forme</h2><div class="form">
    <label class="w">Points positifs<textarea data-cr="positifs">${esc(up.positifs||'')}</textarea></label><label class="w">Points négatifs<textarea data-cr="negatifs">${esc(up.negatifs||'')}</textarea></label>
    <label>Intérêt<select data-cr="interet">${INTERETS.map(x=>`<option value="${esc(x)}" ${x===(up.interet||'')?'selected':''}>${esc(x?x+(x==='Très intéressé'?' (chaud)':x==='Intéressé'?' (tiède)':x==='Pas intéressé'?' (froid)':''):'—')}</option>`).join('')}</select></label>
    <label>Prix évoqué (€)<input data-cr="prixEvoque" value="${esc(up.prixEvoque||'')}"></label><label class="w">Suite à donner<textarea data-cr="suite">${esc(up.suite||'')}</textarea></label></div><p class="sub">Vérifiez puis validez : le compte rendu est enregistré sur la visite, ajouté à l'historique de l'acquéreur et au journal du bien${''}, avec une tâche de relance si l'intérêt est tiède ou chaud.</p>`,'Valider le compte rendu');
  if(!ok2)return;Object.assign(up,window.__cr||{});window.__cr=null;if(up.prixEvoque)up.prixEvoque=n(up.prixEvoque)||'';
  await put('visites',v.id,up);const nv=Object.assign({},v,up);await classerCR(nv);await avisTaskVisite(v.id,nv);toast('Compte rendu enregistré et classé');if(D&&D.c==='visites'){closeRec();openRec('visites',v.id)}}
async function classerCR(v){const res=[v.interet&&'Intérêt : '+v.interet,v.positifs&&'+ '+v.positifs.replace(/\n/g,' ; '),v.negatifs&&'– '+v.negatifs.replace(/\n/g,' ; '),v.prixEvoque&&'Prix évoqué : '+eur(v.prixEvoque),v.suite&&'Suite : '+v.suite].filter(Boolean).join('\n');
  if(v.acquereurId){const c=byId('contacts',v.acquereurId);if(c)await put('contacts',c.id,{historique:[...(c.historique||[]),{d:v.date||today(),type:'Visite',txt:`Visite de ${lbl('biens',v.bienId)}\n${res}`,par:meAgent()||''}]},{log:false})}
  if(v.bienId){const b=byId('biens',v.bienId);if(b)await put('biens',b.id,{journal:`${dfr(v.date||today())} – Visite ${lbl('contacts',v.acquereurId)||''} : ${res.replace(/\n/g,' · ')}\n`+(b.journal||'')},{log:false})}
  if(['Très intéressé','Intéressé'].includes(v.interet)){const chaud=v.interet==='Très intéressé';await put('taches','vrel-'+v.id,{titre:`Relancer ${lbl('contacts',v.acquereurId)||'l\'acquéreur'} (intérêt ${chaud?'chaud':'tiède'})`,echeance:joursOuvres(v.date&&v.date>today()?v.date:today(),chaud?1:3),priorite:chaud?'Haute':'Normale',statut:'À faire',contactId:v.acquereurId||'',bienId:v.bienId||'',agent:v.agent||defAgent(),description:res},{log:false})}}
document.addEventListener('click',e=>{const t=e.target;if(t.id==='dicBtn'&&DIC){const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(DIC.on){try{DIC.rec.stop()}catch(_){}return}
   try{const r=new SR();r.lang='fr-FR';r.continuous=true;r.interimResults=true;const base=$('#dicTxt').value?$('#dicTxt').value+' ':'';let fin='';
    r.onresult=ev=>{let it='';for(let i=ev.resultIndex;i<ev.results.length;i++){const s=ev.results[i][0].transcript;if(ev.results[i].isFinal)fin+=s+' ';else it+=s}$('#dicTxt').value=base+fin+it};
    r.onerror=ev=>{$('#dicSt').textContent=ev.error==='not-allowed'||ev.error==='service-not-allowed'?'Micro non autorisé dans cette vue : utilisez la dictée du clavier.':'Dictée interrompue ('+ev.error+')'};
    r.onend=()=>{DIC&&(DIC.on=false);const b=$('#dicBtn');if(b)b.textContent='🎤 Reprendre la dictée'};r.start();DIC.rec=r;DIC.on=true;t.textContent='⏹ Arrêter';$('#dicSt').textContent='J\'écoute…'}catch(_){$('#dicSt').textContent='Dictée indisponible : utilisez la dictée du clavier.'}}},true);
document.addEventListener('click',e=>{const b=e.target.closest('#mbox [data-m="1"]');if(!b)return;if($('#dicTxt'))window.__dicTxt=$('#dicTxt').value;if(document.querySelector('[data-cr]')){const o={};document.querySelectorAll('[data-cr]').forEach(x=>o[x.dataset.cr]=x.value.trim());window.__cr=o}},true);

/* =========================================================
   12. DEMANDE D'AVIS GOOGLE ET IMMODVISOR
   ========================================================= */
async function avisTaskVisite(id,v){if(!v.date||!v.acquereurId)return;const tid='avis-v-'+id,o=byId('taches',tid),e=addTo(v.date,1);if(o&&o.echeance===e)return;
  await put('taches',tid,{titre:`Demander un avis à ${lbl('contacts',v.acquereurId)} (visite)`,echeance:e<today()?today():e,priorite:'Basse',statut:'À faire',contactId:v.acquereurId,bienId:v.bienId||'',agent:v.agent||defAgent(),description:'Ouvrez cette tâche puis « Préparer la demande d\'avis ».'},{log:false})}
async function avisTaskVente(id,t){if(!t.dateActe)return;const tid='avis-t-'+id,o=byId('taches',tid),e=addTo(t.dateActe,7);if(o&&o.echeance===e)return;
  const b=byId('biens',t.bienId)||{};const who=[...(b.vendeurs||[]),t.vendeurId,t.acquereurId].filter(Boolean);
  await put('taches',tid,{titre:`Demander un avis aux clients de la vente (${lbl('biens',t.bienId)})`,echeance:e,priorite:'Normale',statut:'À faire',contactId:who[0]||'',bienId:t.bienId||'',agent:t.agent||defAgent(),description:'Vendeur(s) et acquéreur(s) : '+[...new Set(who)].map(x=>lbl('contacts',x)).join(', ')},{log:false})}
function avisMsg(c,ag,ctx){const r=rg(ag);const L=[r.lienGoogle&&'Google : '+r.lienGoogle,r.lienImmodvisor&&'Immodvisor : '+r.lienImmodvisor].filter(Boolean);
  return`Bonjour ${salut(c)},\n\nMerci encore pour votre confiance${ctx?' '+ctx:''}. Si vous avez apprécié mon accompagnement, un petit avis m'aiderait beaucoup — cela ne prend qu'une minute :\n${L.join('\n')||'[liens à renseigner dans Paramètres]'}\n\nBelle journée,\n${sigTxt(ag)}`}
async function openAvis(task){const isV=/^avis-v-/.test(task.id),srcId=task.id.replace(/^avis-[vt]-/,'');const src=isV?byId('visites',srcId):byId('transactions',srcId);const ag=task.agent||defAgent();
  let ids=[];if(isV&&src)ids=[src.acquereurId];else if(src){const b=byId('biens',src.bienId)||{};ids=[...(b.vendeurs||[]),src.vendeurId,src.acquereurId]}else ids=[task.contactId];
  ids=[...new Set(ids.filter(Boolean))];const C=ids.map(id=>byId('contacts',id)).filter(Boolean);if(!C.length)return toast('Aucun contact lié');
  const ctx=isV?`lors de la visite de ${src&&byId('biens',src.bienId)?((byId('biens',src.bienId).type||'ce bien').toLowerCase()+(byId('biens',src.bienId).ville?' à '+byId('biens',src.bienId).ville:'')):'ce bien'}`:'pour la vente de votre bien';
  const r=rg(ag);window.__av={C,ag,ctx,task};
  await ask(`<h2>Demande d'avis</h2>${!r.lienGoogle&&!r.lienImmodvisor?'<div class="banner"><span class="g">Renseignez vos liens Google et Immodvisor dans Paramètres (réglages de l\'agent).</span></div>':''}
   ${C.map((c,i)=>`<div class="card" style="margin:8px 0;padding:10px"><b>${esc(cName(c))}</b> <span class="sub">${esc(c.tel||'')} ${esc(c.email||'')}</span>${c.avisDemande?` <span class="tag">demande envoyée le ${dfr(c.avisDemande)}</span>`:''}${c.avisLaisse?' <span class="tag ok">avis laissé</span>':''}
    <textarea id="avT${i}" style="width:100%;min-height:150px;margin-top:6px;font:inherit">${esc(avisMsg(c,ag,ctx))}</textarea>
    <div class="acts" style="gap:6px;margin-top:6px"><button class="pri sm" data-av="sms|${i}" ${c.tel?'':'disabled'}>SMS</button><button class="ghost sm" data-av="mail|${i}" ${c.email?'':'disabled'}>E-mail</button><button class="ghost sm" data-av="copy|${i}">Copier</button><label style="display:inline-flex;gap:6px;align-items:center;font-size:13px"><input type="checkbox" data-avok="${esc(c.id)}" ${c.avisLaisse?'checked':''} style="width:auto;min-height:0"> Avis laissé</label></div></div>`).join('')}`,'Fermer',false,'');window.__av=null}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-av]');if(!b||!window.__av)return;e.stopPropagation();const[k,i]=b.dataset.av.split('|');const{C,task}=window.__av;const c=C[+i],t=$('#avT'+i).value;
  if(k==='copy'){try{await navigator.clipboard.writeText(t);toast('Message copié')}catch(_){toast('Copie refusée')}}
  else{const tel=String(c.tel||'').replace(/[^\d+]/g,'');const u=k==='sms'?`sms:${tel}${/iPhone|iPad|Mac/.test(navigator.userAgent)?'&':'?'}body=${encodeURIComponent(t)}`:`mailto:${encodeURIComponent(c.email)}?subject=${encodeURIComponent('Votre avis compte beaucoup')}&body=${encodeURIComponent(t)}`;const a=document.createElement('a');a.href=u;document.body.appendChild(a);a.click();a.remove()}
  if(canWrite){await put('contacts',c.id,{avisDemande:today(),historique:[...(c.historique||[]),{d:today(),type:k==='mail'?'E-mail':'SMS',txt:'Demande d\'avis Google / Immodvisor envoyée',par:meAgent()||''}]},{log:false});if(task&&byId('taches',task.id)&&byId('taches',task.id).statut!=='Terminé')await put('taches',task.id,{statut:'Terminé'},{log:false})}},true);
document.addEventListener('change',async e=>{const t=e.target;if(!t.dataset||!t.dataset.avok||!canWrite)return;await put('contacts',t.dataset.avok,{avisLaisse:t.checked},{log:false});toast(t.checked?'Avis noté comme laissé':'Avis retiré')});

/* =========================================================
   13. KILOMÈTRES DEPUIS L'AGENDA (tournées)
   Distances estimées à vol d'oiseau × 1,3 entre communes (pas d'accès aux services de calcul d'itinéraire).
   ========================================================= */
const COMMUNES={'la-baule-escoublac':[47.2866,-2.392],'la-baule':[47.2866,-2.392],'pornichet':[47.2603,-2.3389],'le pouliguen':[47.2702,-2.4294],'batz-sur-mer':[47.2775,-2.4806],'le croisic':[47.2924,-2.5141],'guerande':[47.3283,-2.4293],'la turballe':[47.3459,-2.5097],'piriac-sur-mer':[47.3797,-2.5446],'mesquer':[47.3994,-2.4589],'saint-molf':[47.3917,-2.425],'saint-lyphard':[47.398,-2.307],'herbignac':[47.4489,-2.3181],'saint-andre-des-eaux':[47.315,-2.3105],'saint-nazaire':[47.2735,-2.2138],'trignac':[47.3175,-2.1889],'montoir-de-bretagne':[47.3285,-2.1497],'saint-brevin-les-pins':[47.2468,-2.1658],'pornic':[47.1155,-2.1031],'la chapelle-des-marais':[47.4467,-2.2433],'saint-joachim':[47.383,-2.195],'donges':[47.3189,-2.0752],'savenay':[47.3608,-1.9416],'nantes':[47.2184,-1.5536],'asserac':[47.4294,-2.3881],'camoel':[47.4925,-2.4053],'penestin':[47.4814,-2.4767],'la roche-bernard':[47.5194,-2.3025],'missillac':[47.4828,-2.16],'pontchateau':[47.4378,-2.09],'besne':[47.4,-2.09],'prinquiau':[47.3617,-2.0247],'saint-malo-de-guersac':[47.3528,-2.1767],'saint-michel-chef-chef':[47.1811,-2.1481],'la plaine-sur-mer':[47.1389,-2.1917],'prefailles':[47.1322,-2.2183],'vannes':[47.6582,-2.7608],'rennes':[48.1173,-1.6778],'sable-sur-sarthe':[47.8397,-0.3333],'saint-herblain':[47.2122,-1.6497],'reze':[47.1922,-1.5697],'saint-sebastien-sur-loire':[47.2079,-1.5014],'orvault':[47.2711,-1.6225],'carquefou':[47.2972,-1.4914]};
const comKey=s=>norm(s).replace(/['’]/g,' ').replace(/\b(st|ste)\b/g,m=>m==='st'?'saint':'sainte').replace(/\s+/g,'-').replace(/-+/g,'-');
function findCommune(txt){if(!txt)return'';const k=comKey(txt);if(COMMUNES[k])return k;let best='';for(const c of Object.keys(COMMUNES))if(k.includes(c)&&c.length>best.length)best=c;return best}
const COM_NOM={'guerande':'Guérande','asserac':'Assérac','camoel':'Camoël','penestin':'Pénestin','pontchateau':'Pontchâteau','besne':'Besné','prefailles':'Préfailles','reze':'Rezé','saint-andre-des-eaux':'Saint-André-des-Eaux','sable-sur-sarthe':'Sablé-sur-Sarthe','saint-sebastien-sur-loire':'Saint-Sébastien-sur-Loire','la-baule-escoublac':'La Baule-Escoublac','la-baule':'La Baule','le-pouliguen':'Le Pouliguen','le-croisic':'Le Croisic','la-turballe':'La Turballe','la-chapelle-des-marais':'La Chapelle-des-Marais','la-roche-bernard':'La Roche-Bernard','la-plaine-sur-mer':'La Plaine-sur-Mer'};
const comLbl=k=>COM_NOM[k]||k.split('-').map(w=>['sur','des','de','les','le','la','en','chef'].includes(w)?w:w[0].toUpperCase()+w.slice(1)).join('-').replace(/^./,m=>m.toUpperCase());
function kmEntre(a,b){if(!a||!b||a===b)return 0;const[p,q]=[COMMUNES[a],COMMUNES[b]];const R=6371,dl=(q[0]-p[0])*Math.PI/180,dg=(q[1]-p[1])*Math.PI/180;const h=Math.sin(dl/2)**2+Math.cos(p[0]*Math.PI/180)*Math.cos(q[0]*Math.PI/180)*Math.sin(dg/2)**2;return Math.round(2*R*Math.asin(Math.sqrt(h))*1.3)}
function rdvLieux(from,to){const L=[];const add=(date,heure,agent,txt,lib)=>{const c=findCommune(txt);if(c&&date>=from&&date<=to)L.push({date,heure:heure||'',agent:agent||defAgent(),c,lib})};
  S.visites.forEach(v=>{if(String(v.id).startsWith('rv-'))return;const b=byId('biens',v.bienId)||{};add(v.date,v.heure,v.agent||b.agent,[v.adresseBien,b.ville,b.adresse].filter(Boolean).join(' '),(v.type||'Visite')+' '+(b.ref||''))});
  S.estimations.forEach(e=>{const b=byId('biens',e.bienId)||{};add(e.dateRdv,e.heureRdv,e.agent,[e.ville,e.adresse,b.ville].filter(Boolean).join(' '),'Estimation')});
  S.rdv.forEach(r=>{const b=byId('biens',r.bienId)||{},c=byId('contacts',r.contactId)||{};add(r.date,r.heure,r.agent,[r.lieu,b.ville,c.ville].filter(Boolean).join(' '),r.type||r.titre||'Rendez-vous')});return L}

/* ---------- adresses précises et distances routières (indemnités km) ---------- */
let GEO_C={},RT_C={};try{GEO_C=JSON.parse(localStorage.getItem('crm_geo')||'{}');RT_C=JSON.parse(localStorage.getItem('crm_rt')||'{}')}catch(_){}
const gkey=x=>String(x||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
async function geocode(q){q=String(q||'').trim();if(!q)return null;const k=gkey(q);if(k in GEO_C)return GEO_C[k];
  try{const r=await fetch('https://api-adresse.data.gouv.fr/search/?q='+encodeURIComponent(q)+'&limit=1&lat=47.28&lon=-2.39').then(r=>r.json());const f=r.features&&r.features[0];
    const v=f&&f.properties.score>0.45?{lat:+f.geometry.coordinates[1].toFixed(5),lon:+f.geometry.coordinates[0].toFixed(5),label:f.properties.label,precis:['housenumber','street'].includes(f.properties.type)}:null;
    GEO_C[k]=v;try{localStorage.setItem('crm_geo',JSON.stringify(GEO_C))}catch(_){}return v}catch(_){return undefined}}
function volOiseau(a,b){const R=6371,dl=(b.lat-a.lat)*Math.PI/180,dg=(b.lon-a.lon)*Math.PI/180;const h=Math.sin(dl/2)**2+Math.cos(a.lat*Math.PI/180)*Math.cos(b.lat*Math.PI/180)*Math.sin(dg/2)**2;return 2*R*Math.asin(Math.sqrt(h))}
async function routeKm(a,b){if(!a||!b)return 0;const k=[a.lon,a.lat,b.lon,b.lat].join(',');if(k in RT_C)return RT_C[k];
  let km=null;try{const r=await fetch(`https://router.project-osrm.org/route/v1/driving/${a.lon},${a.lat};${b.lon},${b.lat}?overview=false`).then(r=>r.json());if(r.routes&&r.routes[0])km=Math.round(r.routes[0].distance/100)/10}catch(_){}
  if(km==null)return Math.round(volOiseau(a,b)*1.3*10)/10;RT_C[k]=km;try{localStorage.setItem('crm_rt',JSON.stringify(RT_C))}catch(_){}return km}
const SANS_DEPL=/appel|t[ée]l[ée]phon|visio|mail/i;
function rdvAdresses(from,to){const L=[];const add=(date,heure,agent,adr,lib)=>{adr=String(adr||'').trim();if(adr&&date>=from&&date<=to)L.push({date,heure:heure||'',agent:agent||defAgent(),adr,lib})};
  S.visites.forEach(v=>{if(String(v.id).startsWith('rv-'))return;const b=byId('biens',v.bienId)||{};add(v.date,v.heure,v.agent||b.agent,lieuVisite(v),(v.type||'Visite')+' '+(b.ref||''))});
  S.estimations.forEach(e=>add(e.dateRdv,e.heureRdv,e.agent,[e.adresse,e.cp,e.ville].filter(Boolean).join(' ')||adrBien(e.bienId),'Estimation'));
  S.rdv.forEach(r=>{if(SANS_DEPL.test((r.type||'')+' '+(r.titre||'')))return;const c=byId('contacts',r.contactId)||{};add(r.date,r.heure,r.agent,r.lieu||adrBien(r.bienId)||[c.adresse,c.cp,c.ville].filter(Boolean).join(' '),r.type||r.titre||'Rendez-vous')});return L}
let kmBusy=false;
async function kmPrecis(manual){if(!canWrite||kmBusy)return false;kmBusy=true;try{
  const to=today(),from=addTo(to,-60);const L=rdvAdresses(from,to);const by={};L.forEach(x=>{(by[x.agent+'|'+x.date]=by[x.agent+'|'+x.date]||[]).push(x)});let nb=0;const miss=new Set();
  for(const[k,arr]of Object.entries(by)){const[ag,date]=k.split('|');const domTxt=rg(ag).depart;const dom=await geocode(domTxt);if(dom===undefined)return false;if(!dom){miss.add(ag);continue}
    arr.sort((a,b)=>a.heure.localeCompare(b.heure));let km=0,pos=dom,approx=false;const et=[];
    for(const x of arr){const g=await geocode(x.adr);if(g===undefined)return false;if(!g){approx=true;continue}if(!g.precis)approx=true;km+=await routeKm(pos,g);pos=g;et.push(`${x.lib.trim()} (${g.label})`)}
    if(!et.length)continue;km+=await routeKm(pos,dom);km=Math.round(km);
    const id=`auto-${ag}-${date}`,o=byId('trajets',id);if(o&&o.corrige)continue;const motif='Tournée : '+et.join(' → ');if(o&&n(o.km)===km&&o.motif===motif)continue;
    await put('trajets',id,{date,agent:ag,motif,km,depart:'Domicile',arrivee:'retour au domicile',ar:false,auto:true,precis:!approx,calcul:'distance routière'},{log:false});nb++}
  if(manual)toast(nb?`${nb} tournée(s) calculée(s) au kilomètre près`:(miss.size?'Renseignez votre adresse de départ dans Paramètres':'Aucun nouveau trajet à calculer'));return true}finally{kmBusy=false}}

async function kmDepuisAgenda(manual){if(!canWrite)return;if(await kmPrecis(manual))return;const to=today(),from=addTo(to,-60);const L=rdvLieux(from,to);const by={};L.forEach(x=>{(by[x.agent+'|'+x.date]=by[x.agent+'|'+x.date]||[]).push(x)});let nb=0,miss=new Set();
  for(const[k,arr]of Object.entries(by)){const[ag,date]=k.split('|');const dep=findCommune(rg(ag).depart);if(!dep){miss.add(ag);continue}
    arr.sort((a,b)=>a.heure.localeCompare(b.heure));let km=0,pos=dep;const et=[];for(const x of arr){km+=kmEntre(pos,x.c);pos=x.c;et.push(`${x.lib.trim()} (${comLbl(x.c)})`)}km+=kmEntre(pos,dep);
    const id=`auto-${ag}-${date}`,o=byId('trajets',id);if(o&&o.corrige)continue;if(o&&n(o.km)===km&&o.motif==='Tournée : '+et.join(', '))continue;
    await put('trajets',id,{date,agent:ag,motif:'Tournée : '+et.join(', '),km,depart:'Domicile',arrivee:[...new Set(arr.map(x=>comLbl(x.c)))].join(' → ')+' → retour',ar:false,auto:true},{log:false});nb++}
  if(manual)toast(nb?`${nb} tournée(s) ajoutée(s) ou mise(s) à jour`:(miss.size?'Renseignez votre commune de départ dans Paramètres':'Aucun nouveau trajet à calculer'))}

async function migrateV3(){if(!db||!canWrite||(CFG.meta&&CFG.meta.v3))return;
  try{const R=CFG.reglages||{};if(R.Nathalie&&n(R.Nathalie.cv)===5){CFG.reglages=Object.assign({},R,{Nathalie:Object.assign({},R.Nathalie,{cv:8})});await db.doc('config/reglages').set(CFG.reglages)}
    CFG.meta=Object.assign({},CFG.meta||{},{v3:true});await db.doc('config/meta').set(CFG.meta)}catch(_){}}
async function migrateV4(){if(!db||!canWrite||(CFG.meta&&CFG.meta.v4))return;
  try{const R=Object.assign({},CFG.reglages||{});R.Manon=Object.assign({},R.Manon||{},{acreFin:'2027-10-31'});if(!n(R.Manon.acrePct))R.Manon.acrePct=25;R.Nathalie=Object.assign({},R.Nathalie||{},{part3g:5});
    if(R.repartition)R.repartition=Object.assign({},R.repartition,{Nathalie:Object.assign({},R.repartition.Nathalie||{},{pack:360})});
    CFG.reglages=R;await db.doc('config/reglages').set(R);CFG.meta=Object.assign({},CFG.meta||{},{v4:true});await db.doc('config/meta').set(CFG.meta);render()}catch(_){}}
/* =========================================================
   10. VENTES RÉELLES DU SECTEUR (DVF)
   Pas d'accès direct possible depuis le CRM : import du fichier CSV DVF de la commune (data.gouv.fr).
   ========================================================= */
const INSEE={'la-baule-escoublac':'44055','la-baule':'44055','pornichet':'44132','le-pouliguen':'44135','guerande':'44069','batz-sur-mer':'44010','le-croisic':'44049','la-turballe':'44211','piriac-sur-mer':'44125','mesquer':'44097','saint-nazaire':'44184'};
const dvfCache={};
function csvParse(txt){const sep=txt.slice(0,2000).split('\n')[0].includes('|')?'|':txt.slice(0,2000).split('\n')[0].split(';').length>txt.slice(0,2000).split('\n')[0].split(',').length?';':',';
  const rows=[];let row=[],f='',q=false;for(let i=0;i<txt.length;i++){const ch=txt[i];if(q){if(ch==='"'){if(txt[i+1]==='"'){f+='"';i++}else q=false}else f+=ch}else if(ch==='"')q=true;else if(ch===sep){row.push(f);f=''}else if(ch==='\n'){row.push(f.replace(/\r$/,''));rows.push(row);row=[];f=''}else f+=ch}
  if(f||row.length){row.push(f);rows.push(row)}return rows}
async function importDVF(){const f=(await pickFiles('.csv,.txt,text/csv',false))[0];if(!f)return;toast('Lecture du fichier DVF…');
  const R=csvParse(await f.text());if(R.length<2)return toast('Fichier DVF vide ou illisible');const H=R[0].map(h=>norm(h).replace(/\s+/g,'_'));const ix=(...ks)=>{for(const k of ks){const i=H.indexOf(k);if(i>=0)return i}return-1};
  const I={id:ix('id_mutation'),date:ix('date_mutation'),nat:ix('nature_mutation'),val:ix('valeur_fonciere'),num:ix('adresse_numero','no_voie'),voie:ix('adresse_nom_voie','voie'),typev:ix('type_de_voie'),com:ix('nom_commune','commune'),type:ix('type_local'),surf:ix('surface_reelle_bati'),pieces:ix('nombre_pieces_principales'),terr:ix('surface_terrain')};
  if(I.date<0||I.val<0||I.type<0)return toast('Colonnes DVF non reconnues (date, valeur foncière, type local)');
  const num=v=>parseFloat(String(v||'').replace(/\s/g,'').replace(',','.'))||0;const dt=v=>{v=String(v||'');const m=v.match(/^(\d{2})\/(\d{2})\/(\d{4})/);return m?`${m[3]}-${m[2]}-${m[1]}`:v.slice(0,10)};
  const G={};for(const r of R.slice(1)){if(r.length<5)continue;if(I.nat>=0&&!/vente/i.test(r[I.nat]||''))continue;const key=I.id>=0?r[I.id]:[r[I.date],r[I.val],r[I.com]].join('|');(G[key]=G[key]||[]).push(r)}
  const by={};let k=0;
  for(const L of Object.values(G)){const dw=L.filter(r=>/^(maison|appartement)$/i.test(r[I.type]||''));if(dw.length!==1)continue;const r=dw[0];const prix=num(r[I.val]),surf=num(r[I.surf]);if(!prix||!surf)continue;
    const c=comKey(r[I.com]);const d=dt(r[I.date]);const terr=L.reduce((s,x)=>s+(I.terr>=0?num(x[I.terr]):0),0);
    const adr=[r[I.num],I.typev>=0?r[I.typev]:'',r[I.voie]].filter(Boolean).join(' ').toLowerCase();
    (by[c+'-'+d.slice(0,4)]=by[c+'-'+d.slice(0,4)]||{commune:c,annee:d.slice(0,4),rows:[]}).rows.push([d,prix,/^m/i.test(r[I.type])?'M':'A',surf,num(r[I.pieces])||'',terr||'',adr]);k++}
  for(const[id,o]of Object.entries(by)){let old=[];try{const g=await db.collection('dvf').get();const doc=g.docs.find(x=>x.id===id);if(doc)old=doc.data().rows||[]}catch(_){}
    const seen=new Set(old.map(x=>x.slice(0,4).join('|')));const rows=[...old,...o.rows.filter(x=>!seen.has(x.slice(0,4).join('|')))];await db.collection('dvf').doc(id).set({commune:o.commune,annee:o.annee,maj:today(),rows});delete dvfCache[o.commune]}
  toast(`${k} ventes importées (${Object.keys(by).map(x=>comLbl(by[x].commune)+' '+by[x].annee).join(', ')})`);render();if(D)openRec(D.c,D.id)}
async function dvfRows(c){if(dvfCache[c])return dvfCache[c];try{const g=await db.collection('dvf').get();const rows=[];g.docs.forEach(d=>{const o=d.data();if(o.commune===c)rows.push(...o.rows)});return dvfCache[c]=rows}catch(_){return[]}}
const med=a=>{if(!a.length)return 0;const s=[...a].sort((x,y)=>x-y),m=s.length>>1;return s.length%2?s[m]:(s[m-1]+s[m])/2},quant=(a,q)=>{const s=[...a].sort((x,y)=>x-y);return s.length?s[Math.min(s.length-1,Math.floor(q*(s.length-1)))]:0};
async function comparables(o){const c=findCommune([o.ville,o.adresse].filter(Boolean).join(' '));if(!c)return{c:'',L:[]};const rows=await dvfRows(c);const ty=o.type==='Appartement'?'A':o.type?'M':'';const s=n(o.surface),lim=addTo(today(),-365*3);
  const pick=f=>rows.filter(r=>r[0]>=lim&&(!ty||r[2]===ty)&&(!s||(r[3]>=s*(1-f)&&r[3]<=s*(1+f))));let L=pick(.25);if(L.length<5)L=pick(.5);if(L.length<5&&s)L=rows.filter(r=>r[0]>=lim&&(!ty||r[2]===ty));
  L=L.sort((a,b)=>b[0].localeCompare(a[0]));const pm=L.map(r=>r[1]/r[3]);return{c,L,n:rows.length,med:Math.round(med(pm)),p25:Math.round(quant(pm,.25)),p75:Math.round(quant(pm,.75)),s}}
function dvfCard(o,kind){const id='dvf_'+Math.random().toString(36).slice(2);setTimeout(()=>dvfFill(id,o),30);return`<div class="card" style="margin-bottom:12px" id="${id}"><h3>Ventes réelles du secteur (DVF)</h3><div class="sub">Chargement…</div></div>`}
async function dvfFill(id,o){const el=document.getElementById(id);if(!el)return;const r=await comparables(o);const c=r.c;const ins=INSEE[c];
  const imp=canWrite?`<button class="ghost sm" data-dvfimp="1">${ico('up')} Importer un fichier DVF</button>`:'';const dl=`<a class="btn sm" href="${ins?`https://files.data.gouv.fr/geo-dvf/latest/csv/${new Date().getFullYear()-1}/communes/44/${ins}.csv`:'https://files.data.gouv.fr/geo-dvf/latest/csv/'}" target="_blank" rel="noopener" data-stop="1">Télécharger le fichier de ${c?esc(comLbl(c)):'la commune'}</a>`;
  if(!c){el.innerHTML=`<h3>Ventes réelles du secteur (DVF)</h3><div class="sub">Commune non reconnue : renseignez la ville.</div>`;return}
  if(!r.n){el.innerHTML=`<h3>Ventes réelles du secteur (DVF)</h3><p class="sub">Aucune donnée DVF importée pour ${esc(comLbl(c))}. Téléchargez le fichier CSV de la commune (données publiques « Demandes de valeurs foncières », data.gouv.fr), une année par fichier, puis importez-le.</p><div class="acts" style="gap:8px">${dl}${imp}</div>`;return}
  el.innerHTML=`<h3>Ventes réelles du secteur (DVF) <span class="sub" style="font:500 13px Montserrat">${esc(comLbl(c))} · ${r.L.length} vente(s) comparable(s), 3 dernières années</span></h3>
   ${r.L.length?`<div class="kpis" style="margin:0 0 10px"><div class="kpi"><b>${eur(r.med)}</b><span>Prix médian au m²</span></div><div class="kpi"><b>${eur(r.p25)} – ${eur(r.p75)}</b><span>Fourchette au m² (1er–3e quartile)</span></div>${r.s?`<div class="kpi alert"><b>${eur(Math.round(r.med*r.s/1000)*1000)}</b><span>Valeur indicative (${nf.format(r.s)} m²)</span></div>`:''}</div>
   <div class="scroll"><table><thead><tr><th>Date</th><th>Type</th><th class="num">Surface</th><th class="num">Pièces</th><th class="num">Prix</th><th class="num">€/m²</th><th>Adresse</th></tr></thead><tbody>${r.L.slice(0,12).map(x=>`<tr><td>${dfr(x[0])}</td><td>${x[2]==='A'?'Appartement':'Maison'}</td><td class="num">${nf.format(x[3])} m²</td><td class="num">${x[4]||''}</td><td class="num">${eur(x[1])}</td><td class="num">${eur(Math.round(x[1]/x[3]))}</td><td class="sub">${esc(x[6]||'')}</td></tr>`).join('')}</tbody></table></div>`:'<div class="sub">Pas de vente comparable (même type, surface proche) dans les données importées.</div>'}
   <div class="acts" style="gap:8px;margin-top:8px">${dl}${imp}</div><p class="sub" style="margin:6px 0 0">Source : DVF (DGFiP, data.gouv.fr). Prix hors frais, mobilier possible inclus. Données publiques, sans nom de personne.</p>`}
document.addEventListener('click',e=>{if(e.target.closest('[data-dvfimp]'))importDVF()});

/* =========================================================
   6. RAPPORT DE FIN DE MANDAT (bilan PDF + proposition de renouvellement)
   ========================================================= */
async function ensureBilanTasks(){if(!canWrite)return;for(const m of S.mandats){if(!m.dateFin||!['Actif','Expire bientôt','Expiré'].includes(mandatEtat(m)))continue;const b=byId('biens',m.bienId);if(!b||['Vendu','Compromis signé','Acte authentique prévu'].includes(b.statut))continue;
  for(const[tid,ech,t]of[['bilan-'+m.id,addTo(m.dateFin,-30),'Préparer le bilan de fin de mandat (J-30)'],['bilan2-'+m.id,m.dateFin,'Mandat arrivé à échéance : bilan et renouvellement']]){if(ech>addTo(today(),30)||byId('taches',tid))continue;
    await put('taches',tid,{titre:`${t} – ${lbl('biens',m.bienId)}`,echeance:ech<today()?today():ech,priorite:'Haute',statut:'À faire',bienId:m.bienId,contactId:m.vendeurId||'',agent:m.agent||b.agent||defAgent(),description:'Ouvrez la tâche puis « Bilan de fin de mandat (PDF) » pour préparer le rendez-vous avec le vendeur.'},{log:false})}}}
async function bilanMandat(m){const b=byId('biens',m.bienId);if(!b)return toast('Bien introuvable');const ag=m.agent||b.agent||defAgent();
  const V=S.visites.filter(v=>v.bienId===b.id).sort((a,c)=>String(a.date).localeCompare(c.date)),O=S.transactions.filter(t=>t.bienId===b.id&&(n(t.prixOffre)||n(t.prixAccepte)||/Offre/.test(t.etape||''))),P=(S.posts||[]).filter(p=>p.bienId===b.id);
  const dvf=await comparables({ville:b.ville,adresse:b.adresse,type:b.type,surface:b.surface});const debut=b.dateEnLigne||m.dateSignature||m.dateDebut||b.creeLe;
  const valDVF=dvf.L&&dvf.L.length&&dvf.s?Math.round(dvf.med*dvf.s/1000)*1000:0;
  const chaud=V.filter(v=>v.interet==='Très intéressé').length,froid=V.filter(v=>v.interet==='Pas intéressé').length;
  const analyse=[V.length?`${V.length} visite(s) réalisée(s)${chaud?`, dont ${chaud} avec un intérêt marqué`:''}${froid?`, ${froid} sans intérêt`:''}.`:'Aucune visite enregistrée sur la période.',O.length?`${O.length} offre(s) reçue(s).`:'Aucune offre reçue.',valDVF&&n(b.prix)?`Les ventes réelles comparables (DVF) situent le bien autour de ${eur(valDVF)} (${eur(dvf.med)}/m²), pour un prix affiché de ${eur(b.prix)}.`:''].filter(Boolean).join(' ');
  window.__bil=null;const ok=await ask(`<h2>Bilan de fin de mandat</h2><p class="sub">${bTag(b.id)} · mandat ${esc(m.numero||'')} ${m.dateFin?'· fin le '+dfr(m.dateFin):''}</p><div class="form">
    <label>Prix conseillé (€)<input data-bil="prix" value="${esc(valDVF||b.prix||'')}"></label><label>Type de mandat proposé<select data-bil="type">${['Exclusif','Semi-exclusif','Simple'].map(x=>`<option ${x===(m.type==='Simple'?'Exclusif':m.type||'Exclusif')?'selected':''}>${x}</option>`).join('')}</select></label>
    <label>Durée proposée<select data-bil="duree"><option>3 mois</option><option>6 mois</option><option>12 mois</option></select></label>
    <label class="w">Analyse (modifiable)<textarea data-bil="analyse" style="min-height:110px">${esc(analyse)}</textarea></label></div>`,'Générer le PDF');if(!ok)return;const f=window.__bil||{};
  let doc;try{doc=await newPdf('portrait')}catch(_){return toast('Module PDF indisponible')}
  let y=pHead(doc,'Bilan de fin de mandat',b);const jours=debut?ecart(debut,today()):0;
  y=pBand(doc,y,[['Commercialisation',jours?(jours>=60?Math.round(jours/30)+' mois':jours+' jours'):''],['Visites',String(V.length)],['Offres reçues',String(O.length)],['Publications',String(P.length)],['Prix affiché',b.prix&&eur(b.prix)]]);
  y=pSec(doc,y,'Le mandat',[`Mandat ${m.type||''}${m.numero?' n° '+m.numero:''}${m.dateSignature?', signé le '+dfr(m.dateSignature):''}${m.dateFin?', échéance le '+dfr(m.dateFin):''}.`,debut&&`En commercialisation depuis le ${dfr(debut)}.`].filter(Boolean).join('\n'));
  if(V.length){if(y>220){doc.addPage();y=20}doc.setTextColor(...NAVY);doc.setFont('helvetica','bold');doc.setFontSize(10.5);doc.text('Visites et retours des visiteurs',14,y);
    doc.autoTable({startY:y+2,head:[['Date','Visiteur','Intérêt','Retours']],body:V.map(v=>[dfr(v.date),pdfT(lbl('contacts',v.acquereurId)||'—'),pdfT(v.interet||''),pdfT([v.positifs&&'+ '+v.positifs,v.negatifs&&'– '+v.negatifs].filter(Boolean).join('\n').slice(0,300))]),theme:'grid',styles:{fontSize:8,cellPadding:1.5},headStyles:{fillColor:NAVY},columnStyles:{0:{cellWidth:20},1:{cellWidth:34},2:{cellWidth:24}}});y=doc.lastAutoTable.finalY+7}
  y=pSec(doc,y,'Offres reçues',O.map(t=>`${dfr(t.dateOffre)||''} : ${eur(t.prixOffre||t.prixAccepte)} – ${t.etape||''}`).join('\n')||'Aucune offre reçue.');
  const J=String(b.journal||'').split('\n').filter(Boolean).slice(0,8);
  y=pSec(doc,y,'Publications et actions menées',[P.length&&`${P.length} publication(s) sur les réseaux sociaux (${[...new Set(P.map(p=>p.reseau))].join(', ')})${P.reduce((s,p)=>s+n(p.vues),0)?`, ${nf.format(P.reduce((s,p)=>s+n(p.vues),0))} vues au total`:''}.`,...J].filter(Boolean).join('\n'));
  if(dvf.L&&dvf.L.length)y=pSec(doc,y,'Comparaison avec les ventes du secteur (DVF)',`${dvf.L.length} vente(s) comparable(s) à ${comLbl(dvf.c)} sur 3 ans : prix médian ${eur(dvf.med)}/m² (fourchette ${eur(dvf.p25)} – ${eur(dvf.p75)}/m²).${valDVF?` Valeur indicative pour ${nf.format(dvf.s)} m² : ${eur(valDVF)}.`:''}`);
  y=pSec(doc,y,'Analyse',f.analyse);
  y=pConcl(doc,y,`Proposition de renouvellement : mandat ${f.type||'Exclusif'} de ${f.duree||'3 mois'}, au prix de ${eur(f.prix||b.prix)} honoraires inclus. Nous en parlons ensemble lors de notre rendez-vous.`);
  pFoot(doc,b,'Document de travail préparé pour le rendez-vous avec le vendeur.');await saveFicheDoc(doc,b,'Bilan de fin de mandat','bilan')}
document.addEventListener('click',e=>{const b=e.target.closest('#mbox [data-m="1"]');if(b&&document.querySelector('[data-bil]')){const o={};document.querySelectorAll('[data-bil]').forEach(x=>o[x.dataset.bil]=x.value);window.__bil=o}},true);

/* =========================================================
   15. PROSPECTION : REGISTRE D'ADRESSES, COURRIERS EN LOT, CAMPAGNES
   ========================================================= */
const ADR_ORIG=['Adresse donnée','Démarche (porte-à-porte, repérage)','DPE (ADEME)'],ADR_STAT=['À contacter','Courrier envoyé','Relancé','Rendez-vous obtenu','Mandat obtenu','Sans suite'];
function vProspectionReg(){const tab=ui.prosTab||'registre';const seg=`<div class="seg" style="margin-bottom:14px">${[['registre','Registre d\'adresses'],['campagnes','Campagnes et retours'],['actions','Actions et prospects']].map(([k,l])=>`<button data-prost="${k}" aria-pressed="${tab===k}">${l}</button>`).join('')}</div>`;
  if(tab==='actions')return vProspection().replace('<div class="kpis">',seg+'<div class="kpis">');
  const A=S.adresses.filter(mine);
  if(tab==='campagnes')return pageHead('Prospection','Courriers envoyés, retours et résultats par campagne et par secteur.')+seg+campStats(A);
  const k=[['Adresses',A.length],['À contacter',A.filter(a=>a.statut==='À contacter'&&!a.opposition).length],['Courriers envoyés',A.filter(a=>a.dateEnvoi).length],['Rendez-vous / mandats',A.filter(a=>['Rendez-vous obtenu','Mandat obtenu'].includes(a.statut)).length]];
  return pageHead('Prospection','Registre des adresses (données, démarche, DPE), courriers en lot et suivi des retours.',(canWrite?`<button class="ghost" data-dpeimp="1">${ico('up')} Importer des DPE (ADEME)</button><button class="ghost" data-courriers="1">${ico('pdf')} Courriers en lot</button>`:'')+addBtn('adresses','Nouvelle adresse'))+seg
   +`<div class="kpis">${k.map(x=>`<div class="kpi"><b>${x[1]}</b><span>${x[0]}</span></div>`).join('')}</div>`+listBlock('adresses')
   +`<p class="sub" style="margin-top:8px">RGPD : seules l'adresse, l'origine et, si connu, le nom du propriétaire sont conservés. Cochez « Opposition » si la personne ne souhaite plus être contactée : elle est exclue des courriers. Supprimez la fiche pour une demande d'effacement.</p>`}
function campStats(A){const C={};A.filter(a=>a.campagne).forEach(a=>{const c=C[a.campagne]=C[a.campagne]||{n:0,rep:0,rdv:0,man:0,villes:{},date:a.dateEnvoi||''};c.n++;const rep=a.retour&&a.retour!=='Pas de réponse';if(rep)c.rep++;const rdv=['Rendez-vous obtenu','Mandat obtenu'].includes(a.statut)||['Rendez-vous','Estimation','Mandat'].includes(a.resultat);if(rdv)c.rdv++;if(a.statut==='Mandat obtenu'||a.resultat==='Mandat')c.man++;
   const v=a.ville||'—';const s=c.villes[v]=c.villes[v]||{n:0,rep:0,rdv:0,man:0};s.n++;if(rep)s.rep++;if(rdv)s.rdv++;if(a.statut==='Mandat obtenu'||a.resultat==='Mandat')s.man++});
  const pc=(a,b)=>b?Math.round(a/b*100)+' %':'–';const ks=Object.keys(C).sort((a,b)=>String(C[b].date).localeCompare(C[a].date));
  if(!ks.length)return'<div class="card"><div class="sub">Aucune campagne pour l\'instant : générez des courriers en lot depuis le registre d\'adresses.</div></div>';
  return ks.map(k=>{const c=C[k];return`<div class="card" style="margin-bottom:14px"><h3>${esc(k)} <span class="sub" style="font:500 13px Montserrat">${c.date?'envoyée le '+dfr(c.date):''}</span></h3><div class="kpis" style="margin:0 0 10px"><div class="kpi"><b>${c.n}</b><span>Courriers</span></div><div class="kpi"><b>${c.rep} · ${pc(c.rep,c.n)}</b><span>Retours</span></div><div class="kpi"><b>${c.rdv} · ${pc(c.rdv,c.n)}</b><span>Rendez-vous</span></div><div class="kpi"><b>${c.man} · ${pc(c.man,c.n)}</b><span>Mandats</span></div></div>
   <div class="scroll"><table><thead><tr><th>Secteur</th><th class="num">Courriers</th><th class="num">Taux de retour</th><th class="num">Rendez-vous</th><th class="num">Mandats</th></tr></thead><tbody>${Object.entries(c.villes).sort((a,b)=>b[1].n-a[1].n).map(([v,s])=>`<tr><td>${esc(v)}</td><td class="num">${s.n}</td><td class="num">${pc(s.rep,s.n)}</td><td class="num">${s.rdv}</td><td class="num">${s.man}</td></tr>`).join('')}</tbody></table></div></div>`}).join('')}
async function importDPEAdresses(){const f=(await pickFiles('.csv,.txt,text/csv',false))[0];if(!f)return;const R=csvParse(await f.text());if(R.length<2)return toast('Fichier vide');
  const H=R[0].map(h=>norm(h).replace(/[^a-z0-9]+/g,'_'));const ix=(...re)=>H.findIndex(h=>re.some(r=>r.test(h)));
  const I={adr:ix(/^adresse.*ban/,/^adresse_brut/,/^adresse/),cp:ix(/code_postal.*ban/,/code_postal/),ville:ix(/nom_+commune.*ban/,/commune/),dpe:ix(/etiquette_dpe/,/classe.*energ/),ges:ix(/etiquette_ges/,/classe.*ges/),date:ix(/date_etablissement/,/date.*dpe/),type:ix(/type_batiment/,/type_logement/),num:ix(/^n_?dpe$/,/numero_dpe/)};
  if(I.adr<0)return toast('Colonne adresse introuvable (fichier ADEME DPE attendu)');const seen=new Set(S.adresses.map(a=>norm(a.adresse)+'|'+String(a.cp||'')));let k=0,skip=0;
  for(const r of R.slice(1)){const adr=(r[I.adr]||'').trim();if(!adr)continue;let cp=I.cp>=0?r[I.cp]:'',ville=I.ville>=0?r[I.ville]:'';const m=adr.match(/^(.*?)\s+(\d{5})\s+(.+)$/);const a0=m?m[1]:adr;if(m){cp=cp||m[2];ville=ville||m[3]}
    const key=norm(a0)+'|'+cp;if(seen.has(key)){skip++;continue}seen.add(key);const d=I.date>=0?String(r[I.date]).slice(0,10):'';const t=I.type>=0?r[I.type]:'';
    await put('adresses',null,{adresse:a0,cp,ville:capW(ville),origine:'DPE (ADEME)',dpe:(I.dpe>=0?String(r[I.dpe]).trim().toUpperCase():'').slice(0,1),ges:(I.ges>=0?String(r[I.ges]).trim().toUpperCase():'').slice(0,1),dpeDate:/^\d{4}-/.test(d)?d:'',typeBien:/appart/i.test(t)?'Appartement':/maison/i.test(t)?'Maison':'',date:today(),agent:defAgent(),statut:'À contacter',notes:I.num>=0&&r[I.num]?'N° DPE '+r[I.num]:''},{log:false});k++;if(k%40===0)await new Promise(r=>setTimeout(r,50))}
  toast(`${k} adresse(s) ajoutée(s)${skip?`, ${skip} déjà présente(s)`:''}`)}
function lettreTexte(a,ag){const L=[];const cl=a.dpe;
  if(a.origine==='DPE (ADEME)'){L.push(`Je me permets de vous écrire au sujet de votre bien situé ${a.adresse}${a.ville?' à '+a.ville:''}, qui a récemment fait l'objet d'un diagnostic de performance énergétique${cl?` (classe ${cl})`:''}.`);
    if(cl==='G')L.push('Depuis le 1er janvier 2025, les logements classés G ne peuvent plus être proposés à la location (nouveaux baux et renouvellements). Que vous envisagiez des travaux, une vente ou simplement d\'y voir plus clair, je peux vous aider à évaluer les options et leur impact sur la valeur de votre bien.');
    else if(cl==='F')L.push('Les logements classés F ne pourront plus être proposés à la location à partir du 1er janvier 2028. C\'est le bon moment pour faire le point sur la valeur de votre bien et sur les options qui s\'offrent à vous : travaux, location ou vente.');
    else if(cl==='E')L.push('Les logements classés E seront concernés par l\'interdiction de mise en location à partir du 1er janvier 2034. Anticiper permet de choisir sereinement entre travaux, location ou vente.');
    else L.push('Un DPE récent est souvent le signe d\'un projet en préparation. Si vous réfléchissez à vendre, je serais ravie de vous accompagner.')}
  else if(/^Démarche/.test(a.origine))L.push(`Je suis passée récemment dans votre rue, ${a.adresse}${a.ville?' à '+a.ville:''}, un secteur très recherché par les acquéreurs que j'accompagne.`,'Si vous envisagez de vendre, aujourd\'hui ou dans les mois à venir, je serais ravie d\'en parler avec vous.');
  else L.push(`Je me permets de vous contacter au sujet de votre bien situé ${a.adresse}${a.ville?' à '+a.ville:''} : on m'a indiqué que vous pourriez envisager un projet de vente.`,'Si c\'est le cas, je serais ravie de vous accompagner, en toute discrétion.');
  L.push('Je vous propose une estimation gratuite et sans engagement, réalisée sur place, appuyée sur les ventes réelles du secteur. Vous pouvez me joindre directement au '+(rg(ag).sigTel||'')+' ou par e-mail à '+(rg(ag).sigEmail||'')+'.');
  L.push('Dans l\'attente du plaisir d\'échanger avec vous, je vous prie d\'agréer, Madame, Monsieur, l\'expression de mes salutations distinguées.');return L}
async function courriersEnLot(){const all=rowsOf('adresses').filter(a=>!a.opposition&&['À contacter','Relancé'].includes(a.statut||'À contacter'));
  if(!all.length)return ask('<h2>Courriers en lot</h2><p>Aucune adresse « À contacter » dans la liste affichée (filtres compris). Les adresses avec opposition RGPD sont exclues.</p>','OK',false,'');
  window.__camp=null;const ok=await ask(`<h2>Courriers en lot</h2><p>${all.length} courrier(s) pour les adresses « À contacter » de la liste affichée (filtres compris). Le texte est adapté à l'origine de l'adresse (lettre spéciale DPE selon la classe énergie) et signé par l'agent de chaque adresse.</p><div class="form"><label class="w">Nom de la campagne<input id="campNom" value="${esc('Courriers '+(ui.f.adresses&&ui.f.adresses.origine?ui.f.adresses.origine.replace(/ \(.*/,'')+' ':'')+MOIS_LONG[new Date().getMonth()]+' '+new Date().getFullYear())}"></label></div><p class="sub">Les adresses passent en « Courrier envoyé » et une relance est proposée dans un mois.</p>`,'Générer le PDF');
  if(!ok)return;const camp=(window.__camp||'Campagne').trim();let doc;try{doc=await newPdf('portrait')}catch(_){return toast('Module PDF indisponible')}
  all.forEach((a,i)=>{if(i)doc.addPage();const ag=a.agent||defAgent();doc.setFillColor(...NAVY);doc.rect(0,0,210,6,'F');doc.setTextColor(...NAVY);doc.setFont('helvetica','bold');doc.setFontSize(13);doc.text(pdfT(rg(ag).sigNom||ag),14,22);doc.setFont('helvetica','normal');doc.setFontSize(8.5);doc.setTextColor(...GREY);doc.text(pdfT(sigLines(ag).slice(1).join(' · ')),14,27);
    doc.setTextColor(...INK);doc.setFontSize(10.5);doc.text(pdfT([a.proprietaire||'Madame, Monsieur',a.adresse,[a.cp,a.ville].filter(Boolean).join(' ')].filter(Boolean)),118,52);
    doc.setFontSize(9.5);doc.text(pdfT((a.ville?a.ville+', le ':'Le ')+new Date().toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'})),118,78);
    doc.setFont('helvetica','bold');doc.setFontSize(10.5);doc.text('Madame, Monsieur,',14,96);doc.setFont('helvetica','normal');let y=106;for(const p of lettreTexte(a,ag)){const L=doc.splitTextToSize(pdfT(p),182);doc.text(L,14,y);y+=L.length*5.2+4}
    doc.text(pdfT(sigLines(ag).slice(0,4)),118,y+10);doc.setFontSize(6);doc.setTextColor(...GREY);doc.text(doc.splitTextToSize(pdfT(rg(ag).mention||''),182),105,282,{align:'center'});
    doc.setFontSize(6.5);doc.text(pdfT('Conformément au RGPD, vous pouvez vous opposer à tout nouvel envoi en me le signalant par téléphone ou par e-mail.'),105,290,{align:'center'})});
  await saveFile(`courriers-${norm(camp).replace(/\W+/g,'-')}.pdf`,doc.output('blob'));
  for(const a of all)await put('adresses',a.id,{statut:'Courrier envoyé',campagne:camp,dateEnvoi:today()},{log:false});
  const tid='camp-'+norm(camp).replace(/\W+/g,'-').slice(0,40);await put('taches',tid,{titre:`Relancer la campagne « ${camp} » (${all.length} courriers)`,echeance:addTo(today(),30),priorite:'Normale',statut:'À faire',agent:defAgent(),description:'Un mois après l\'envoi : appeler ou repasser aux adresses sans retour, puis noter le retour et le résultat dans le registre.'},{log:false});
  toast(`${all.length} courriers générés · relance prévue le ${dfr(addTo(today(),30))}`)}
document.addEventListener('click',e=>{const b=e.target.closest('#mbox [data-m="1"]');if(b&&$('#campNom'))window.__camp=$('#campNom').value},true);
document.addEventListener('click',e=>{const t=e.target.closest('[data-prost],[data-dpeimp],[data-courriers]');if(!t)return;if(t.dataset.prost){ui.prosTab=t.dataset.prost;render()}else if(t.dataset.dpeimp)importDPEAdresses();else courriersEnLot()});

/* =========================================================
   3. RÉSEAUX SOCIAUX : JOURNAL, STATISTIQUES, SYNTHÈSE, RESTE À POSTER
   Pas d'accès direct aux statistiques Meta/TikTok/LinkedIn : import CSV (Meta Business Suite) ou saisie rapide.
   ========================================================= */
const RESEAUX=['Instagram','Facebook','TikTok','LinkedIn'],POST_TYPES=['Nouveau bien','Vendu','Sous compromis','Conseil','Coulisses','Témoignage','Autre'];

const RSD={todo:false};
function rsDiffusion(){const P=S.posts;const RZ=['Instagram','Facebook','LinkedIn'].concat(P.some(p=>p.reseau==='TikTok')?['TikTok']:[]);
  const biens=S.biens.filter(mine).filter(b=>SUIVI_VENDEUR.includes(b.statut)).sort((a,b)=>String(b.dateEnLigne||'').localeCompare(String(a.dateEnLigne||'')));
  const has=(b,r)=>P.some(p=>p.bienId===b.id&&p.reseau===r);const reste=b=>['Instagram','Facebook'].some(r=>!has(b,r));
  const rows=biens.filter(b=>!RSD.todo||reste(b));const nReste=biens.filter(reste).length;
  const st=b=>{const Q=P.filter(p=>p.bienId===b.id);const o={v:0,l:0,c:0,e:0,last:''};Q.forEach(p=>{o.v+=n(p.vues);o.l+=n(p.likes);o.c+=n(p.commentaires);o.e+=n(p.partages);if(String(p.date)>o.last)o.last=p.date});return o};
  const T={v:0,l:0,c:0,e:0};const body=rows.map(b=>{const o=st(b);T.v+=o.v;T.l+=o.l;T.c+=o.c;T.e+=o.e;
    return`<tr><td data-open="biens" data-id="${esc(b.id)}" style="cursor:pointer"><span class="b">${bTag(b.id)}</span>${b.statut!=='En commercialisation'?` <span class="sub">· ${esc(b.statut)}</span>`:''}<div class="sub">${b.dateEnLigne?'en ligne le '+dfr(b.dateEnLigne):''}${o.last?' · dernier post le '+dfr(o.last):''}</div></td>${RZ.map(r=>`<td style="text-align:center"><input type="checkbox" style="width:20px;min-height:20px" data-rsd="${esc(b.id)}|${r}" ${has(b,r)?'checked':''} ${canWrite?'':'disabled'} aria-label="${esc(r)} : publié"></td>`).join('')}<td class="num">${o.v?nf.format(o.v):''}</td><td class="num">${o.l?nf.format(o.l):''}</td><td class="num">${o.c?nf.format(o.c):''}</td><td class="num">${o.e?nf.format(o.e):''}</td></tr>`}).join('');
  return`<h2 style="margin:30px 0 12px">Diffusion des biens sur les réseaux</h2><div class="card"><div class="filters" style="margin:0 0 8px"><span class="sub">Cochez quand un bien est publié : la publication est ajoutée au journal (avec la date du jour). <b>${nReste}</b> bien${nReste>1?'s':''} reste${nReste>1?'nt':''} à poster sur Instagram ou Facebook.</span><span style="flex:1"></span><label class="fcb"><input type="checkbox" style="width:15px;height:15px;min-height:0" data-rsdtodo="1" ${RSD.todo?'checked':''}> Seulement ceux à poster</label></div>
   <div class="scroll"><table><thead><tr><th>Bien</th>${RZ.map(r=>`<th style="text-align:center">${r}</th>`).join('')}<th class="num">Vues</th><th class="num">J'aime</th><th class="num">Comm.</th><th class="num">Partages / envois</th></tr></thead><tbody>${body||`<tr><td colspan="${RZ.length+5}" class="sub">${RSD.todo?'Tous les biens sont publiés.':'Aucun bien en commercialisation.'}</td></tr>`}</tbody>
   ${rows.length?`<tfoot><tr><td><b>Total</b></td>${RZ.map(()=>'<td></td>').join('')}<td class="num"><b>${nf.format(T.v)}</b></td><td class="num"><b>${nf.format(T.l)}</b></td><td class="num"><b>${nf.format(T.c)}</b></td><td class="num"><b>${nf.format(T.e)}</b></td></tr></tfoot>`:''}</table></div>
   <p class="sub" style="margin-top:8px">Les vues, j'aime, commentaires et partages / envois viennent des statistiques importées depuis Meta Business Suite (bouton « Importer les statistiques » plus bas) ou saisies dans chaque publication.</p></div>`}
document.addEventListener('change',async e=>{const t=e.target;
  if(t.dataset&&t.dataset.rsdtodo){RSD.todo=t.checked;render();return}
  if(!t.dataset||!t.dataset.rsd)return;const[bid,r]=t.dataset.rsd.split('|');const b=byId('biens',bid);if(!b)return;
  if(t.checked){const ty=b.statut==='Sous offre'?'Autre':['Compromis signé','Acte authentique prévu'].includes(b.statut)?'Sous compromis':'Nouveau bien';
    try{await put('posts','coche-'+bid+'-'+r,{date:today(),reseau:r,type:ty,bienId:bid,agent:b.agent||defAgent(),coche:true},{id:'coche-'+bid+'-'+r,log:false});toast(r+' : publication notée')}catch(_){t.checked=false}}
  else{const Q=S.posts.filter(p=>p.bienId===bid&&p.reseau===r);const auto=Q.filter(p=>p.coche&&!n(p.vues)&&!n(p.likes)&&!n(p.commentaires)&&!n(p.partages));
    if(auto.length<Q.length){t.checked=true;toast('Ce bien a des publications avec statistiques : modifiez-les dans le journal');return}
    for(const p of auto)await removeRec('posts',p.id);toast(r+' : coche retirée')}});
function rsJournal(){const P=S.posts.filter(mine);const tot=k=>P.reduce((s,p)=>s+n(p[k]),0);
  const byType={};P.forEach(p=>{const t=p.type||'Autre';const o=byType[t]=byType[t]||{n:0,v:0,l:0,e:0};o.n++;o.v+=n(p.vues);o.l+=n(p.likes);o.e+=n(p.partages)});
  const bestT=Object.entries(byType).filter(x=>x[1].n).sort((a,b)=>(b[1].v+b[1].l*5)/b[1].n-(a[1].v+a[1].l*5)/a[1].n);
  const top=[...P].sort((a,b)=>(n(b.vues)+n(b.likes)*5+n(b.partages)*10)-(n(a.vues)+n(a.likes)*5+n(a.partages)*10)).slice(0,5);
  const byBien={};P.filter(p=>p.bienId).forEach(p=>{const o=byBien[p.bienId]=byBien[p.bienId]||{};o[p.reseau]=(o[p.reseau]||0)+1});
  const t=today(),lastP=id=>P.filter(p=>p.bienId===id).map(p=>p.date).sort().pop()||'';
  const enCom=S.biens.filter(mine).filter(b=>SUIVI_VENDEUR.includes(b.statut)||b.statut==='En commercialisation');
  const sansPost=enCom.filter(b=>b.statut==='En commercialisation'&&!P.some(p=>p.bienId===b.id)),vendSans=S.biens.filter(mine).filter(b=>b.statut==='Vendu'&&b.dateVente&&b.dateVente>=addTo(t,-180)&&!P.some(p=>p.bienId===b.id&&p.type==='Vendu')),vieux=enCom.filter(b=>{const l=lastP(b.id);return l&&l<addTo(t,-30)});
  const li=(b,extra)=>`<div class="it" data-open="biens" data-id="${esc(b.id)}"><span class="dot r"></span><div class="g"><span class="b">${bTag(b.id)}</span> <span class="sub">${extra||''}</span></div></div>`;
  return rsDiffusion()+`<h2 style="margin:30px 0 12px">Suivi des publications</h2>
  <div class="kpis"><div class="kpi"><b>${P.length}</b><span>Publications</span></div><div class="kpi"><b>${nf.format(tot('vues'))}</b><span>Vues</span></div><div class="kpi"><b>${nf.format(tot('likes'))}</b><span>J'aime</span></div><div class="kpi"><b>${nf.format(tot('commentaires'))}</b><span>Commentaires</span></div><div class="kpi"><b>${nf.format(tot('partages'))}</b><span>Partages / envois</span></div></div>
  <div class="grid g2" style="margin-bottom:18px"><div class="card"><h3>Reste à poster</h3>
    <div class="sub" style="font-weight:600;margin:4px 0">Biens en commercialisation sans publication (${sansPost.length})</div><div class="list">${sansPost.slice(0,8).map(b=>li(b,'aucune publication')).join('')||'<div class="sub">Tout est publié.</div>'}</div>
    <div class="sub" style="font-weight:600;margin:10px 0 4px">Biens vendus sans post « Vendu » (${vendSans.length})</div><div class="list">${vendSans.slice(0,6).map(b=>li(b,'vendu le '+dfr(b.dateVente))).join('')||'<div class="sub">Rien à signaler.</div>'}</div>
    <div class="sub" style="font-weight:600;margin:10px 0 4px">Dernier post il y a plus de 30 jours (${vieux.length})</div><div class="list">${vieux.slice(0,6).map(b=>li(b,'dernier post le '+dfr(lastP(b.id)))).join('')||'<div class="sub">Rien à signaler.</div>'}</div></div>
   <div class="card"><h3>Ce qui marche le mieux</h3>${bestT.length?`<div class="bars">${bestT.map(([k,o])=>`<div class="r"><span>${esc(k)}</span><i style="width:${(o.v+o.l*5)/o.n/Math.max(1,(bestT[0][1].v+bestT[0][1].l*5)/bestT[0][1].n)*100}%"></i><span class="num">${nf.format(Math.round(o.v/o.n))} vues · ${nf.format(Math.round(o.l/o.n))} j'aime / post</span></div>`).join('')}</div>`:'<div class="sub">Ajoutez des publications et leurs statistiques pour voir quel type de contenu fonctionne le mieux.</div>'}
    <div class="sub" style="font-weight:600;margin:12px 0 4px">Top publications</div><div class="list">${top.map(p=>`<div class="it" data-open="posts" data-id="${esc(p.id)}"><span class="dot n"></span><div class="g"><span class="b">${esc(p.reseau||'')} · ${esc(p.type||'')}</span> <span class="sub">${dfr(p.date)}${p.bienId?' · '+bTag(p.bienId):''}</span><div class="sub">${nf.format(n(p.vues))} vues · ${nf.format(n(p.likes))} j'aime · ${nf.format(n(p.commentaires))} comm. · ${nf.format(n(p.partages))} partages</div></div></div>`).join('')||'<div class="sub">—</div>'}</div>
    <div class="sub" style="font-weight:600;margin:12px 0 4px">Publié par bien et par réseau</div><div class="scroll"><table><thead><tr><th>Bien</th>${RESEAUX.map(r=>`<th class="num">${r}</th>`).join('')}</tr></thead><tbody>${Object.entries(byBien).slice(0,12).map(([id,o])=>`<tr data-open="biens" data-id="${esc(id)}"><td>${bTag(id)}</td>${RESEAUX.map(r=>`<td class="num">${o[r]||''}</td>`).join('')}</tr>`).join('')||`<tr><td colspan="5" class="sub">—</td></tr>`}</tbody></table></div></div></div>
  <div class="filters"><span class="g" style="font-weight:700;color:var(--acc)">Journal des publications</span><span style="flex:1"></span>${canWrite?`<button class="ghost sm" data-postimp="1">${ico('up')} Importer les statistiques (CSV Meta)</button>`:''}${addBtn('posts','Ajouter une publication')}</div>${listBlock('posts')}
  <p class="sub" style="margin-top:8px">Les statistiques ne peuvent pas être lues directement sur Facebook, Instagram, TikTok ou LinkedIn depuis le CRM : exportez le CSV depuis Meta Business Suite (Statistiques → Contenu → Exporter) puis importez-le, ou saisissez les chiffres à la main.</p>`}
async function importPostsCSV(){const f=(await pickFiles('.csv,text/csv',false))[0];if(!f)return;const R=csvParse(await f.text());if(R.length<2)return toast('Fichier vide');
  const H=R[0].map(h=>norm(h));const ix=(...re)=>H.findIndex(h=>re.some(r=>r.test(h)));
  const I={date:ix(/date de publication|publish time|heure de publication|^date/),lien:ix(/permalien|permalink|lien/),type:ix(/type de publication|post type/),vues:ix(/^vues|^views|impressions|couverture|reach/),likes:ix(/j.aime|likes|reactions|réactions/),com:ix(/commentaires|comments/),part:ix(/partages|shares|envois/),desc:ix(/description|titre|message|legende|caption/),compte:ix(/nom du compte|account name|page/),reseau:ix(/plateforme|platform/)};
  if(I.date<0)return toast('Colonne date introuvable (export Meta Business Suite attendu)');const num=v=>parseInt(String(v||'').replace(/\D/g,''))||0;let k=0,u=0;
  for(const r of R.slice(1)){const raw=r[I.date]||'';const m=raw.match(/(\d{4})-(\d{2})-(\d{2})|(\d{2})\/(\d{2})\/(\d{4})/);if(!m)continue;const d=m[1]?`${m[1]}-${m[2]}-${m[3]}`:(+m[5]>12?`${m[6]}-${m[4]}-${m[5]}`:`${m[6]}-${m[5]}-${m[4]}`);
    const lien=I.lien>=0?r[I.lien]:'';const res=I.reseau>=0&&/insta/i.test(r[I.reseau])||/instagram/i.test(lien)?'Instagram':'Facebook';const ex=lien&&S.posts.find(p=>p.lien===lien);
    const data={date:d,reseau:res,lien,vues:num(r[I.vues]),likes:num(r[I.likes]),commentaires:num(r[I.com]),partages:num(r[I.part]),notes:I.desc>=0?String(r[I.desc]).slice(0,300):''};
    if(!ex){const desc=norm(data.notes);const b=S.biens.find(b=>(b.g3mandat&&desc.includes(String(b.g3mandat)))||(b.ville&&desc.includes(norm(b.ville))&&b.type&&desc.includes(norm(b.type))));if(b)data.bienId=b.id;data.type=/vendu/.test(desc)?'Vendu':/compromis/.test(desc)?'Sous compromis':b?'Nouveau bien':'';data.agent=defAgent()}
    if(ex){await put('posts',ex.id,{vues:data.vues,likes:data.likes,commentaires:data.commentaires,partages:data.partages},{log:false});u++}else{await put('posts',null,data,{log:false});k++}}
  toast(`${k} publication(s) ajoutée(s), ${u} mise(s) à jour`)}
document.addEventListener('click',e=>{if(e.target.closest('[data-postimp]'))importPostsCSV()});

/* =========================================================
   4. ARGUMENTAIRES (réponses aux objections téléphoniques)
   ========================================================= */
const ARG_DEF=[
 {id:'h1',g:'Honoraires',t:'« C\'est trop cher »',acc:'Je comprends tout à fait : c\'est une somme, et il est normal de vouloir savoir à quoi elle correspond.',args:['Mes honoraires ne sont dus qu\'à la signature chez le notaire : si le bien ne se vend pas, vous ne payez rien.','Ils couvrent tout le travail : estimation appuyée sur les ventes réelles du secteur, photos et annonce soignées, diffusion, tri des acquéreurs, visites, négociation, suivi du dossier jusqu\'à l\'acte.','Un bien bien présenté et bien négocié se vend souvent au bon prix : l\'écart obtenu en négociation compte souvent davantage que les honoraires eux-mêmes.','Vous avez un seul interlocuteur, disponible, qui vous rend compte régulièrement de chaque visite et de chaque retour.'],q:'Qu\'est-ce qui compte le plus pour vous dans cette vente : le prix net, le délai ou la tranquillité ?',c:'Je vous propose que l\'on regarde ensemble, chiffres à l\'appui, ce que vous toucherez net vendeur. Vous décidez ensuite en toute connaissance de cause.'},
 {id:'h2',g:'Honoraires',t:'« Une autre agence prend moins »',acc:'Merci de me le dire, c\'est une information utile et je préfère qu\'on en parle franchement.',args:['La vraie question est ce qui vous restera net vendeur : un prix bien défendu en négociation compte souvent plus que quelques points d\'honoraires.','Comparons ce qui est inclus : estimation argumentée, qualité de l\'annonce et des photos, diffusion, sélection des acquéreurs et vérification de leur financement, suivi jusqu\'à l\'acte.','Je travaille en binôme, au sein du réseau 3G Immo : votre bien bénéficie de deux agents et de la force d\'un réseau.','Je m\'engage sur un suivi régulier : un compte rendu après chaque visite et un point tous les quinze jours.'],q:'Si les deux propositions vous paraissaient équivalentes sur le prix net, qu\'est-ce qui ferait la différence pour vous ?',c:'Je vous propose de comparer les deux offres poste par poste ; je suis confiante sur ce que je peux vous apporter.'},
 {id:'h3',g:'Honoraires',t:'« Je vends seul »',acc:'C\'est tout à fait possible, et je respecte ce choix. Beaucoup de vendeurs commencent ainsi.',args:['Vendre seul demande beaucoup de temps : répondre aux appels, filtrer les curieux, organiser les visites, sécuriser le financement des acquéreurs.','Je vérifie la solidité de chaque acquéreur avant la visite, ce qui évite les compromis qui n\'aboutissent pas.','La négociation est plus sereine avec un intermédiaire : vous n\'êtes pas seul face à l\'acquéreur.','Je prépare le dossier pour le notaire (diagnostics, documents de copropriété, titre de propriété) pour éviter les retards.'],q:'Si dans quelques semaines vous n\'avez pas eu de proposition sérieuse, seriez-vous d\'accord pour que l\'on en reparle ?',c:'Je reste à votre disposition ; je vous propose déjà une estimation gratuite, pour que vous ayez un repère fiable, quel que soit votre choix.'},
 {id:'p1',g:'Baisse de prix',t:'Le vendeur refuse de baisser',acc:'Je comprends : c\'est votre bien, vous y êtes attaché, et il a de la valeur.',args:['Les retours des visiteurs sont réguliers sur un point : le prix par rapport aux biens comparables. Je vous les ai rapportés fidèlement.','Les ventes réelles du secteur (données publiques DVF) situent le marché à un niveau que je peux vous montrer, bien par bien.','Un bien qui reste longtemps en ligne perd en attractivité : les acquéreurs se demandent pourquoi il ne se vend pas, et négocient davantage.','Un ajustement maintenant, bien calibré, permet souvent de vendre plus vite et dans de meilleures conditions qu\'une baisse plus forte plus tard.'],q:'À quel prix seriez-vous serein de vendre, en sachant ce que montrent les ventes du secteur ?',c:'Je vous propose d\'ajuster le prix à [montant], pour une période de [x] semaines, et de faire le point ensemble à l\'issue.'},
 {id:'p2',g:'Baisse de prix',t:'L\'acquéreur veut négocier',acc:'C\'est bien normal de vouloir acheter au juste prix, et je vais transmettre votre proposition au vendeur.',args:['Le prix a été fixé à partir des ventes réelles du secteur : je peux vous montrer les références.','Le bien a des atouts concrets : [atouts : extérieur, vue, état, emplacement, DPE…].','Une offre réaliste a beaucoup plus de chances d\'être acceptée rapidement, avant qu\'un autre acquéreur ne se positionne.','Un financement solide (accord de principe, apport) renforce votre offre autant que le prix.'],q:'Quel montant vous permettrait de faire une offre écrite dès aujourd\'hui ?',c:'Je vous propose de formaliser votre offre par écrit ; je la présente au vendeur et je vous rappelle très vite.'},
 {id:'e1',g:'Exclusivité',t:'« Je préfère un mandat simple »',acc:'Je comprends : on a l\'impression qu\'avec plusieurs intermédiaires, on multiplie les chances.',args:['En exclusivité, je m\'engage davantage : plus de diffusion, plus de suivi, plus de temps consacré à votre bien.','Un seul interlocuteur, une seule annonce au bon prix : pas d\'annonces différentes à des prix différents, qui inquiètent les acquéreurs.','Je peux défendre votre prix en négociation, sans concurrence entre intermédiaires qui pousse à la baisse.','L\'exclusivité est limitée dans le temps et vous gardez la maîtrise : nous faisons le point régulièrement.'],q:'Qu\'est-ce qui vous rassurerait pour me confier l\'exclusivité pendant [durée] ?',c:'Je vous propose une exclusivité de [durée], avec un compte rendu après chaque visite et un point tous les quinze jours.'},
 {id:'e2',g:'Exclusivité',t:'« Je veux plusieurs agences »',acc:'C\'est une question légitime, et je préfère vous expliquer ma façon de travailler.',args:['Avec le réseau 3G Immo, votre bien est visible largement, sans multiplier les annonces ni les interlocuteurs.','Quand un même bien apparaît plusieurs fois à des prix différents, les acquéreurs attendent et négocient plus fort.','En exclusivité, je peux investir davantage : photos soignées, mise en avant, relances ciblées des acquéreurs de mon fichier.','Vous gagnez en tranquillité : un seul planning de visites, un seul suivi, un seul dossier pour le notaire.'],q:'Si je vous montre concrètement le plan de commercialisation, seriez-vous prêt à essayer pendant [durée] ?',c:'Je vous propose de démarrer en exclusivité pour [durée] ; si vous n\'êtes pas satisfait, nous en reparlons librement.'}];
const ARGS=()=>{const o=(CFG.argumentaires&&CFG.argumentaires.list)||[];return ARG_DEF.map(d=>Object.assign({},d,o.find(x=>x.id===d.id)||{}))};
function vArgumentaires(){const L=ARGS(),cur=L.find(x=>x.id===ui.argId)||L[0],ed=ui.argEdit&&canWrite;const groups=[...new Set(L.map(x=>x.g))];
  const nav=groups.map(g=>`<div class="sub" style="font-weight:700;margin:10px 0 4px;letter-spacing:.08em;text-transform:uppercase">${esc(g)}</div>${L.filter(x=>x.g===g).map(x=>`<button class="${x.id===cur.id?'pri':'ghost'} sm" style="display:block;width:100%;text-align:left;margin:3px 0" data-arg="${x.id}">${esc(x.t)}</button>`).join('')}`).join('');
  const body=ed?`<div class="form"><label class="w">Phrase d'accueil<textarea data-arge="acc">${esc(cur.acc)}</textarea></label>${cur.args.map((a,i)=>`<label class="w">Argument ${i+1}<textarea data-arge="a${i}">${esc(a)}</textarea></label>`).join('')}<label class="w">Argument ${cur.args.length+1} (facultatif)<textarea data-arge="a${cur.args.length}"></textarea></label><label class="w">Question de relance<textarea data-arge="q">${esc(cur.q)}</textarea></label><label class="w">Conclusion<textarea data-arge="c">${esc(cur.c)}</textarea></label></div><div class="acts" style="gap:8px;margin-top:10px"><button class="pri" data-argsave="1">Enregistrer</button><button class="ghost" data-argreset="1">Revenir au modèle d'origine</button><button class="ghost" data-argedit="0">Annuler</button></div>`
   :`<div style="font-size:18px;line-height:1.6"><div class="sub" style="font-weight:700;letter-spacing:.1em">ACCUEIL</div><p style="margin:4px 0 18px;font-size:20px;color:var(--acc)">${esc(cur.acc)}</p>
    <div class="sub" style="font-weight:700;letter-spacing:.1em">ARGUMENTS</div><ol style="margin:6px 0 18px;padding-left:22px">${cur.args.map(a=>`<li style="margin:8px 0">${esc(a)}</li>`).join('')}</ol>
    <div class="sub" style="font-weight:700;letter-spacing:.1em">QUESTION POUR RELANCER</div><p style="margin:4px 0 18px;padding:10px 14px;border-left:4px solid var(--sky);background:var(--skySoft);border-radius:6px">${esc(cur.q)}</p>
    <div class="sub" style="font-weight:700;letter-spacing:.1em">CONCLUSION</div><p style="margin:4px 0">${esc(cur.c)}</p></div>${canWrite?'<button class="ghost sm" style="margin-top:14px" data-argedit="1">Modifier ce modèle</button>':''}`;
  return pageHead('Argumentaires','Réponses aux objections, à lire pendant l\'appel : honoraires, baisse de prix, exclusivité.')+`<div class="argg"><div class="card">${nav}</div><div class="card"><h3 style="font-size:20px">${esc(cur.t)} <span class="sub" style="font:500 13px Montserrat">${esc(cur.g)}</span></h3>${body}</div></div>`}
document.addEventListener('click',async e=>{const t=e.target.closest('[data-arg],[data-argedit],[data-argsave],[data-argreset]');if(!t)return;const ds=t.dataset;
  if(ds.arg){ui.argId=ds.arg;ui.argEdit=false;render();return}if(ds.argedit!=null){ui.argEdit=ds.argedit==='1';render();return}
  const L=(CFG.argumentaires&&CFG.argumentaires.list)||[];const id=ui.argId||ARG_DEF[0].id;let nl=L.filter(x=>x.id!==id);
  if(ds.argsave){const v={};document.querySelectorAll('[data-arge]').forEach(x=>v[x.dataset.arge]=x.value.trim());const args=Object.keys(v).filter(k=>/^a\d+$/.test(k)).sort((a,b)=>+a.slice(1)-+b.slice(1)).map(k=>v[k]).filter(Boolean);nl.push({id,acc:v.acc,args,q:v.q,c:v.c})}
  CFG.argumentaires={list:nl};try{await db.doc('config/argumentaires').set(CFG.argumentaires);toast(ds.argsave?'Modèle enregistré':'Modèle d\'origine rétabli')}catch(_){toast('Enregistrement impossible')}ui.argEdit=false;render()});

/* ---------- export complet (données + fichiers) pour la web app ---------- */
async function exportZipWeb(){try{await loadLib('https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js')}catch(_){return toast('Module ZIP indisponible')}
  const z=new JSZip(),data={version:1,exporte:new Date().toISOString(),config:JSON.parse(JSON.stringify(CFG))};COLS.forEach(c=>data[c]=S[c]);
  const ids=new Set();S.biens.forEach(b=>(b.photos||[]).forEach(p=>/^[A-Za-z0-9_-]{8,64}$/.test(p)&&ids.add(p)));S.documents.forEach(d=>d.assetId&&ids.add(d.assetId));
  z.file('donnees.json',JSON.stringify(data));let k=0,ko=0;const L=[...ids];
  for(const id of L){try{const r=await fetch('/_blob/'+id);if(!r.ok)throw 0;z.file('fichiers/'+id,await r.blob());k++}catch(_){ko++}if((k+ko)%10===0)toast(`Préparation : ${k+ko}/${L.length} fichiers`)}
  const blob=await z.generateAsync({type:'blob'});await saveFile(`la-cabane-crm-export-${today()}.zip`,blob);toast(`Export prêt : ${COLS.reduce((s,c)=>s+S[c].length,0)} éléments, ${k} fichiers${ko?` (${ko} illisibles)`:''}`)}
document.addEventListener('click',e=>{if(e.target.closest('[data-zipexp]'))exportZipWeb()});

/* ---------- synchronisation 3G IMMO ---------- */
const G3_URL='https://lvvgbfyhtoatcflsskhg.supabase.co/functions/v1/annonces',G3_KEY='sb_publishable_nh-Z5zfOdY3gNT1sUf58dQ_3XikyHPd';
const G3_TYPE={1:'Maison',2:'Appartement',5:'Terrain',9:'Immeuble',10:'Local commercial'},G3_SOUS={2:'Villa',71:'Longère'};
const G3_STATUT={32:'Compromis signé',33:'Sous offre'};
let g3Busy=false,g3Msg='';
const can3g=()=>!!window.__WEB;
async function g3Fetch(){
  const tmp=(await desk.os.tmpdir()).replace(/[\\\/]$/,'');const sep=tmp.includes('\\')?'\\':'/';const f=tmp+sep+'lacabane-3g.json';
  const r=await desk.childProcess.exec(`curl -s -m 40 -H "apikey: ${G3_KEY}" -o "${f}" "${G3_URL}"`,{timeout:60000});
  if(r.code!==0)throw new Error('curl '+r.code);
  const j=JSON.parse(await desk.fs.readFile(f,'utf8'));if(!j||!Array.isArray(j.annonces))throw new Error('format');return j.annonces}
async function g3Photo(url){
  if(!assets||!/^https:\/\//.test(url))return'';
  const tmp=(await desk.os.tmpdir()).replace(/[\\\/]$/,'');const sep=tmp.includes('\\')?'\\':'/';const f=tmp+sep+'lacabane-3g-photo';
  const r=await desk.childProcess.exec(`curl -s -L -m 40 -o "${f}" "${url.replace(/"/g,'')}"`,{timeout:60000});if(r.code!==0)return'';
  const bytes=await desk.fs.readFile(f);if(!bytes||bytes.length<500)return'';
  const isPng=bytes[0]===0x89&&bytes[1]===0x50;const type=isPng?'image/png':'image/jpeg';
  try{const up=await assets.upload(new Blob([bytes],{type}),{type});return up.id}catch(_){return''}}
function g3Map(a){
  const v=x=>{const f=parseFloat(String(x??'').replace(',','.'));return isFinite(f)&&f>0?f:''};
  const eq=[];if(n(a.nb_garages)||n(a.nb_parkings_interieur))eq.push('Garage');if(n(a.nb_parkings_exterieur))eq.push('Parking');if(n(a.nb_balcons))eq.push('Balcon');
  const desc=String(a.description_annonce||'');if(/piscine/i.test(desc))eq.push('Piscine');if(/jardin/i.test(desc))eq.push('Jardin');if(/terrasse/i.test(desc))eq.push('Terrasse');if(/vue mer/i.test(desc))eq.push('Vue mer');if(/plain[- ]pied/i.test(desc))eq.push('Plain-pied');
  const ag=/nathalie/i.test(a.agent||'')?'Nathalie':/manon/i.test(a.agent||'')?'Manon':'';
  return{ref:'3G-'+(a.num_mandat||a.i),type:G3_SOUS[a.sous_type]||G3_TYPE[a.type]||'Autre',agent:ag,prix:v(a.prix),surface:v(a.surface_bien),terrain:v(a.surface_terrain),pieces:v(a.nb_pieces),chambres:v(a.nb_chambres),
    sdb:(n(a.nb_salle_bain)+n(a.nb_salle_eau))||'',annee:v(a.annee_construction),dpe:LETTRES.includes(a.dpe_note_energie)?a.dpe_note_energie:'',ges:LETTRES.includes(a.dpe_note_co2||a.dpe_note_co)?(a.dpe_note_co2||a.dpe_note_co):'',
    taxeFonciere:v(a.taxe_fonciere),charges:v(a.montant_charges),coutEnergieMin:v(a.cout_min),coutEnergieMax:v(a.cout_max),copro:String(a.soumis_statut_copro)==='1'?true:String(a.soumis_statut_copro)==='0'?false:'',cp:String(a.adresse_bien_cp||a.code_postal||''),ville:String(a.adresse_bien_ville||a.ville_diffusion||''),description:desc,equipements:[...new Set(eq)],
    expo:{1:'Nord',2:'Sud',3:'Ouest',4:'Est',13:'Nord-Ouest',14:'Nord-Est',23:'Sud-Ouest',24:'Sud-Est'}[a.exposition]||'',chauffage:{2:'Bois',3:'Électrique',4:'Fioul',5:'Gaz',6:'Granulés',7:'Climatisation réversible',8:'Pompe à chaleur',9:'Solaire',10:'Collectif',11:'Chauffage au sol',12:'Géothermie'}[a.type_chauffage_principal]||'',huisseries:{1:'Bois',2:'PVC',3:'Alu',4:'Alu et bois',5:'Alu et PVC',6:'Bois et PVC',7:'Alu, bois et PVC'}[a.huisseries]||'',terrainPlat:String(a.inclinaison_terrain)==='1'?'Plat':String(a.inclinaison_terrain)==='2'?'En pente':'',nbSdb:v(a.nb_salle_bain),nbSde:v(a.nb_salle_eau),nbWc:v(a.nb_wc),nbWcSep:v(a.nb_wc_separe),niveaux:v(a.nb_niveaux),balcons:v(a.nb_balcons),garages:v(a.nb_garages),parkingsInt:v(a.nb_parkings_interieur),parkingsExt:v(a.nb_parkings_exterieur),lotsCopro:v(a.total_lots_copropriete),dpeDate:String(a.date_realisation_dpe||''),dpeConso:v(a.consommation_energetique),dpeGes:v(a.emission_gaz),video:String(a.valeur_lien_1||''),dateEnLigne:String(a.created_at||'').slice(0,10),g3id:String(a.i),g3mandat:String(a.num_mandat||''),g3accroche:String(a.accroche||''),g3photo:String(a.photo1||a.photo||''),en3g:true}}

/* adresse exacte des biens 3G retrouvée dans la base publique des DPE (ADEME) : même code postal, même date de DPE, même consommation, même GES, surface proche */
const sansRue=b=>{const z=x=>String(x||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'');return!b.adresse||z(b.adresse)===z(b.ville)||!/\d|rue|avenue|bd|boulevard|chemin|route|allee|place|impasse|quai|square|cours|lieu/i.test(String(b.adresse).normalize('NFD').replace(/[̀-ͯ]/g,''))};
async function adressesDPE(force){let ok=0;
  for(const b of S.biens.filter(b=>b.g3id&&b.en3g!==false&&sansRue(b)&&b.dpeDate&&n(b.dpeConso)&&b.cp)){
    const key=[b.cp,b.dpeDate,b.dpeConso,b.dpeGes,b.surface].join('|');if(!force&&b.adrDpeEssai===key)continue;
    let res=[];for(const ds of['dpe03existant','dpe02neuf']){try{const qs=`code_postal_ban:"${b.cp}" AND date_etablissement_dpe:"${b.dpeDate}"`;const r=await fetch(`https://data.ademe.fr/data-fair/api/v1/datasets/${ds}/lines?size=100&select=adresse_ban,complement_adresse_logement,etiquette_dpe,conso_5_usages_par_m2_ep,emission_ges_5_usages_par_m2,surface_habitable_logement,nom_commune_ban,code_postal_ban&qs=`+encodeURIComponent(qs)).then(r=>r.ok?r.json():null);if(r&&r.results)res=res.concat(r.results)}catch(_){}}
    const M=res.filter(x=>Math.abs(n(x.conso_5_usages_par_m2_ep)-n(b.dpeConso))<=1&&(!n(b.dpeGes)||x.emission_ges_5_usages_par_m2==null||Math.abs(n(x.emission_ges_5_usages_par_m2)-n(b.dpeGes))<=1)&&(!n(b.surface)||!n(x.surface_habitable_logement)||Math.abs(n(x.surface_habitable_logement)-n(b.surface))/n(b.surface)<=0.15));
    const adrs=[...new Set(M.map(x=>x.adresse_ban).filter(Boolean))];const upd={adrDpeEssai:key};
    if(adrs.length===1){const x=M.find(m=>m.adresse_ban===adrs[0]);const rue=adrs[0].replace(/\s*\d{5}\s.*$/,'').trim();
      if(rue){Object.assign(upd,{adresse:rue,adresseSource:'DPE ADEME du '+dfr(b.dpeDate),adresseComplement:x&&x.complement_adresse_logement||''});ok++}}
    await put('biens',b.id,upd,{log:false})}
  return ok}
function auto3g(){const at=CFG.sync3g&&CFG.sync3g.at?Date.parse(CFG.sync3g.at):0;if(Date.now()-at>15*60e3)sync3g(false)}
async function sync3g(manual,fromFile){
  if(!db||!canWrite||g3Busy)return;if(!fromFile&&!can3g())return;
  if(!manual&&!fromFile&&!window.__WEB){try{if((await desk.permissions.state('full-access'))!=='granted')return}catch(_){return}}
  g3Busy=true;const set=t=>{g3Msg=t;const e=$('#g3Status');if(e)e.textContent=t};set('mise à jour en cours…');
  try{
    const list=(fromFile||await g3Fetch()).filter(a=>a&&/^\d+$/.test(String(a.i))&&String(a.transaction||'1')==='1');
    let nw=0,up=0,ph=0;const seen=new Set();
    for(const a of list){const id='3g-'+a.i;seen.add(id);const d=g3Map(a);const old=byId('biens',id);
      if(!old){d.statut=G3_STATUT[d.g3accroche]||'En commercialisation';d.adresse=d.ville;}
      else{if(d.g3accroche!==(old.g3accroche||'')&&G3_STATUT[d.g3accroche])d.statut=G3_STATUT[d.g3accroche];if(!d.agent)delete d.agent;d.equipements=[...new Set([...(old.equipements||[]),...d.equipements])]}
      if(can3g()&&d.g3photo&&(!old||old.g3photo!==d.g3photo||!(old.photos||[]).length)){const pid=await g3Photo(d.g3photo);if(pid){d.photos=[pid,...((old&&old.photos)||[]).filter(x=>x!==(old&&old.g3cover))];d.g3cover=pid;ph++}}
      const changed=!old||Object.keys(d).some(k=>JSON.stringify(d[k])!==JSON.stringify(old[k]));
      if(changed){await put('biens',id,d,{id,log:false});old?up++:nw++;await new Promise(r=>setTimeout(r,60))}
      if(d.g3mandat&&!S.mandats.some(m=>m.bienId===id)){await put('mandats',null,{numero:d.g3mandat,bienId:id,type:String(a.type_mandat)==='3'?'Exclusif':'Simple',etat:'Signé',agent:d.agent||defAgent(),dateDebut:d.dateEnLigne,dateSignature:d.dateEnLigne,prix:d.prix,notes:'Importé depuis 3G IMMO'},{log:false})}}
    try{await adressesDPE()}catch(_){}
    let gone=0;for(const b of S.biens.filter(b=>b.g3id&&b.en3g&&!seen.has(b.id))){await put('biens',b.id,{en3g:false},{log:false});gone++}
    await db.doc('config/sync3g').set({at:new Date().toISOString(),count:list.length,par:meAgent()||''});
    if(nw||up||gone)logAct('a synchronisé 3G IMMO','biens','',`${nw} nouveau(x), ${up} mis à jour`);
    set(`${list.length} annonces · ${nw} nouvelle${nw>1?'s':''}, ${up} mise${up>1?'s':''} à jour${gone?', '+gone+' retirée'+(gone>1?'s':'')+' de 3G':''} · ${new Date().toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'})}`);
    if(manual||fromFile||nw)toast(`3G IMMO : ${nw} nouveau${nw>1?'x':''} bien${nw>1?'s':''}, ${up} mis à jour`)}
  catch(e){set(fromFile?'fichier 3G illisible':(/EPERM/.test(String(e&&e.message))?'autorisation refusée':'3G IMMO injoignable pour le moment'));if(manual||fromFile)toast('Mise à jour 3G impossible : '+g3Msg)}
  g3Busy=false}
const G3_LINK=G3_URL+'?apikey='+G3_KEY,G3_FICHES='https://lvvgbfyhtoatcflsskhg.supabase.co/rest/v1/fiches_public?select=bien,donnees&apikey='+G3_KEY,G3_VENTES='https://lvvgbfyhtoatcflsskhg.supabase.co/rest/v1/ventes?select=bien,donnees,vendu_le&order=vendu_le.desc&apikey='+G3_KEY;
async function import3gFile(){
  const f=(await pickFiles('.json,application/json,text/plain,.txt,.html,.htm',false))[0];if(!f)return;
  let txt=await f.text(),j=null;
  try{j=JSON.parse(txt)}catch(_){const d=document.createElement('div');d.innerHTML=txt.replace(/<script[\s\S]*?<\/script>/gi,'');const t=(d.textContent||'').trim();const i=t.indexOf('{');try{j=JSON.parse(t.slice(i))}catch(_){}}
  if(Array.isArray(j)&&j.length&&j[0]&&'vendu_le' in j[0])return importVentes(j);
  if(Array.isArray(j)&&j.length&&j[0]&&'donnees' in j[0])return importFiches(j);
  const list=j&&(Array.isArray(j)?j:j.annonces);
  if(!Array.isArray(list)||!list.length)return ask('<h2>Fichier non reconnu</h2><p>Ouvrez le flux 3G avec le bouton « 1. Ouvrir le flux 3G », enregistrez la page (Cmd + S), puis importez ce fichier.</p>','OK',false,'');
  await sync3g(false,list);if(j&&Array.isArray(j.vendus))await import3gVendus(j.vendus)}
async function import3gVendus(V){let k=0;const lim=String(+today().slice(0,4)-1)+'-01-01';
  for(const v of V){const id='3g-'+v.i,b=byId('biens',id);
    if(b){if(b.statut!=='Vendu'){try{await put('biens',id,{statut:'Vendu',dateVente:b.dateVente||today(),en3g:false},{log:false});k++}catch(_){}}continue}
    if(String(v.created_at||'')<lim||['1462415383','1462414949'].includes(String(v.i)))continue;
    const ag=/nathalie/i.test(v.agent||'')?'Nathalie':/manon/i.test(v.agent||'')?'Manon':defAgent();const ville=capW(String(v.adresse_bien_ville||v.ville_diffusion||'').trim());
    try{await put('biens',id,{ref:'3G-'+(v.num_mandat||v.i),type:G3_SOUS[v.sous_type]||G3_TYPE[v.type]||'Autre',adresse:ville||'Adresse à compléter',ville,cp:String(v.adresse_bien_cp||''),agent:ag,statut:'Vendu',dateVente:'',prix:n(v.prix)||'',honoPct:4,g3id:String(v.i),g3mandat:String(v.num_mandat||''),en3g:false,dateEnLigne:String(v.created_at||'').slice(0,10)},{id,log:false});k++}catch(_){}}
  if(k)toast(k+' bien(s) vendu(s) détecté(s) sur 3G : complétez prix et date de vente');}
async function importVentes(rows){let cre=0,maj=0;
  for(const r of rows){const d=r.donnees||{},gid=String(r.bien||d.i||'');const date=String(r.vendu_le||'').slice(0,10);
    const g=(x,...k)=>{for(const z of k)if(x[z]!=null&&x[z]!=='')return x[z];return''};
    const agTxt=String(g(d,'agent','agent_nom','negociateur')),ag=/nathalie/i.test(agTxt)?'Nathalie':/manon/i.test(agTxt)?'Manon':'';
    const prix=n(String(g(d,'prix','prix_vente','prix_fai')).replace(/\s/g,''))||'';
    const up={statut:'Vendu',dateVente:date};if(ag)up.agent=ag;if(prix)up.prix=prix;
    const pc=n(g(d,'hono_pct')),net=n(g(d,'prix_net'));if(pc)up.honoPct=pc;if(net)up.prixNet=net;
    let b=S.biens.find(x=>gid&&(String(x.g3id||'')===gid||x.id==='vente-'+gid));
    if(!b&&d.num_mandat)b=S.biens.find(x=>String(x.g3mandat||'')===String(d.num_mandat));
    if(b){if(b.statut!=='Vendu'||b.dateVente!==date){if(!n(b.honoraires)||b.honoAuto){const nb=Object.assign({},b,up);up.honoraires=honoCalc(nb.prix,nb.honoPct,nb.prixNet);up.honoAuto=true}await put('biens',b.id,up,{log:false});maj++}continue}
    const tc=g(d,'type'),type=isNaN(+tc)?(String(tc)||'Autre'):(G3_SOUS[d.sous_type]||G3_TYPE[tc]||'Autre');
    const ville=String(g(d,'ville','ville_diffusion','adresse_bien_ville')),cp=String(g(d,'cp','code_postal','adresse_bien_cp'));
    const nb=Object.assign({ref:d.num_mandat?'3G-'+d.num_mandat:'Vente '+(gid||''),type,adresse:String(g(d,'adresse'))||ville||'Adresse à compléter',ville,cp,agent:ag||defAgent(),
      surface:n(g(d,'surf_hab','surface_bien'))||'',pieces:n(g(d,'pieces','nb_pieces'))||'',g3id:gid||'',en3g:false,creeLe:today()},up);
    if(n(nb.prix)){nb.honoraires=honoCalc(nb.prix,nb.honoPct,nb.prixNet);nb.honoAuto=true}
    try{await put('biens',gid?'vente-'+gid:null,nb,{id:gid?'vente-'+gid:undefined,log:false});cre++}catch(_){}}
  ask(`<h2>Ventes importées</h2><p>${cre} vente(s) ajoutée(s), ${maj} bien(s) passé(s) en « Vendu ».</p><p class="sub">Elles comptent dans les Finances au mois de leur date de vente. Vérifiez les honoraires et l'agent sur chaque fiche si besoin.</p>`,'OK',false,'')}
async function importFiches(rows){let k=0,miss=0;
  for(const r of rows){const d=r.donnees||{};const b=S.biens.find(x=>String(x.g3id||'')===String(r.bien)||String(x.ref||'')==='3G-'+String(r.bien));if(!b){miss++;continue}
    const up={},pct=n(d.hono_pct),net=n(d.prix_net);if(pct&&pct!==n(b.honoPct))up.honoPct=pct;if(net&&net!==n(b.prixNet))up.prixNet=net;
    if(d.adresse&&(!b.adresse||/^\d{5}\b|^[^\d]*$/.test(b.adresse)))up.adresse=String(d.adresse);
    const nb=Object.assign({},b,up);if(n(nb.prix)&&(!n(b.honoraires)||b.honoAuto)){const h=honoCalc(nb.prix,nb.honoPct,nb.prixNet);if(h!==n(b.honoraires)){up.honoraires=h;up.honoAuto=true}}
    if(Object.keys(up).length){try{await put('biens',b.id,up,{log:false});k++}catch(_){}}}
  ask(`<h2>Fiches du site importées</h2><p>${k} bien(s) mis à jour (pourcentage d'honoraires, prix net vendeur, adresse).${miss?` ${miss} fiche(s) sans bien correspondant : importez d'abord le flux 3G.`:''}</p><p class="sub">Les honoraires sont calculés à partir du prix et du pourcentage indiqué sur le site (4 % par défaut).</p>`,'OK',false,'')}
function g3Banner(){
  const last=CFG.sync3g&&CFG.sync3g.at?new Date(CFG.sync3g.at):null;
  const when=last?last.toLocaleDateString('fr-FR',{day:'2-digit',month:'2-digit'})+' à '+last.toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'})+(CFG.sync3g.par?' par '+esc(CFG.sync3g.par):''):'jamais';
  if(window.__WEB)return`<div class="banner i"><span class="g"><b>Annonces 3G</b> : mises à jour automatiquement (dernière fois le ${when}). <span id="g3Status">${esc(g3Msg)}</span></span>${canWrite?`<button class="sm" data-sync3g="1">Mettre à jour</button>`:''}</div>`;
  return`<div class="banner i"><span class="g"><b>Annonces 3G IMMO</b> : dernière synchronisation ${when}. <span id="g3Status">${esc(g3Msg)}</span><br><span class="sub">Pour mettre à jour : 1. ouvrez le flux 3G (et 1 bis. les fiches du site pour les % d'honoraires), 2. enregistrez chaque page qui s'affiche (Cmd + S), 3. importez le ou les fichiers ici. Vos ajouts dans le CRM sont conservés.</span></span>${canWrite?`<a class="btn" href="${esc(G3_LINK)}" target="_blank" rel="noopener" data-stop="1">1. Ouvrir le flux 3G</a><a class="btn" href="${esc(G3_VENTES)}" target="_blank" rel="noopener" data-stop="1" title="Biens vendus enregistrés sur le site">1 ter. Ouvrir les ventes du site</a><a class="btn" href="${esc(G3_FICHES)}" target="_blank" rel="noopener" data-stop="1" title="Pourcentage d'honoraires et adresse saisis sur le site">1 bis. Ouvrir les fiches du site</a><button class="pri sm" data-imp3g="1">${ico('up')} 3. Importer le fichier 3G</button>`:''}</div>`}

/* ---------- Gmail : demandes du site ---------- */
let webBusy=false;
function parseWeb(m){
  const body=String(m.plaintextBody||m.snippet||''),subj=String(m.subject||'');
  const grab=k=>{const x=body.match(new RegExp('^\\s*'+k+'\\s*:\\s*(.+)$','mi'));const v=x?x[1].trim():'';return/^-( m²)?$/.test(v)?'':v};
  const nm=(body.match(/\bname\s*\n+\s*(.+)/i)||[])[1]||grab('Contact')||subj.split(/\s+[-—]\s+/).slice(1).join(' ');
  const msg=(body.match(/\bmessage\s*\n+([\s\S]*?)\n+\s*email\s*\n/i)||[])[1]||body;
  const mail=grab('Email')||((body.match(/\bemail\s*\n+\s*(\S+@\S+)/i)||[])[1]||'');
  let adresse=grab('Adresse'),ville=grab('Commune')||grab('Ville'),cp='';
  const am=adresse.match(/^(.*?),?\s*(\d{5})\s+(.+)$/);if(am){adresse=am[1].trim();cp=am[2];ville=ville||am[3].trim()}
  const parts=nm.trim().split(/\s+/);const prenom=parts.length>1?parts[0]:'';const nom=parts.length>1?parts.slice(1).join(' '):parts[0]||'';
  const kind=subj.split(/\s+[-—]\s+/)[0].trim();
  return{prenom:prenom.replace(/^./,x=>x.toUpperCase()),nom:nom.replace(/^./,x=>x.toUpperCase()),tel:grab('Téléphone')||grab('Telephone')||grab('Tél'),email:mail,adresse,cp,ville,kind,msg:msg.trim().slice(0,4000),projet:[kind,grab('Type de bien'),grab('Projet')].filter(Boolean).join(' · '),url:typeof m.viewUrl==='string'&&m.viewUrl.startsWith('https://mail.google.com/')?m.viewUrl:'',date:String(m.date||'').slice(0,10)||today()}}
async function webToCrm(tid,p){
  const isEst=/estimation|projet de vente/i.test(p.kind),isAcq=/informations|alerte/i.test(p.kind);
  let c=S.contacts.find(x=>(p.email&&norm(x.email)===norm(p.email))||(telN(p.tel).length>=9&&telN(x.tel)===telN(p.tel)));
  const h={d:p.date,type:'E-mail',txt:'Demande depuis le site : '+p.projet+(p.url?'\n'+p.url:''),par:'Site web'};
  let cid;
  if(c){cid=c.id;await put('contacts',cid,{historique:[...(c.historique||[]),h],relance:today()},{log:false})}
  else cid=await put('contacts',null,{prenom:p.prenom,nom:p.nom||'Demande site',tel:p.tel,email:p.email,adresse:p.adresse,cp:p.cp,ville:p.ville,categorie:isAcq?'Prospect acquéreur':isEst?'Estimation':'Prospect vendeur',origine:'Site web',agent:'Manon',relance:today(),historique:[h],notes:p.msg},{id:'web-'+tid,log:false});
  await put('actions',null,{date:p.date,type:isEst?'Demande d\'estimation':'Site web',contactId:cid,agent:'Manon',resultat:'À relancer',relance:today(),adresse:[p.adresse,p.ville].filter(Boolean).join(', '),notes:p.msg},{id:'web-'+tid,log:false});
  if(isEst)await put('estimations',null,{contactId:cid,adresse:p.adresse,ville:p.ville,statut:'Demande reçue',agent:'Manon',commentaires:p.msg},{id:'web-'+tid,log:false});
  logAct('a envoyé une demande','contacts',cid,(p.prenom+' '+p.nom).trim(),'Site web')}
async function importWeb(){
  if(!mcp||!db||!canWrite||webBusy||!loaded)return;webBusy=true;
  const set=t=>{webStatus=t;const e=$('#webStatus');if(e)e.textContent=t};set('vérification en cours…');
  try{const r=await mcp.callTool('Gmail','search_threads',{query:'from:submissions@formsubmit.co newer_than:120d',pageSize:30,view:'THREAD_VIEW_MINIMAL'},{cache:false});
    const th=(r.payload&&r.payload.threads)||[];const done=new Set(((CFG.webImport||{}).ids)||[]);
    const fresh=th.filter(x=>x&&x.id&&!done.has(x.id)&&!byId('contacts','web-'+x.id)&&!byId('actions','web-'+x.id));let k=0;
    for(const x of fresh){const g=await mcp.callTool('Gmail','get_thread',{threadId:x.id,messageFormat:'PLAIN_TEXT'},{cache:false});const m=((g.payload&&g.payload.messages)||[])[0];if(!m)continue;await webToCrm(x.id,parseWeb(m));done.add(x.id);k++}
    th.forEach(x=>x&&x.id&&done.add(x.id));if(fresh.length||!CFG.webImport)await db.doc('config/webImport').set({ids:[...done].slice(-400)});
    set((k?k+' nouvelle'+(k>1?'s':'')+' demande'+(k>1?'s':'')+' ajoutée'+(k>1?'s':''):'à jour')+' · vérifié à '+new Date().toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'}));
    if(k)toast(k+' demande'+(k>1?'s':'')+' du site ajoutée'+(k>1?'s':'')+' (Prospection)')}
  catch(e){const c=e&&e.code;set({needs_reauth:'reconnectez Gmail dans claude.ai (Paramètres → Connecteurs)',server_not_connected:'Gmail n\'est pas connecté pour ce compte',not_in_manifest:'accès Gmail non autorisé pour cette page',approval_required:'cliquez sur « Vérifier » pour autoriser Gmail'}[c]||'Gmail injoignable pour le moment')}
  webBusy=false;try{await importAvis()}catch(_){}}

/* ---------- reprise de l'ancienne version ---------- */
async function migrate(){
  if(!db||!canWrite||(CFG.meta&&CFG.meta.v>=2))return;
  try{const snap=await db.collection('prospects').get();
    for(const d of snap.docs){const o=d.data();if(byId('contacts',d.id))continue;const parts=String(o.nom||'').trim().split(/\s+/);
      const prenom=parts.length>1?parts[0].replace(/^./,x=>x.toUpperCase()):'',nom=(parts.length>1?parts.slice(1).join(' '):parts[0]||'Sans nom').replace(/^./,x=>x.toUpperCase());
      const isEst=/estimation/i.test(o.projet||'');
      await put('contacts',null,{prenom,nom,tel:o.tel||'',email:o.email||'',adresse:o.adresse||'',ville:o.ville||'',categorie:isEst?'Estimation':'Prospect vendeur',origine:o.source==='Site web'?'Site web':(ORIGINES.includes(o.source)?o.source:'Autre'),agent:o.agent||'Manon',relance:o.relance||'',notes:o.notes||'',historique:[{d:String(o.recuLe||o.maj||today()).slice(0,10),type:'E-mail',txt:'Demande reçue : '+(o.projet||''),par:o.source||''}],creeLe:String(o.recuLe||o.maj||today()).slice(0,10)},{id:d.id,log:false});
      await put('actions',null,{date:String(o.recuLe||today()).slice(0,10),type:isEst?'Demande d\'estimation':'Site web',contactId:d.id,agent:o.agent||'Manon',resultat:'À relancer',relance:o.relance||today(),adresse:[o.adresse,o.ville].filter(Boolean).join(', ')},{id:d.id,log:false});
      if(isEst)await put('estimations',null,{contactId:d.id,adresse:o.adresse||'',ville:o.ville||'',statut:'Demande reçue',agent:o.agent||'Manon',commentaires:o.notes||''},{id:d.id,log:false})}
    await db.doc('config/meta').set({v:2,migre:new Date().toISOString()})}catch(_){}}

/* ---------- identité ---------- */
function askIdentity(){
  if(window.__me&&meId&&db){const m=window.__me();if(m&&m.agent){if(CFG.users[meId]!==m.agent){CFG.users=Object.assign({},CFG.users,{[meId]:m.agent});db.doc('config/users').set(CFG.users).catch(()=>{})}return}}
  if(!meId||meAgent()||!db)return;
  $('#mbox').innerHTML=`<h2>Bienvenue dans le CRM</h2><p>Qui êtes-vous ? Vos actions seront signées à votre nom.</p><div class="acts" style="margin-top:14px">${AG.map(g=>`<button class="ghost" data-iam="${g}" style="flex-direction:column;padding:14px 22px">${av(g,'lg')}Je suis ${g}</button>`).join('')}</div>`;
  $('#modal').classList.add('on')}
async function setIdentity(g){CFG.users=Object.assign({},CFG.users,{[meId]:g});$('#modal').classList.remove('on');try{await db.doc('config/users').set(CFG.users)}catch(_){}toast('Bonjour '+g+' !');render()}

/* ---------- recherche globale ---------- */
function gsearch(q){
  const box=$('#gres');q=norm(q);if(q.length<2){box.classList.remove('on');return}
  const res=[];const add=(c,r,t,s)=>res.push({c,id:r.id,t,s});
  S.contacts.forEach(r=>{if(norm(cName(r)+' '+r.tel+' '+telN(r.tel)+' '+r.email+' '+r.ville).includes(q))add('contacts',r,cName(r),[r.categorie,r.tel].filter(Boolean).join(' · '))});
  S.biens.forEach(r=>{if(norm(r.ref+' '+r.adresse+' '+r.ville+' '+r.type).includes(q))add('biens',r,r.adresse||r.ref,[r.ref,r.ville,r.statut].filter(Boolean).join(' · '))});
  S.mandats.forEach(r=>{if(norm('mandat '+r.numero+' '+lbl('biens',r.bienId)).includes(q))add('mandats',r,'Mandat '+(r.numero||''),lbl('biens',r.bienId))});
  S.transactions.forEach(r=>{if(norm('vente offre '+lbl('biens',r.bienId)+' '+lbl('contacts',r.acquereurId)+' '+r.notaireVendeur+' '+r.notaireAcquereur).includes(q))add('transactions',r,LBL.transactions(r),r.etape)});
  (S.pige||[]).forEach(r=>{if(norm('annonce particulier '+(r.ville||'')+' '+(r.type||'')+' '+(r.adresse||'')+' '+(r.titre||'')).includes(q))add('pige',r,LBL.pige(r),(r.support||'')+(r.enLigne===false?' · retirée':''))});
  S.pvendeurs.forEach(r=>{if(norm('vendeur prospect '+lbl('contacts',r.contactId)+' '+(r.adresse||'')+' '+(r.ville||'')).includes(q))add('pvendeurs',r,'Prospect vendeur · '+lbl('contacts',r.contactId),[r.adresse,r.ville].filter(Boolean).join(', '))});
  S.recherches.forEach(r=>{if(norm('acquereur '+lbl('contacts',r.contactId)+' '+r.villes).includes(q))add('recherches',r,'Recherche · '+lbl('contacts',r.contactId),r.villes||'')});
  S.documents.forEach(r=>{if(norm('document '+r.nom+' '+r.categorie).includes(q))add('documents',r,r.nom,r.categorie)});
  box.innerHTML=res.length?res.slice(0,14).map(x=>`<button data-open="${x.c}" data-id="${esc(x.id)}" role="option">${ico(E[x.c].icon)}<span><span class="b">${esc(x.t)}</span><small>${esc(E[x.c].one)}${x.s?' · '+esc(x.s):''}</small></span></button>`).join(''):'<div class="empty" style="padding:16px">Aucun résultat</div>';
  box.classList.add('on')}

/* ---------- événements ---------- */
document.addEventListener('click',async e=>{
  const t=e.target;
  if(t.closest('[data-stop]'))return;
  if(!t.closest('.gsearch'))$('#gres').classList.remove('on');
  if($('#side').classList.contains('on')&&!t.closest('#side')&&!t.closest('#burger')&&!t.closest('#bnavPlus')){$('#side').classList.remove('on')}
  if(t.closest('#burger')||t.closest('#bnavPlus')){e.preventDefault&&e.preventDefault();$('#side').classList.toggle('on');return}
  if(t.closest('[data-fat]')){t.closest('.df').classList.toggle('fa-on');return}
  if(!t.closest('.df'))document.querySelectorAll('.df.fa-on').forEach(x=>x.classList.remove('fa-on'));else if(t.closest('.fa-l button,.fa-l a'))setTimeout(()=>{const d=document.querySelector('.df.fa-on');if(d)d.classList.remove('fa-on')},0);
  if(t.closest('#side a'))$('#side').classList.remove('on');
  const el=t.closest('button,[data-open],[data-go],[data-day],[data-href],[data-fset],[data-finper],input[type=checkbox]');if(!el)return;
  const ds=el.dataset;
  if(ds.href){window.open(ds.href,'_blank','noopener');return}
  if(ds.sel){const c=ds.c,set=ui.sel[c]||(ui.sel[c]=new Set());if(el.checked)set.add(ds.sel);else set.delete(ds.sel);const box=$('#t_'+c);if(box)box.innerHTML=tableHTML(c,rowsOf(c));return}
  if(ds.selall){const c=ds.selall,set=ui.sel[c]||(ui.sel[c]=new Set());const rows=rowsOf(c);if(el.checked)rows.forEach(r=>set.add(r.id));else rows.forEach(r=>set.delete(r.id));const box=$('#t_'+c);if(box)box.innerHTML=tableHTML(c,rows);return}
  if(ds.fclear){ui.f[ds.fclear]={};render();return}
  if(ds.selnone){ui.sel[ds.selnone]=new Set();const box=$('#t_'+ds.selnone);if(box)box.innerHTML=tableHTML(ds.selnone,rowsOf(ds.selnone));return}
  if(ds.bulkdel){const c=ds.bulkdel,ids=[...(ui.sel[c]||[])].filter(id=>byId(c,id));if(!ids.length)return;
    const names=ids.slice(0,6).map(id=>esc(LBL[c](byId(c,id)))).join('<br>');
    if(!(await ask(`<h2>Supprimer ${ids.length} élément${ids.length>1?'s':''} ?</h2><p>${names}${ids.length>6?'<br>… et '+(ids.length-6)+' autre'+(ids.length-6>1?'s':''):''}</p><p>Cette suppression est définitive.</p>`,'Supprimer',true)))return;
    let k=0;toast('Suppression en cours…');
    for(const id of ids){const r=byId(c,id);try{if(['rdv','visites','estimations'].includes(c)&&r&&r.gcalId)await gDelete(r);if(c==='documents'&&r&&r.assetId&&assets){try{await assets.delete(r.assetId)}catch(_){}}if(!db){S[c]=S[c].filter(x=>x.id!==id)}else await db.collection(c).doc(id).delete();if(c==='visites')for(const t of ['vprev-'+id,'vret-'+id,'vveil-'+id,'vpiece-'+id,'vrel-'+id,'avis-v-'+id])if(byId('taches',t)&&db){try{await db.collection('taches').doc(t).delete()}catch(_){}}k++}catch(_){}await new Promise(r2=>setTimeout(r2,50))}
    logAct('a supprimé',c,'',k+' '+E[c].title.toLowerCase());ui.sel[c]=new Set();rerender();toast(k+' élément'+(k>1?'s':'')+' supprimé'+(k>1?'s':''));return}
  if(ds.a){ui.agent=ds.a;try{localStorage.setItem('lc_agent',ui.agent)}catch(_){}render();return}
  if(ds.iam){if(meId)await setIdentity(ds.iam);return}
  if(ds.close){closeRec();return}
  if(ds.save){saveRec(el);return}
  if(ds.del){if(!D)return;const{c,id}=D;const r=byId(c,id);if(await ask(`<h2>Supprimer ${esc(E[c].one==='acquéreur'?'cette recherche':'cet élément')} ?</h2><p><b>${esc(LBL[c](r))}</b> sera supprimé définitivement.${c==='contacts'?' Les biens, visites et ventes liés resteront, sans ce contact.':''}</p>`,'Supprimer',true)){if(c==='documents'&&r.assetId&&assets){try{await assets.delete(r.assetId)}catch(_){}}await removeRec(c,id);closeRec();toast('Supprimé')}return}
  if(ds.new){let pr={};try{pr=ds.preset?JSON.parse(ds.preset):{}}catch(_){}if(D&&D.id){closeRec()}openRec(ds.new,null,pr);return}
  if(ds.open&&ds.id){e.preventDefault();$('#gres').classList.remove('on');$('#gq').value='';if(D&&D.id===ds.id)return;openRec(ds.open,ds.id);return}
  if(ds.go){location.hash=ds.go;return}
  if(ds.fset){const[c,k,v]=ds.fset.split('|');ui.f[c]=Object.assign({},ui.f[c],{[k]:ui.f[c]&&ui.f[c][k]===v?'':v});render();return}
  if(ds.day){if(t.closest('.ev'))return;if(canWrite)openRec('rdv',null,{date:ds.day});return}
  if(ds.tdone){const x=byId('taches',ds.tdone);if(x&&canWrite){await put('taches',x.id,{statut:'Terminé'});toast('Tâche terminée')}return}
  if(ds.xls){exportXLS(ds.xls);return}if(ds.pdf){exportPDF(ds.pdf);return}if(ds.xlsall){exportAll();return}
  if(ds.backup){const o={};COLS.forEach(c=>o[c]=S[c]);o.config=CFG;saveFile(`la-cabane-sauvegarde-${today()}.json`,JSON.stringify(o,null,1));return}
  if(ds.gimp){importGoogle();return}
  if((ds.ancopy||ds.anregen||ds.ansave)&&await anAction(ds))return;
  if(ds.gcal){setGcal(ds.gcal,el.getAttribute('aria-pressed')!=='true');render();return}
  if(ds.imp){const f=await pickFiles(ds.imp==='contacts'?'.xlsx,.xls,.csv,.vcf,text/vcard,text/x-vcard':'.xlsx,.xls,.csv',false);if(f[0]){if(/\.vcf$/i.test(f[0].name)||/vcard/i.test(f[0].type))importVcf(f[0]);else importFile(ds.imp,f[0])}return}
  if(ds.fiche){if(ds.fiche==='new'){openFiche(null,{});return}if(D&&D.c==='mandats'){const id=D.id;closeRec();openFiche(id);return}if(D&&D.c==='biens'){const id=D.id,m=S.mandats.find(x=>x.bienId===id);closeRec();openFiche(m?m.id:null,{bienId:id});return}return}
  if(ds.mpdf){const pr={};if(D&&D.c==='biens')pr.bienId=D.id;if(D&&D.c==='mandats'){const m=byId('mandats',D.id);pr.bienId=m&&m.bienId;pr.mandatId=D.id}importMandatPdf(pr);return}
  if(ds.finper){const[a,b]=ds.finper.split('|');ui.fin.y=a;ui.fin.m=b||'';render();scrollTo({top:0,behavior:'smooth'});return}
  if(ds.oldsale){openRec('biens',null,{statut:'Vendu',agent:ui.agent==='Tout'?defAgent():ui.agent,dateVente:'',honoPct:4});return}
  if(ds.upload==='photos'){uploadPhotos();return}
  if(ds.upload==='docs'){let pr={};try{pr=JSON.parse(ds.preset||'{}')}catch(_){}uploadDoc(pr);return}
  if(ds.cover!=null&&D){const b=byId('biens',D.id);const ph=[...(b.photos||[])];const[x]=ph.splice(+ds.cover,1);ph.unshift(x);await put('biens',D.id,{photos:ph},{log:false});return}
  if(ds.unphoto!=null&&D){if(!(await ask('<h2>Retirer cette photo ?</h2>','Retirer',true)))return;const b=byId('biens',D.id);const ph=[...(b.photos||[])];const[x]=ph.splice(+ds.unphoto,1);await put('biens',D.id,{photos:ph},{log:false});if(assets&&x){try{await assets.delete(x)}catch(_){}}return}
  if(ds.hist&&D){const txt=$('#hTxt').value.trim();if(!txt)return toast('Écrivez ce qui s\'est dit');const c=byId('contacts',D.id);const d=$('#hDate').value||today();await put('contacts',D.id,{historique:[...(c.historique||[]),{d,type:$('#hType').value,txt,par:meAgent()||''}],dernierContact:!c.dernierContact||d>c.dernierContact?d:c.dernierContact});toast('Échange ajouté');return}
  if(ds.act&&D){const r=byId(D.c,D.id);
    if(ds.act==='point'){const f=$('#dForm');f.elements.dernierPoint.value=today();const j=f.elements.journal;j.value=dfr(today())+' – Point vendeur : \n'+j.value;j.closest('details').open=true;j.focus();j.setSelectionRange(dfr(today()).length+18,dfr(today()).length+18);toast('Notez l\'échange puis Enregistrer');return}
    if(ds.act==='fichepdf'){fichePDF(r);return}
    if(ds.act==='qr'){showQr(r);return}
    if(ds.act==='bonvisite'){bonVisite(r);return}
    if(ds.act==='rvbon'){const v=byId('visites','rv-'+r.id);if(v)bonVisite(v);return}
    if(ds.act==='rvpiece'){const v=byId('visites','rv-'+r.id);if(v)msgPiece(v);return}
    if(ds.act==='rvveille'){const v=byId('visites','rv-'+r.id);if(v)msgVeille(v,'vveil-'+v.id);return}
    if(ds.act==='rvopen'){closeRec();openRec('visites','rv-'+r.id);return}
    if(ds.act==='mailnot'){openMailNotaire(r);return}
    if(ds.act==='promesse'){openPromesse(r);return}
    if(ds.act==='dictee'){openDictee(r);return}
    if(ds.act==='avis'){openAvis(r);return}
    if(ds.act==='bilan'){const m=D.c==='mandats'?r:byId('mandats',r.id.replace(/^bilan2?-/,''));if(m)bilanMandat(m);return}
    if(ds.act==='msgvend'){msgVeille(D.c==='taches'?visiteDeTache(r.id):r,D.c==='taches'?r.id:null,true);return}
    if(ds.act==='msgveille'){msgVeille(D.c==='taches'?byId('visites',r.id.slice(6)):r,D.c==='taches'?r.id:null);return}
    if(ds.act==='tdone'){await put('taches',r.id,{statut:'Terminé'});closeRec();toast('Tâche terminée');return}
    if(ds.act==='pgcopy'){const t=($('#pgTxt')||{}).value||'';try{await navigator.clipboard.writeText(t);toast('Message copié')}catch(_){toast('Copie refusée : sélectionnez le texte')}return}
    if(ds.act==='pgsent'){const m=pigeMsg(r);await put('pige',r.id,{statut:'Message envoyé',dateMessage:today(),relance:r.relance||addDays(7),journal:[...(r.journal||[]),{d:today(),statut:'Message envoyé',txt:'Message envoyé'+(r.support?' via '+r.support:'')+(m?' ('+m.label.toLowerCase()+')':''),par:meAgent()||''}]});closeRec();toast('Noté : message envoyé, relance dans 7 jours');return}
    if(ds.act==='pgjour'){const d0=($('#pgjD')||{}).value||today(),st=($('#pgjS')||{}).value||'',tx=(($('#pgjT')||{}).value||'').trim();if(!st&&!tx)return toast('Écrivez ce qui s\'est passé ou choisissez une étape');
      const up={journal:[...(r.journal||[]),{d:d0,statut:st,txt:tx,par:meAgent()||''}]};if(st){up.statut=st;if(st==='Message envoyé'&&!r.dateMessage)up.dateMessage=d0;if(st==='Message envoyé'||st==='Relancé')up.relance=addDays(7)}
      await put('pige',r.id,up);D.r=byId('pige',r.id);openRec('pige',r.id);toast('Suivi mis à jour');return}
    if(ds.act==='pv2est'){const pr={contactId:r.contactId||'',adresse:r.adresse||'',ville:r.ville||'',type:r.type||'',surface:r.surface||'',agent:r.agent,statut:'Rendez-vous programmé',notes:[r.motivation?'Motivation : '+r.motivation:'',r.delai?'Délai : '+r.delai:'',r.prixSouhaite?'Prix souhaité : '+eur(r.prixSouhaite):''].filter(Boolean).join(' · ')};if(!PV_FINIS.includes(r.statut))await put('pvendeurs',r.id,{statut:'Estimation prévue'},{log:false});closeRec();openRec('estimations',null,pr);return}
    if(ds.act==='est2bien'){const ct=byId('contacts',r.contactId);const pr={adresse:r.adresse,ville:r.ville,statut:r.prixConseille?'Estimé':'À estimer',prix:r.prixConseille||'',vendeurs:r.contactId?[r.contactId]:[],agent:r.agent};closeRec();openRec('biens',null,pr);return}
    if(ds.act==='est2mandat'){const pr={bienId:r.bienId||'',vendeurId:r.contactId||'',prix:r.prixConseille||'',agent:r.agent,etat:'À signer'};if(r.statut!=='Mandat obtenu')await put('estimations',r.id,{statut:'Mandat obtenu'},{log:false});closeRec();openRec('mandats',null,pr);return}
    if(ds.act==='rgpd'){const o={contact:r,biens:S.biens.filter(b=>(b.vendeurs||[]).includes(r.id)),recherches:S.recherches.filter(x=>x.contactId===r.id),projetsVente:S.pvendeurs.filter(x=>x.contactId===r.id),estimations:S.estimations.filter(x=>x.contactId===r.id),visites:S.visites.filter(x=>x.acquereurId===r.id),transactions:S.transactions.filter(x=>x.acquereurId===r.id||x.vendeurId===r.id),rendezvous:S.rdv.filter(x=>x.contactId===r.id),documents:S.documents.filter(x=>x.contactId===r.id).map(d=>({nom:d.nom,categorie:d.categorie}))};saveFile(`donnees-${norm(cName(r)).replace(/\W+/g,'-')}.json`,JSON.stringify(o,null,1));return}}
  if(ds.unref!=null){const box=el.closest('[data-refs]');const inp=box.querySelector('input');const arr=JSON.parse(inp.value||'[]').filter(x=>x!==ds.unref);inp.value=JSON.stringify(arr);el.closest('.rc').remove();return}
  if(ds.tag!=null){const box=el.closest('[data-tags]');const inp=box.querySelector('input');let arr=JSON.parse(inp.value||'[]');arr=arr.includes(ds.tag)?arr.filter(x=>x!==ds.tag):[...arr,ds.tag];inp.value=JSON.stringify(arr);el.setAttribute('aria-pressed',arr.includes(ds.tag));return}
  if(ds.pmode){ui.pv.mode=ds.pmode;render();return}
  if(ds.step){const x=byId('transactions',ds.step);const i=ETAPES.indexOf(x.etape)+ +ds.dir;if(i>=0&&i<ETAPES.length)moveEtape(x.id,ETAPES[i]);return}
  if(ds.cmode){ui.cal.mode=ds.cmode;render();return}
  if(ds.notcopy){const[bid,tid]=ds.notcopy.split('|');const b=byId('biens',bid);if(b){try{await navigator.clipboard.writeText(notairesTexte(b,tid?byId('transactions',tid):null));toast('Coordonnées copiées')}catch(_){toast('Copie refusée')}}return}
  if(ds.ftog){ui.fopen=ui.fopen===ds.ftog?'':ds.ftog;render();return}
  if(ds.dupopen!=null){ui.dupOpen=ds.dupopen==='1';render();return}
  if(ds.cnav!=null){const c=ui.cal,k=+ds.cnav;if(!k)c.d=today();else if(c.mode==='mois'){const d=new Date(c.d+'T12:00:00');d.setMonth(d.getMonth()+k,1);c.d=ymd(d)}else c.d=addTo(c.d,k*(c.mode==='semaine'?7:1));render();return}
  if(ds.ftab){ui.fin.tab=ds.ftab;render();return}
  if(ds.kmag){kmDepuisAgenda(true);return}
  if(ds.savecom){const box=document.querySelector('[data-com]');CFG.reglages=Object.assign({},CFG.reglages,{commun:{renoM2:+box.querySelector('[name=renoM2]').value||1500,recoPlafond:+box.querySelector('[name=recoPlafond]').value||1000}});try{await db.doc('config/reglages').set(CFG.reglages);toast('Réglages enregistrés')}catch(_){toast('Enregistrement impossible')}return}
  if(ds.savereg){const g=ds.savereg,box=document.querySelector(`[data-reg="${g}"]`),v={};Object.keys(DEF_REG).forEach(k=>{const el=box.querySelector(`[name=${k}]`);if(!el)return;v[k]=STR_REG.has(k)?el.value.trim():(+el.value||0)});CFG.reglages=Object.assign({},CFG.reglages,{[g]:v});try{await db.doc('config/reglages').set(CFG.reglages);toast('Réglages enregistrés')}catch(_){toast('Enregistrement impossible')}return}
  if(ds.web){importWeb();return}
  if(ds.sync3g){sync3g(true);return}
  if(ds.imp3g){import3gFile();return}
  if(ds.rsph!=null){RS.photo=+ds.rsph;render();return}
  if(ds.rsfile){const f=(await pickFiles('image/jpeg,image/png,image/webp',false))[0];if(f){RS.src=URL.createObjectURL(f);RS.srcName=f.name;render()}return}
  if(ds.rsnofile){RS.src='';RS.srcName='';render();return}
  if(ds.rsdl){const cv=$('#rsCanvas');if(!cv||!rsSource())return toast('Choisissez d\'abord une photo');cv.toBlob(bl=>{const b=byId('biens',RS.bienId);saveFile(`cabane-${norm((b&&(b.g3mandat||b.ville))||'photo').replace(/\W+/g,'-')}.jpg`,bl)},'image/jpeg',0.92);return}
  if(ds.rssave){const cv=$('#rsCanvas');if(!cv||!rsSource()||!assets)return;cv.toBlob(async bl=>{try{const up=await assets.upload(bl,{type:'image/jpeg'});const b=byId('biens',RS.bienId);await put('biens',b.id,{photos:[...(b.photos||[]),up.id]},{log:false});toast('Image ajoutée aux photos du bien')}catch(e){toast(upErr(e))}},'image/jpeg',0.92);return}
  if(ds.rsgen){rsGenerate(!!RS.desc);return}
  if(ds.rscopy){const t=$('#rsDesc').value;if(!t)return;try{await navigator.clipboard.writeText(t);toast('Texte copié')}catch(_){toast('Copie refusée : sélectionnez le texte et copiez-le')}return}
  if(ds.rskeep){const b=byId('biens',RS.bienId);if(b){await put('biens',b.id,{postReseaux:$('#rsDesc').value},{log:false});toast('Texte enregistré sur la fiche du bien')}return}
  if(ds.install){installApp();return}
  if(ds.notif&&desk&&desk.permissions){try{const r=await desk.permissions.request(['notifications']);notifOK=r.notifications==='granted';toast(notifOK?'Rappels activés':'Notifications refusées')}catch(_){toast('Impossible d\'activer les notifications')}return}
});
document.addEventListener('change',e=>{const t=e.target,ds=t.dataset;
  if(D&&D.c==='visites'&&t.name==='acquereurId'&&t.value){const c=byId('contacts',t.value),f=$('#dForm');if(c&&f){if(!f.elements.email.value)f.elements.email.value=c.email||'';if(!f.elements.tel.value)f.elements.tel.value=c.tel||'';}}
  if(D&&D.c==='visites'&&t.name==='bienId'){const f=$('#dForm');if(f&&f.elements.adresseBien)f.elements.adresseBien.value=adrBien(t.value)}
  if(D&&D.c==='rdv'&&t.name==='type'){rdvAutre();rdvVis()}
  if(D&&D.c==='rdv'&&t.name==='agent')rdvBiens();
  if(D&&D.c==='rdv'&&(t.name==='vendeurId'||t.name==='acquereurId')){const f=$('#dForm');if(f&&f.elements.bienId&&!f.elements.bienId.value){const bid=t.name==='acquereurId'?rdvBienAcq(t.value,f.elements.agent&&f.elements.agent.value):rdvBienDuVendeur(t.value);if(bid){f.elements.bienId.value=bid;f.elements.bienId.dispatchEvent(new Event('change',{bubbles:true}))}}}
  if(D&&D.c==='rdv'&&['type','typeAutre','vendeurId','acquereurId','bienId'].includes(t.name))rdvMajTitre();
  if(D&&D.c==='rdv'&&t.name==='bienId'){const f=$('#dForm');if(f&&f.elements.lieu&&t.value){const a=adrBien(t.value);if(a){f.elements.lieu.value=a;f.elements.lieu.classList.add('flash');setTimeout(()=>f.elements.lieu.classList.remove('flash'),900)}}}
  if(ds.filter){ui.f[ds.filter]=Object.assign({},ui.f[ds.filter],{[ds.k]:t.value});render();return}
  if(ds.addref&&t.value){const box=t.closest('[data-refs]');const inp=box.querySelector('input');const arr=JSON.parse(inp.value||'[]');if(!arr.includes(t.value)){arr.push(t.value);inp.value=JSON.stringify(arr);const sp=document.createElement('span');sp.className='rc';sp.innerHTML=`${esc(lbl(box.dataset.col,t.value))}<button type="button" data-unref="${esc(t.value)}" aria-label="Retirer">×</button>`;box.insertBefore(sp,t)}t.value='';return}
  if(t.id==='rsBien'){RS.bienId=t.value;RS.photo=0;RS.src='';const b=byId('biens',t.value);RS.desc=b&&b.postReseaux||'';render();return}
  if(t.id==='rsGrad'){RS.grad=t.checked;drawRS();return}
  if(t.id==='statP'){ui.stat.p=t.value;render();return}
  if(t.id==='finY'){ui.fin.y=t.value;render();return}
  if(t.id==='finM'){ui.fin.m=t.value;render();return}});
document.addEventListener('input',e=>{const t=e.target;
  if(t.id==='rsTexte'){RS.texte=t.value;clearTimeout(drawRS.t);drawRS.t=setTimeout(drawRS,150);return}
  if(t.id==='rsLogo'){RS.logo=+t.value;$('#rsLogoV').textContent=t.value;clearTimeout(drawRS.t);drawRS.t=setTimeout(drawRS,60);return}
  if(t.id==='rsDesc'){RS.desc=t.value;return}if(t.dataset.q){const c=t.dataset.q;ui.q[c]=t.value;const box=$('#t_'+c);if(box)box.innerHTML=tableHTML(c,rowsOf(c));return}if(t.id==='gq')gsearch(t.value)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if($('#modal').classList.contains('on'))return;if(D)closeRec();$('#gres').classList.remove('on')}
  if(e.key==='Enter'&&e.target.matches('tr[data-open]'))openRec(e.target.dataset.open,e.target.dataset.id);
  if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();$('#gq').focus()}});
$('#ov').addEventListener('click',closeRec);
document.addEventListener('dragstart',e=>{const c=e.target.closest&&e.target.closest('[data-drag]');if(c){e.dataTransfer.setData('text/plain',c.dataset.drag);e.dataTransfer.effectAllowed='move'}});
document.addEventListener('dragover',e=>{const c=e.target.closest&&e.target.closest('[data-drop]');if(c){e.preventDefault();c.classList.add('dragover')}});
document.addEventListener('dragleave',e=>{const c=e.target.closest&&e.target.closest('[data-drop]');if(c)c.classList.remove('dragover')});
document.addEventListener('drop',e=>{const c=e.target.closest&&e.target.closest('[data-drop]');if(c){e.preventDefault();c.classList.remove('dragover');moveEtape(e.dataTransfer.getData('text/plain'),c.dataset.drop)}});
window.addEventListener('hashchange',()=>{render();window.scrollTo(0,0)});

/* ---------- démarrage ---------- */
render();
(async()=>{
  for(let i=0;i<40&&!window.claude;i++)await new Promise(r=>setTimeout(r,100));
  const timer=setTimeout(()=>{if(!loaded){loaded=true;render();toast('Connexion lente : les données peuvent être incomplètes.')}},10000);
  const C=window.claude;
  if(C){try{db=await C.use('db')}catch(_){}try{userCap=await C.use('user')}catch(_){}try{mcp=await C.use('mcp')}catch(_){}try{assets=await C.use('assets')}catch(_){}try{downloads=await C.use('downloads')}catch(_){}try{rsSample=await C.use('sample')}catch(_){}deskInit()}
  if(userCap){try{if(await userCap.can('data.write')===false)canWrite=false}catch(_){}try{meId=await userCap.id()}catch(_){}}
  if(!db){clearTimeout(timer);loaded=true;render();return}
  const subs=[...COLS.map(c=>['c',c]),['d','reglages'],['d','users'],['d','webImport'],['d','meta'],['d','sync3g'],['d','argumentaires']];let got=0;
  const done=()=>{if(++got>=subs.length&&!loaded){clearTimeout(timer);loaded=true;render();askIdentity();autoBackup().then(()=>migrate()).then(()=>migrateV3()).then(()=>migrateV4()).then(()=>{setTimeout(importWeb,600);setTimeout(ensureVisitTasks,1500);setTimeout(()=>kmDepuisAgenda(false),2500);setTimeout(()=>gSync(true),7000);setTimeout(migrRdvVisites,4000);setTimeout(()=>importAvisFlux(true).catch(()=>{}),9000);setInterval(()=>{importAvisFlux().catch(()=>{})},15*60e3);setInterval(()=>{if(!document.hidden)gSync()},5*60e3);document.addEventListener('visibilitychange',()=>{if(!document.hidden)gSync()});window.addEventListener('crm-google',()=>gSync(true));setTimeout(ensureBilanTasks,3500);if(window.__WEB){setTimeout(()=>auto3g(),5000);setInterval(()=>auto3g(),20*60e3);document.addEventListener('visibilitychange',()=>{if(!document.hidden)auto3g()})}})}};
  for(const[k,name]of subs){let first=true;const fin=()=>{if(first){first=false;done()}};
    if(k==='c')db.collection(name).onSnapshot(s=>{S[name]=s.docs.map(d=>Object.assign({},d.data(),{id:d.id}));if(!s.metadata.fromCache)fin();if(loaded)rerender()},er=>{fin();if(er&&er.code==='revoked'){canWrite=false;rerender()}});
    else db.doc('config/'+name).onSnapshot(d=>{CFG[name]=d.exists?d.data():(['webImport','meta','sync3g','argumentaires'].includes(name)?null:{});if(!d.metadata.fromCache)fin();if(loaded)rerender()},()=>fin())}
  setInterval(()=>{if(document.visibilityState==='visible')importWeb()},600000);
  setInterval(checkReminders,60000);setTimeout(checkReminders,5000);
})();

/* ---------- avis clients ---------- */
const stars=n=>{const k=Math.max(0,Math.min(5,parseInt(n)||0));return k?`<span class="stars" title="${k}/5">${'★'.repeat(k)}<i>${'☆'.repeat(5-k)}</i></span>`:''};
function vAvis(){
  const A=S.avis.filter(mine);const aRep=A.filter(a=>(a.statut||'À répondre')==='À répondre').length;const F=(CFG.meta&&CFG.meta.avisFlux)||{};
  const ags=ui.agent==='Tout'?AG:[ui.agent];const card=(pl,ag)=>{const c=((F[pl]||{}).comptes||[]).find(x=>new RegExp(ag,'i').test(x.agent||''));const loc=A.filter(a=>a.plateforme===pl&&a.agent===ag);const n2=c?+c.total:loc.length;const m=c?+c.note:(loc.length?loc.reduce((s2,a)=>s2+(+a.note||0),0)/loc.length:0);
    return n2?`<div class="kpi" data-fset="avis|plateforme|${pl}"><b>${String((Math.round(m*10)/10).toFixed(1)).replace('.',',')} ★</b><span>${pl} · ${esc(ag)} · ${n2} avis</span></div>`:''};
  const tot=ags.reduce((s2,ag)=>{['Google','Immodvisor'].forEach(pl=>{const c=((F[pl]||{}).comptes||[]).find(x=>new RegExp(ag,'i').test(x.agent||''));if(c){s2.n+=+c.total;s2.s+=c.total*c.note}});return s2},{n:0,s:0});
  const top=`<div class="kpis">${tot.n?`<div class="kpi"><b>${(tot.s/tot.n).toFixed(1).replace('.',',')} ★</b><span>Note globale · ${tot.n} avis</span></div>`:''}${ags.map(ag=>card('Google',ag)+card('Immodvisor',ag)).join('')}<div class="kpi ${aRep?'alert':''}" data-fset="avis|statut|À répondre"><b>${aRep}</b><span>À répondre</span></div></div>
  <div class="banner i" style="margin-bottom:14px"><span class="g">Avis repris de vos fiches <b>Google Business Profile</b> et <b>Immodvisor</b>, comme sur lacabane-immo.com, plus les notifications Google reçues dans Gmail. <span id="avStatus">${esc(avStatus)}</span></span><button class="ghost" data-avimp="1">Vérifier les nouveaux avis</button>${avisNotifPerm()==='default'?'<button class="pri" data-avnotif="1">Me prévenir des nouveaux avis</button>':avisNotifPerm()==='denied'?'<span class="sub">Notifications bloquées par le navigateur : autorisez-les dans les réglages du site.</span>':''}<a class="btn" href="https://business.google.com/reviews" target="_blank" rel="noopener">Google ↗</a><a class="btn" href="https://pro.immodvisor.com/" target="_blank" rel="noopener">Immodvisor ↗</a></div>`;
  return vList('avis','Avis clients','Les avis reçus sur Google et Immodvisor, et la réponse à publier, générée en un clic.',{top})}
let avStatus='',avBusy=false;
function parseAvisGoogle(m){
  const subj=m.subject||'';const mm=subj.match(/^(.+?) a laissé un avis sur (.+)$/i);if(!mm)return null;
  const body=String(m.plaintextBody||'').replace(/\r/g,'');const L=body.split('\n').map(x=>x.trim());
  const note=(body.match(/avec (\d) étoile/i)||[])[1]||'';
  const lien=((body.match(/<(https:\/\/business\.google\.com\/[^>\s]*\/reviews\/[^>\s]*)>/)||[])[1]||'').replace(/&trk=.*$/,'');
  let i=L.findIndex(x=>/^Lire l'avis/i.test(x));let auteur=mm[1],texte='';
  if(i>=0){i++;while(i<L.length&&(!L[i]||/^</.test(L[i])))i++;if(L[i]&&!/^Répondre aux avis/i.test(L[i])){auteur=L[i];i++}
    const T=[];while(i<L.length&&!/^Répondre aux avis/i.test(L[i])){if(L[i]&&!/^</.test(L[i]))T.push(L[i]);i++}
    texte=T.join(' ').replace(/\s+/g,' ').trim()}
  const trad=/^\((Translated by Google|Traduit par Google)\)\s*/i.test(texte);texte=texte.replace(/^\((Translated by Google|Traduit par Google)\)\s*/i,'');
  const d=m.date?new Date(m.date):null;
  return{date:d&&!isNaN(d)?d.toISOString().slice(0,10):today(),plateforme:'Google',agent:/nathalie/i.test(mm[2])?'Nathalie':'Manon',note,auteur,texte,lien,statut:'À répondre',
    notes:'Importé depuis la notification Google du '+(d&&!isNaN(d)?d.toLocaleDateString('fr-FR'):'')+(trad?' (extrait traduit par Google)':'')+(/\.\.\.$|…$/.test(texte)?' : texte tronqué par Google, collez le texte complet si besoin.':'.')}}
async function importAvis(force){
  if(!db||!canWrite||avBusy||!loaded)return;let kf=0;try{kf=await importAvisFlux()}catch(_){}
  if(!mcp){if(force)avStatus=(kf?kf+' nouvel(s) avis':'Avis à jour')+' · vérifié à '+new Date().toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'});return}avBusy=true;
  const set=t=>{avStatus=t;const e=$('#avStatus');if(e)e.textContent=t};if(force)set('Vérification…');
  try{const r=await mcp.callTool('Gmail','search_threads',{query:'from:businessprofile-noreply@google.com subject:"a laissé un avis" newer_than:400d',pageSize:50,view:'THREAD_VIEW_MINIMAL'},{cache:false});
    const th=((r.payload&&r.payload.threads)||[]).filter(x=>x&&x.id&&!byId('avis','gavis-'+x.id));let k=0;
    for(const x of th){const g=await mcp.callTool('Gmail','get_thread',{threadId:x.id,messageFormat:'PLAIN_TEXT'},{cache:false});const m=((g.payload&&g.payload.messages)||[])[0];if(!m)continue;
      const a=parseAvisGoogle(m);if(!a)continue;if(S.avis.some(v=>v.plateforme==='Google'&&v.agent===a.agent&&norm(v.auteur)===norm(a.auteur)))continue;const cl=S.contacts.find(c=>norm(cName(c))===norm(a.auteur)||norm((c.prenom||'')+' '+(c.nom||''))===norm(a.auteur));if(cl)a.contactId=cl.id;
      await put('avis',null,a,{id:'gavis-'+x.id,log:false});k++}
    k+=kf;set((k?k+' nouvel'+(k>1?'s':'')+' avis ajouté'+(k>1?'s':''):'Avis à jour')+' · vérifié à '+new Date().toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'}));if(k)toast(k+' nouvel'+(k>1?'s':'')+' avis client'+(k>1?'s':''))}
  catch(e){set('Gmail injoignable : connectez Google (Paramètres) puis réessayez.')}
  avBusy=false}
/* générateur de réponse */
function avisThemes(t){const x=norm(t);const T=[];const has=re=>re.test(x);
  if(has(/vend|vente|sold|sale|selling/))T.push(['vente','la vente de votre bien']);
  if(has(/achat|achet|acquisi|acquereur|purchas|buy|bought/))T.push(['achat','votre projet d\'achat']);
  if(has(/estimat|evaluat|valuat/))T.push(['estim','l\'estimation de votre bien']);
  if(has(/locat|louer|rent/))T.push(['loc','votre projet de location']);
  const Q=[];
  if(has(/professionn|serieu|rigoureu|competen|professional|serious/))Q.push('mon professionnalisme');
  if(has(/reacti|disponib|joignable|repond|responsive|available|quick|rapide|vite/))Q.push('ma disponibilité');
  if(has(/conseil|advice|advis|expert/))Q.push('mes conseils');
  if(has(/ecoute|bienveil|humain|gentil|agreable|sympa|souriant|pleasant|kind|friendly|nice|chaleur/))Q.push('mon écoute');
  if(has(/accompagn|suivi|assist|guid|support|accompan/))Q.push('mon accompagnement');
  if(has(/transparen|honnet|confian|trust|honest/))Q.push('ma transparence');
  return{proj:T[0]?T[0][1]:'',q:Q,reco:has(/recommand|recommend|conseille vivement/)}}
const pick=(L,v)=>L[((v%L.length)+L.length)%L.length];
const joinFr=L=>L.length<2?L.join(''):L.slice(0,-1).join(', ')+' et '+L[L.length-1];
function genReponse(a,v=0){
  const pr=String(a.auteur||'').trim().split(/\s+/)[0]||'';const P=pr&&!/^(un|une|anonyme)$/i.test(pr)?' '+pr.charAt(0).toUpperCase()+pr.slice(1):'';
  const n=parseInt(a.note)||5;const th=avisThemes(a.texte||'');const ag=a.agent||defAgent();const sig=(rg(ag).sigNom||ag).split(/\s+/)[0];
  const tel=rg(ag).sigTel||'';const L=[];
  if(n>=4){
    L.push(pick([`Bonjour${P},`,`Merci beaucoup${P} !`,`Bonjour${P}, et un grand merci !`],v));
    const q=th.q.slice(0,2);
    L.push(pick([
      `Merci pour ce très bel avis${q.length?', et pour vos mots sur '+joinFr(q):''}, cela me touche beaucoup.`,
      `Je suis ravie de lire votre message${q.length?' : votre retour sur '+joinFr(q)+' me fait particulièrement plaisir':''}.`,
      `Votre retour me fait vraiment plaisir${q.length?', notamment sur '+joinFr(q):''}.`],v+1));
    L.push(th.proj?pick([`Ce fut un plaisir de vous accompagner dans ${th.proj}.`,`J'ai pris beaucoup de plaisir à vous accompagner dans ${th.proj}.`,`Merci pour la confiance que vous m'avez accordée pour ${th.proj}.`],v):
      pick([`Ce fut un plaisir de vous accompagner.`,`Merci pour la confiance que vous m'avez accordée.`,`C'est toujours un plaisir d'accompagner des clients comme vous.`],v));
    if(th.reco)L.push(pick([`Merci aussi pour votre recommandation, c'est la plus belle des récompenses.`,`Et merci de me recommander, c'est précieux pour moi.`],v));
    L.push(pick([`Je reste à votre disposition pour tout projet à venir, pour vous ou vos proches.`,`N'hésitez pas à revenir vers moi pour vos futurs projets immobiliers sur la presqu'île.`,`Au plaisir de vous retrouver pour un prochain projet !`],v+2))}
  else if(n===3){
    L.push(`Bonjour${P},`);
    L.push(pick([`Merci d'avoir pris le temps de partager votre avis.`,`Merci pour votre retour, qui m'est précieux.`],v));
    L.push(pick([`Je prends note de vos remarques pour continuer à m'améliorer.`,`Vos remarques m'aident à progresser, et j'en tiens compte.`],v));
    L.push(`Si vous le souhaitez, je serais heureuse d'en échanger directement avec vous${tel?' au '+tel:''}.`)}
  else{
    L.push(`Bonjour${P},`);
    L.push(pick([`Merci d'avoir pris le temps de laisser cet avis. Je suis sincèrement désolée que votre expérience n'ait pas été à la hauteur de vos attentes.`,`Je regrette que vous n'ayez pas été pleinement satisfait(e), et je vous remercie de me l'avoir signalé.`],v));
    L.push(`Je prends vos remarques très au sérieux et je souhaiterais en parler avec vous afin de comprendre ce qui n'a pas fonctionné.`);
    L.push(`Je vous invite à me contacter directement${tel?' au '+tel:''}, je serai à votre écoute.`)}
  L.push(pick([`Bien à vous,`,`Belle journée,`,`Très belle journée à vous,`],v));L.push(sig+' – La Cabane Immobilière');
  return L[0]+'\n\n'+L.slice(1,-2).join(' ')+'\n\n'+L.slice(-2).join('\n')}
function promptClaude(a,txt){const ag=a.agent||defAgent();
  return`Rédige une réponse publique à cet avis ${a.plateforme||'Google'} (${a.note||'?'}/5) laissé par ${a.auteur||'un client'} sur ma fiche. Je suis ${rg(ag).sigNom||ag}, agent commercial indépendant en immobilier (La Cabane Immobilière, réseau 3G Immo, presqu'île guérandaise).
Contraintes : 3 à 5 phrases, vouvoiement, ton chaleureux, naturel et professionnel ; ne parle jamais d'« agence » ; aucune donnée personnelle ni détail de la transaction (adresse, prix) ; si l'avis est négatif, reste calme, reconnais le ressenti et propose d'en parler directement. Signe « ${(rg(ag).sigNom||ag).split(/\s+/)[0]} – La Cabane Immobilière ». Donne uniquement la réponse.

Avis : « ${a.texte||''} »${txt?`

Voici mon premier jet, à améliorer : « ${txt} »`:''}`}
function avisCard(a){const r0=a.reponse||genReponse(a,0);
  return`<div class="card" style="margin-bottom:12px"><h3>Réponse à publier ${stars(a.note)}</h3><textarea id="avRep" rows="8" style="width:100%">${esc(r0)}</textarea>
  <div class="row" style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px"><button class="ghost" data-avgen="1">✨ Autre proposition</button><button class="ghost" data-avclaude="1">Rédiger avec Claude ↗</button><button class="ghost" data-avcopy="1">Copier</button>${a.lien?`<a class="btn" href="${esc(a.lien)}" target="_blank" rel="noopener">Répondre sur ${esc(a.plateforme||'Google')} ↗</a>`:''}${canWrite?`<button class="pri" data-avdone="1">${(a.statut==='Répondu')?'Enregistrer la réponse':'Marquer comme répondu'}</button>`:''}</div>
  <p class="sub" style="margin:8px 0 0">Copiez la réponse, publiez-la sur ${esc(a.plateforme||'Google')}, puis cliquez sur « Marquer comme répondu ». « Rédiger avec Claude » ouvre Claude avec l'avis et vos consignes pour une version entièrement rédigée par l'IA.</p></div>`}
let avVar=0;
document.addEventListener('click',async e=>{const b=e.target.closest('[data-avgen],[data-avclaude],[data-avcopy],[data-avdone],[data-avimp]');if(!b)return;
  if(b.dataset.avimp){e.preventDefault();avFluxAt=0;importAvis(true).then(()=>{const el=$('#avStatus');if(el)el.textContent=avStatus;if(page()==='avis')render()});return}
  if(!D||D.c!=='avis')return;e.preventDefault();e.stopPropagation();const a=byId('avis',D.id);if(!a)return;const ta=$('#avRep');
  if(b.dataset.avgen){avVar++;ta.value=genReponse(a,avVar);return}
  if(b.dataset.avcopy){try{await navigator.clipboard.writeText(ta.value);toast('Réponse copiée')}catch(_){ta.select();toast('Sélectionnez puis copiez')}return}
  if(b.dataset.avclaude){window.open('https://claude.ai/new?q='+encodeURIComponent(promptClaude(a,ta.value)),'_blank','noopener');return}
  if(b.dataset.avdone){await put('avis',a.id,{reponse:ta.value,statut:'Répondu',dateReponse:a.dateReponse||today()});toast('Réponse enregistrée')}},true);

/* ---------- plans 2D ---------- */
/* plan d'origine + diagnostic déposés ici ; Claude génère le plan au format La Cabane (tâche automatique), puis on vérifie */
const plSrc=id=>S.documents.filter(d=>d.bienId===id&&d.source==='planOrigine');
const plDiags=id=>S.documents.filter(d=>d.bienId===id&&(d.source==='diagPlan'||(d.categorie==='Diagnostics'&&/pdf/i.test(d.mime||d.fichier||''))));
function plSourcesCard(b){if(!b)return'';const P=plSrc(b.id),G=plDiags(b.id),dm=b.planDemande||{};const st=dm.statut||'';
  const li=(d)=>`<div class="it"><span class="dot n"></span><div class="g"><a href="${esc(photoUrl(d.assetId))}" target="_blank" rel="noopener">${esc(d.nom||d.fichier||'Document')}</a> <span class="sub">${d.creeLe?dfr(d.creeLe):''}</span></div></div>`;
  const ban=st==='À générer'?`<div class="banner i" style="margin-top:10px"><span class="g"><b>Demande envoyée le ${dfr(String(dm.le||'').slice(0,10))}.</b> Claude génère le plan à votre format (en général dans l'heure, si votre ordinateur est allumé). Il apparaîtra ici.</span></div>`
   :st==='À corriger'?`<div class="banner i" style="margin-top:10px"><span class="g"><b>Correction demandée :</b> ${esc(dm.commentaire||'')}</span></div>`
   :st==='Prêt'?`<div class="banner" style="margin-top:10px"><span class="g"><b>Plan généré par Claude le ${dfr(String(dm.faitLe||'').slice(0,10))}.</b> ${esc(dm.message||'Vérifiez-le ci-dessous : vous pouvez ajuster les pièces à la souris, puis l\'enregistrer.')}</span></div>`
   :st==='Impossible'?`<div class="banner" style="margin-top:10px"><span class="g"><b>Plan non généré :</b> ${esc(dm.message||'')}</span></div>`:'';
  return`<div class="card" style="margin-bottom:14px"><h3>Plan d'origine et diagnostic</h3><div class="grid g2"><div><div class="sub" style="margin-bottom:6px">Plan d'origine (photo, scan ou PDF)</div><div class="list">${P.map(li).join('')||'<div class="sub">Aucun plan d\'origine déposé.</div>'}</div>${canWrite&&assets?`<button class="ghost sm" data-plup="plan" style="margin-top:8px">Déposer le plan d'origine</button>`:''}</div>
   <div><div class="sub" style="margin-bottom:6px">Diagnostic (DPE : classes, coûts, orientation)</div><div class="list">${G.map(li).join('')||'<div class="sub">Aucun diagnostic déposé.</div>'}</div>${canWrite&&assets?`<button class="ghost sm" data-plup="diag" style="margin-top:8px">Déposer le diagnostic</button>`:''}</div></div>
   ${canWrite?`<div class="form" style="margin-top:10px"><label class="w">Précisions pour Claude (facultatif)<textarea id="plNote" style="min-height:50px" placeholder="Ex. : ne dessiner que le rez-de-chaussée, la véranda fait 12 m²…">${esc(st==='À corriger'?'':(dm.note||''))}</textarea></label></div>
   <div style="display:flex;flex-wrap:wrap;gap:8px"><button class="pri" data-plgen="1" ${P.length?'':'disabled title="Déposez d\'abord le plan d\'origine"'}>${b.plan&&(b.plan.niveaux||[]).some(l=>(l.pieces||[]).length)?'Regénérer le plan avec Claude':'Générer le plan avec Claude'}</button>${st==='Prêt'?`<button class="ghost" data-plcorr="1">Demander une correction</button>`:''}${st==='À générer'||st==='À corriger'?`<button class="ghost" data-plannul="1">Annuler la demande</button>`:''}</div>`:''}${ban}</div>`}
document.addEventListener('click',async e=>{const b=e.target.closest&&e.target.closest('[data-plup],[data-plgen],[data-plcorr],[data-plannul]');if(!b||!PL)return;e.preventDefault();e.stopPropagation();const bien=byId('biens',PL.bienId);if(!bien)return;
  if(b.dataset.plup){const diag=b.dataset.plup==='diag';const files=await pickFiles(diag?'application/pdf':'image/*,application/pdf',true);if(!files.length)return;
    for(const f of files){const ext=(f.name.split('.').pop()||'').toLowerCase();const type=f.type||({pdf:'application/pdf',jpg:'image/jpeg',jpeg:'image/jpeg',png:'image/png',webp:'image/webp',heic:'image/heic'}[ext]||'');
      try{toast('Envoi de '+f.name+'…');const r=await assets.upload(f,{type});const doc={nom:(diag?'Diagnostic – ':'Plan d\'origine – ')+f.name.replace(/\.[^.]+$/,''),categorie:diag?'Diagnostics':'Plans',source:diag?'diagPlan':'planOrigine',agent:bien.agent||defAgent(),assetId:r.id,fichier:f.name,mime:r.contentType,taille:r.sizeBytes,bienId:bien.id};
        if(diag&&/pdf/i.test(type)){const t=await pdfTextOf(f);if(t){const o=extractDiag(t);doc.extrait={dpe:o.dpe||'',ges:o.ges||'',conso:o.conso||'',emis:o.emis||'',coutMin:o.coutMin||'',coutMax:o.coutMax||'',orientation:(t.match(/[^\n]*(orient|exposition|expos[ée]|nord|sud-|sud |ouest|est\b)[^\n]*/gi)||[]).slice(0,25).join('\n').slice(0,2500)};
          if(o.dpe){PL.dpe=Object.assign({},PL.dpe||{},{on:true,classe:o.dpe,conso:o.conso||(PL.dpe||{}).conso||'',gesClasse:o.ges||(PL.dpe||{}).gesClasse||'',ges:o.emis||(PL.dpe||{}).ges||'',min:o.coutMin||(PL.dpe||{}).min||'',max:o.coutMax||(PL.dpe||{}).max||''});PLdirty=true;
            const up={};if(!bien.dpe)up.dpe=o.dpe;if(!bien.ges&&o.ges)up.ges=o.ges;if(!bien.dpeConso&&o.conso)up.dpeConso=o.conso;if(!bien.dpeGes&&o.emis)up.dpeGes=o.emis;if(!bien.coutEnergieMin&&o.coutMin)up.coutEnergieMin=o.coutMin;if(!bien.coutEnergieMax&&o.coutMax)up.coutEnergieMax=o.coutMax;if(Object.keys(up).length)await put('biens',bien.id,up,{log:false});
            toast(`DPE lu dans le diagnostic : classe ${o.dpe}${o.ges?', GES '+o.ges:''}${o.coutMin?', '+o.coutMin+' à '+o.coutMax+' €/an':''}`,6000)}}}
        await put('documents',null,doc);toast((diag?'Diagnostic':'Plan d\'origine')+' ajouté')}catch(er){toast(upErr(er))}}
    render();return}
  if(b.dataset.plgen){if(!plSrc(bien.id).length)return toast('Déposez d\'abord le plan d\'origine');if(!plDiags(bien.id).length&&!(await ask('<h2>Pas de diagnostic</h2><p>Sans diagnostic, Claude ne pourra renseigner ni l\'orientation ni le DPE (sauf s\'ils figurent sur la fiche du bien ou sur le plan d\'origine). Continuer quand même ?</p>','Continuer')))return;
    if(PLdirty&&!(await ask('<h2>Modifications non enregistrées</h2><p>Le plan généré par Claude remplacera le plan affiché. Continuer ?</p>','Continuer')))return;
    await put('biens',bien.id,{planDemande:{statut:'À générer',le:new Date().toISOString(),par:meAgent()||'',note:(($('#plNote')||{}).value||'').trim()}});toast('Demande envoyée à Claude');render();return}
  if(b.dataset.plcorr){const ok=await ask('<h2>Demander une correction</h2><div class="form"><label class="w">Que faut-il corriger ?<textarea id="plCorr" style="min-height:90px" placeholder="Ex. : la cuisine est à gauche du séjour, ajouter le cellier, le nord est en bas…"></textarea></label></div>','Envoyer à Claude');const c=(window.__plCorr||'').trim();if(!ok||!c)return;
    await put('biens',bien.id,{planDemande:Object.assign({},bien.planDemande||{},{statut:'À corriger',commentaire:c,le:new Date().toISOString(),par:meAgent()||''})});toast('Correction demandée');render();return}
  if(b.dataset.plannul){await put('biens',bien.id,{planDemande:Object.assign({},bien.planDemande||{},{statut:'Annulée'})});render();return}},true);
document.addEventListener('click',e=>{const b=e.target.closest('#mbox [data-m="1"]');const t=document.getElementById('plCorr');if(b&&t)window.__plCorr=t.value},true);
/* utilisé par la tâche automatique de Claude */
window.plDemandes=()=>S.biens.filter(b=>b.planDemande&&['À générer','À corriger'].includes(b.planDemande.statut)).map(b=>({id:b.id,bien:[b.type,b.pieces?b.pieces+' pièces':'',b.surface?b.surface+' m²':'',b.ville].filter(Boolean).join(' · '),demande:b.planDemande}));
window.plSources=id=>{const b=byId('biens',id);if(!b)return null;return{bien:{type:b.type,surface:b.surface,pieces:b.pieces,chambres:b.chambres,terrain:b.terrain,ville:b.ville,adresse:adrBien(id),dpe:b.dpe,ges:b.ges,dpeConso:b.dpeConso,dpeGes:b.dpeGes,coutMin:b.coutEnergieMin,coutMax:b.coutEnergieMax},
  demande:b.planDemande||null,plans:plSrc(id).map(d=>({nom:d.nom,mime:d.mime,url:photoUrl(d.assetId)})),diags:plDiags(id).map(d=>({nom:d.nom,mime:d.mime,url:photoUrl(d.assetId),extrait:d.extrait||null})),planActuel:b.plan||null}};
window.plDiagTexte=async(id,max=20000)=>{let out='';for(const d of plDiags(id)){try{const bl=await (await fetch(photoUrl(d.assetId))).blob();out+='=== '+(d.nom||'')+' ===\n'+(await pdfTextOf(new File([bl],'d.pdf',{type:'application/pdf'})))+'\n'}catch(_){}}return out.slice(0,max)};
window.plAppliquer=async(id,j,message)=>{const b=byId('biens',id);if(!b)throw new Error('bien introuvable');const base=plFromBien(Object.assign({},b,{plan:null}));
  const P={niveaux:(j.niveaux||[]).map(l=>({nom:l.nom||'',pieces:(l.pieces||[]).map(r=>({nom:r.nom||'',surf:n(r.surf)||'',x:n(r.x),y:n(r.y),w:n(r.w),h:n(r.h),t:['p','c','a'].includes(r.t)?r.t:'p'})),portes:(l.portes||[]).map(q=>({x:n(q.x),y:n(q.y),l:n(q.l)||0.9,o:['b','h','g','d'].includes(q.o)?q.o:'b'}))})),
    nord:j.nord!==false,nordAngle:n(j.nordAngle)||0,dpe:Object.assign({},(b.plan&&b.plan.dpe)||base.dpe,j.dpe||{}),maj:today(),parClaude:true};
  if(P.dpe.classe)P.dpe.on=true;await put('biens',id,{plan:P},{log:false});
  try{const c=document.createElement('canvas');c.width=PLW;c.height=PLH;drawPlan(c.getContext('2d'),Object.assign({bienId:id},P),{});const bl=await new Promise(r=>c.toBlob(r,'image/png'));const fn='Plan '+(adrBien(id)||lbl('biens',id)).replace(/[\\/:*?"<>|,]+/g,' ').replace(/\s+/g,' ').trim()+'.png';
    const r=await assets.upload(new File([bl],fn,{type:'image/png'}),{type:'image/png'});await put('documents',null,{nom:fn.replace(/\.png$/,''),categorie:'Plans',source:'planGenere',agent:b.agent||defAgent(),assetId:r.id,fichier:fn,mime:'image/png',taille:bl.size,bienId:id},{log:false})}catch(_){}
  await put('biens',id,{planDemande:Object.assign({},b.planDemande||{},{statut:'Prêt',faitLe:new Date().toISOString(),message:message||''})},{log:false});
  if(PL&&PL.bienId===id){PL=plFromBien(byId('biens',id));PLdirty=false;if(page()==='plans')render()}return true};
window.plImpossible=async(id,message)=>{const b=byId('biens',id);await put('biens',id,{planDemande:Object.assign({},b.planDemande||{},{statut:'Impossible',faitLe:new Date().toISOString(),message})},{log:false});return true};
const PLC={navy:'#232D52',peri:'#7B8FC6',light:'#EEF0F6',line:'#E3E6EE'};
const PLW=2339,PLH=1654;
let PL=null,PLsel={n:0,i:-1},PLdirty=false;
const plTypes=[['p','Pièce'],['c','Comble'],['a','Annexe']];
function plFromBien(b){const p=b&&b.plan?JSON.parse(JSON.stringify(b.plan)):null;
  const d={on:!!(b&&b.dpe),classe:(b&&b.dpe)||'',conso:(b&&b.dpeConso)||'',gesClasse:(b&&b.ges)||'',ges:(b&&b.dpeGes)||'',min:(b&&b.coutEnergieMin)||'',max:(b&&b.coutEnergieMax)||''};
  return p?Object.assign({dpe:d,nord:true},p,{bienId:b.id}):{bienId:b?b.id:'',nord:true,niveaux:[{nom:'Rez-de-chaussée',pieces:[],portes:[]}],dpe:d}}
const m2=v=>(Math.round(n(v)*100)/100).toLocaleString('fr-FR',{minimumFractionDigits:2,maximumFractionDigits:2})+' m²';
function plSegs(R){/* murs : renvoie segments extérieurs et intérieurs */
  const P=R.filter(r=>r.t==='p'&&n(r.w)>0&&n(r.h)>0);const ext=[],int=[];const eps=1e-6;
  const sub=(a,b,cuts)=>{let S=[[a,b]];for(const[c,d]of cuts){const N=[];for(const[x,y]of S){if(d<=x+eps||c>=y-eps){N.push([x,y]);continue}if(c>x+eps)N.push([x,c]);if(d<y-eps)N.push([d,y])}S=N}return S};
  P.forEach((r,i)=>{const x1=n(r.x),y1=n(r.y),x2=x1+n(r.w),y2=y1+n(r.h);
    const E=[['h',y1,x1,x2,-1],['h',y2,x1,x2,1],['v',x1,y1,y2,-1],['v',x2,y1,y2,1]];
    for(const[o,k,a,b,side]of E){const cuts=[];P.forEach((q,j)=>{if(j===i)return;const qx1=n(q.x),qy1=n(q.y),qx2=qx1+n(q.w),qy2=qy1+n(q.h);
        if(o==='h'){const qe=side<0?qy2:qy1;if(Math.abs(qe-k)<0.02)cuts.push([Math.max(a,qx1),Math.min(b,qx2)])}else{const qe=side<0?qx2:qx1;if(Math.abs(qe-k)<0.02)cuts.push([Math.max(a,qy1),Math.min(b,qy2)])}});
      const cl=cuts.filter(([c,d])=>d>c+eps);sub(a,b,cl).forEach(([c,d])=>ext.push([o,k,c,d]));cl.forEach(([c,d])=>{if(side>0||true)int.push([o,k,c,d])})}});
  return{ext,int}}
function plWrap(ctx,t,w){const W=String(t).split(/\s+/);const L=[];let c='';for(const x of W){const s=c?c+' '+x:x;if(ctx.measureText(s).width>w&&c){L.push(c);c=x}else c=s}if(c)L.push(c);return L}
function drawPlan(ctx,P,opt={}){
  ctx.save();ctx.fillStyle='#fff';ctx.fillRect(0,0,PLW,PLH);
  const F='Poppins, Montserrat, sans-serif';const lv=(P.niveaux||[]).filter(l=>(l.pieces||[]).some(r=>n(r.w)>0&&n(r.h)>0));
  const bb=l=>{const R=l.pieces.filter(r=>n(r.w)>0&&n(r.h)>0);const x1=Math.min(...R.map(r=>n(r.x))),y1=Math.min(...R.map(r=>n(r.y))),x2=Math.max(...R.map(r=>n(r.x)+n(r.w))),y2=Math.max(...R.map(r=>n(r.y)+n(r.h)));return{x1,y1,x2,y2,w:x2-x1,h:y2-y1}};
  const B=lv.map(bb);const gapM=2.2;const totW=B.reduce((s2,b)=>s2+b.w,0)+gapM*Math.max(0,B.length-1);const maxH=Math.max(1,...B.map(b=>b.h));
  const dpeOn=P.dpe&&P.dpe.on&&P.dpe.classe;const fit=(aw,ah)=>Math.min(170,totW?aw/totW:170,ah/maxH);
  const s=dpeOn?Math.max(fit(PLW-140,PLH-190-860),fit(PLW-140-680,PLH-190-180)):fit(PLW-140,PLH-190-180);const geo=[];let ox=70;
  lv.forEach((l,k)=>{const b=B[k];const o0=ox;const X=v=>o0+(v-b.x1)*s,Y=v=>190+(v-b.y1)*s;geo.push({l,X,Y,b,s,ni:P.niveaux.indexOf(l)});
    const R=l.pieces;
    R.filter(r=>r.t==='c'&&n(r.w)>0).forEach(r=>{ctx.fillStyle=PLC.light;ctx.fillRect(X(n(r.x)),Y(n(r.y)),n(r.w)*s,n(r.h)*s)});
    R.filter(r=>r.t==='c'&&n(r.w)>0).forEach(r=>{ctx.setLineDash([16,9]);ctx.lineWidth=4;ctx.strokeStyle=PLC.peri;const x1=X(n(r.x)),y1=Y(n(r.y)),x2=x1+n(r.w)*s,y2=y1+n(r.h)*s;
      [[x1,y1,x2,y1],[x1,y2,x2,y2],[x1,y1,x1,y2],[x2,y1,x2,y2]].forEach(([a,b2,c2,d2])=>{ctx.lineDashOffset=-(a===c2?b2:a);ctx.beginPath();ctx.moveTo(a,b2);ctx.lineTo(c2,d2);ctx.stroke()});ctx.setLineDash([]);ctx.lineDashOffset=0});
    R.filter(r=>r.t==='a'&&n(r.w)>0).forEach(r=>{const T=18;ctx.fillStyle=PLC.light;ctx.fillRect(X(n(r.x)),Y(n(r.y)),n(r.w)*s,n(r.h)*s);ctx.lineWidth=T;ctx.strokeStyle=PLC.navy;ctx.strokeRect(X(n(r.x))-T/2,Y(n(r.y))-T/2,n(r.w)*s+T,n(r.h)*s+T)});
    const{ext,int}=plSegs(R);ctx.strokeStyle=PLC.navy;ctx.lineCap='square';
    ctx.lineWidth=7;int.forEach(([o,k2,a,c])=>{ctx.beginPath();if(o==='h'){ctx.moveTo(X(a),Y(k2));ctx.lineTo(X(c),Y(k2))}else{ctx.moveTo(X(k2),Y(a));ctx.lineTo(X(k2),Y(c))}ctx.stroke()});
    ctx.lineWidth=22;ext.forEach(([o,k2,a,c])=>{ctx.beginPath();if(o==='h'){ctx.moveTo(X(a),Y(k2));ctx.lineTo(X(c),Y(k2))}else{ctx.moveTo(X(k2),Y(a));ctx.lineTo(X(k2),Y(c))}ctx.stroke()});ctx.lineCap='butt';
    (l.portes||[]).forEach(d=>{const L=n(d.l)*s;if(!L)return;const x=X(n(d.x)),y=Y(n(d.y));ctx.save();
      if(d.o==='h'){ctx.translate(x+L,y);ctx.rotate(Math.PI)}else if(d.o==='g'){ctx.translate(x,y);ctx.rotate(Math.PI/2)}else if(d.o==='d'){ctx.translate(x,y+L);ctx.rotate(-Math.PI/2)}else ctx.translate(x,y);
      ctx.fillStyle='#fff';ctx.fillRect(2,-16,L-4,32);ctx.strokeStyle=PLC.navy;ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(L,0);ctx.lineTo(L,-L);ctx.stroke();ctx.lineWidth=3;ctx.beginPath();ctx.arc(L,0,L,Math.PI,1.5*Math.PI);ctx.stroke();ctx.restore()});
    R.filter(r=>n(r.w)>0).forEach(r=>{const w=n(r.w)*s,h=n(r.h)*s,cx=X(n(r.x))+w/2,cy=Y(n(r.y))+h/2;const big=r.t!=='a';
      let f=Math.max(r.t==='a'?26:20,Math.min(r.t==='c'?46:44,w/(r.t==='a'?4:6.5)));ctx.font=`700 ${f}px ${F}`;let L=plWrap(ctx,r.nom||'',w*0.8);
      while(L.length>1&&f>18&&L.length*f*1.05>h*0.6){f-=2;ctx.font=`700 ${f}px ${F}`;L=plWrap(ctx,r.nom||'',w*0.8)}
      let sf=Math.max(r.t==='a'?20:18,f*0.68);ctx.font=`400 ${sf}px ${F}`;while(sf>12&&ctx.measureText('00,00 m²').width>w*0.9){sf-=1;ctx.font=`400 ${sf}px ${F}`}ctx.font=`700 ${f}px ${F}`;const surf=r.t!=='c'&&n(r.surf)?m2(r.surf):'';const tot=L.length*f*1.02+(surf?sf*1.6:0);let yy=cy-tot/2+f*0.82;
      ctx.textAlign='center';ctx.fillStyle=PLC.navy;L.forEach(t=>{ctx.fillText(t,cx,yy);yy+=f*1.02});
      if(surf){ctx.font=`400 ${sf}px ${F}`;ctx.fillStyle=PLC.peri;ctx.fillText(surf,cx,yy+sf*0.35)}});
    if(l.nom){ctx.font=`700 ${lv.length>2?64:84}px ${F}`;ctx.fillStyle=PLC.navy;const R2=R.filter(r=>r.t!=='a'&&n(r.w)>0);const bx=R2.length?Math.min(...R2.map(r=>n(r.x))):b.x1,bw=R2.length?Math.max(...R2.map(r=>n(r.x)+n(r.w)))-bx:b.w;
      const tw=ctx.measureText(l.nom).width;ctx.textAlign='left';ctx.fillText(l.nom,Math.max(70,X(bx)+(bw*s-tw)/2),Y(b.y2)+120)}
    ox+=b.w*s+gapM*s});
  if(P.nord!==false){const cx=PLW-240,cy=160;const A=(n(P.nordAngle)||0)*Math.PI/180;const rot=(x,y)=>[cx+x*Math.cos(A)-y*Math.sin(A),cy+x*Math.sin(A)+y*Math.cos(A)];ctx.strokeStyle=PLC.navy;ctx.lineWidth=5;ctx.fillStyle='#fff';ctx.beginPath();
    const pts=[[0,-66],[9,-9],[66,0],[9,9],[0,66],[-9,9],[-66,0],[-9,-9]];pts.forEach(([x,y],i)=>{const[X2,Y2]=rot(x,y);i?ctx.lineTo(X2,Y2):ctx.moveTo(X2,Y2)});ctx.closePath();ctx.fill();ctx.stroke();
    ctx.strokeStyle=PLC.peri;ctx.lineWidth=3;[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b2])=>{ctx.beginPath();ctx.moveTo(...rot(a*14,b2*30));ctx.lineTo(...rot(a*30,b2*30));ctx.lineTo(...rot(a*30,b2*14));ctx.stroke()});
    ctx.font=`700 40px ${F}`;ctx.textAlign='center';const lt=(t,x,y,c)=>{const[X2,Y2]=rot(x,y);ctx.fillStyle=c;ctx.fillText(t,X2,Y2+14)};lt('N',0,-100,PLC.navy);lt('S',0,100,PLC.peri);lt('E',100,0,PLC.peri);lt('O',-100,0,PLC.peri)}
  if(dpeOn){const d=P.dpe;const bx=PLW-700,by=PLH-665,bw=578,bh=600;ctx.fillStyle='#fff';ctx.strokeStyle=PLC.line;ctx.lineWidth=3;ctx.beginPath();ctx.roundRect?ctx.roundRect(bx,by,bw,bh,34):ctx.rect(bx,by,bw,bh);ctx.fill();ctx.stroke();
    ctx.textAlign='left';ctx.fillStyle=PLC.navy;ctx.font=`400 40px ${F}`;ctx.fillText('Performance énergétique',bx+40,by+72);
    const LET='ABCDEFG';for(let i=0;i<7;i++){const y=by+112+i*47.5,w=103+i*24.5,on=LET[i]===String(d.classe).toUpperCase();
      ctx.beginPath();ctx.moveTo(bx+40,y);ctx.lineTo(bx+40+w-20,y);ctx.lineTo(bx+40+w,y+19);ctx.lineTo(bx+40+w-20,y+38);ctx.lineTo(bx+40,y+38);ctx.closePath();
      if(on){ctx.fillStyle=PLC.peri;ctx.fill()}else{ctx.strokeStyle=PLC.peri;ctx.lineWidth=2.5;ctx.stroke()}ctx.fillStyle=on?'#fff':PLC.peri;ctx.font=`400 21px ${F}`;ctx.fillText(LET[i],bx+54,y+27);
      const g=LET[i]===String(d.gesClasse).toUpperCase(),gw=76+i*25;ctx.beginPath();ctx.roundRect?ctx.roundRect(bx+320,y,gw,38,19):ctx.rect(bx+320,y,gw,38);
      if(g){ctx.fillStyle=PLC.navy;ctx.fill()}else{ctx.strokeStyle=PLC.navy;ctx.lineWidth=2.5;ctx.stroke()}ctx.fillStyle=g?'#fff':PLC.navy;ctx.fillText(LET[i],bx+337,y+27)}
    const yb=by+485;if(d.conso){ctx.fillStyle=PLC.peri;ctx.font=`400 30px ${F}`;const t='DPE : '+d.conso;ctx.fillText(t,bx+40,yb);const tw=ctx.measureText(t).width;ctx.font=`400 17px ${F}`;ctx.fillText(' kWh/m².an',bx+40+tw+4,yb)}
    if(d.ges){ctx.fillStyle=PLC.navy;ctx.font=`400 30px ${F}`;const t='GES : '+d.ges;ctx.fillText(t,bx+320,yb);const tw=ctx.measureText(t).width;ctx.font=`400 17px ${F}`;ctx.fillText(' kgCO₂/m².an',bx+320+tw+4,yb)}
    if(n(d.min)&&n(d.max)){let x=bx+40;const yc=by+555;const seg=(t,f,w,c)=>{ctx.font=`${w} ${f}px ${F}`;ctx.fillStyle=c;ctx.fillText(t,x,yc);x+=ctx.measureText(t).width+8};
      seg('entre',22,400,PLC.peri);seg(nf.format(n(d.min))+' €',46,700,PLC.navy);seg('et',22,400,PLC.peri);seg(nf.format(n(d.max))+' €',46,700,PLC.navy);seg('par an',22,400,PLC.peri)}}
  if(opt.sel){const g=geo.find(g=>g.ni===opt.sel.n);const r=g&&g.l.pieces[opt.sel.i];if(r&&n(r.w)){ctx.setLineDash([10,8]);ctx.strokeStyle='#e8833a';ctx.lineWidth=4;ctx.strokeRect(g.X(n(r.x))-6,g.Y(n(r.y))-6,n(r.w)*g.s+12,n(r.h)*g.s+12);ctx.setLineDash([]);ctx.fillStyle='#e8833a';ctx.fillRect(g.X(n(r.x)+n(r.w))-10,g.Y(n(r.y)+n(r.h))-10,20,20)}}
  ctx.restore();return geo}
function vPlans(){
  const B=S.biens.filter(mine).sort((a,b)=>String(lbl('biens',a.id)).localeCompare(lbl('biens',b.id)));
  if(PL&&!byId('biens',PL.bienId))PL=null;
  if(PL&&!PLdirty){const bb=byId('biens',PL.bienId);const k=bb&&bb.planDemande&&bb.planDemande.faitLe;if(k&&k!==PL._fait){PL=plFromBien(bb);PL._fait=k}}
  const opts=`<option value="">Choisir un bien…</option>`+B.map(b=>`<option value="${esc(b.id)}" ${PL&&PL.bienId===b.id?'selected':''}>${b.plan?'✓ ':''}${esc([b.type,b.surface?b.surface+' m²':'',b.ville].filter(Boolean).join(' · '))} – ${esc(adrBien(b.id)||'')}</option>`).join('');
  let h=pageHead('Plans','Plans 2D au style La Cabane, à partir du plan d\'origine et du DPE. Déplacez les pièces à la souris, réglez les cotes à droite.',`<select id="plBien" style="max-width:420px">${opts}</select>`);
  if(!PL)return h+`<div class="card"><p class="sub" style="margin:0">Choisissez un bien. Le DPE est repris automatiquement de la fiche du bien ; déposez ensuite le plan d'origine et le diagnostic : Claude génère le plan à votre format.</p></div>`;
  const L=PL.niveaux[PLsel.n]||PL.niveaux[0];const d=PL.dpe||{};
  const inp=(k,v,w,t='number',st='')=>`<input data-pl="${k}" type="${t}" ${t==='number'?'step="0.01"':''} value="${esc(v==null?'':v)}" style="width:${w}px;${st}">`;
  const rows=(L.pieces||[]).map((r,i)=>`<tr class="${PLsel.i===i?'plsel':''}" data-plrow="${i}"><td>${inp('p|'+i+'|nom',r.nom,120,'text')}</td><td>${inp('p|'+i+'|surf',r.surf,58)}</td><td>${inp('p|'+i+'|w',r.w,52)}</td><td>${inp('p|'+i+'|h',r.h,52)}</td><td>${inp('p|'+i+'|x',r.x,52)}</td><td>${inp('p|'+i+'|y',r.y,52)}</td><td><select data-pl="p|${i}|t" style="width:92px">${plTypes.map(([k,l])=>`<option value="${k}" ${r.t===k?'selected':''}>${l}</option>`).join('')}</select></td><td><button class="ghost sm" data-pldel="p|${i}" aria-label="Supprimer">✕</button></td></tr>`).join('');
  const doors=(L.portes||[]).map((p,i)=>`<tr><td>${inp('d|'+i+'|x',p.x,62)}</td><td>${inp('d|'+i+'|y',p.y,62)}</td><td>${inp('d|'+i+'|l',p.l,62)}</td><td><select data-pl="d|${i}|o">${[['b','Mur du bas'],['h','Mur du haut'],['g','Mur de gauche'],['d','Mur de droite']].map(([k,l])=>`<option value="${k}" ${p.o===k?'selected':''}>${l}</option>`).join('')}</select></td><td><button class="ghost sm" data-pldel="d|${i}">✕</button></td></tr>`).join('');
  const sel=(k,v,L2)=>`<select data-pl="${k}">${L2.map(x=>`<option ${String(v)===x?'selected':''}>${x}</option>`).join('')}</select>`;
  h+=plSourcesCard(byId('biens',PL.bienId));
  h+=`<div class="plgrid"><div class="card plprev"><canvas id="plCan" width="${PLW}" height="${PLH}"></canvas><div class="sub" style="margin-top:6px">Glisser une pièce pour la déplacer · coin orange pour la redimensionner · cotes en mètres.${PLdirty?' <b style="color:#c0392b">Modifications non enregistrées.</b>':''}</div>
   <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px">${canWrite?`<button class="pri" data-plact="save">Enregistrer le plan</button>`:''}<button class="ghost" data-plact="png">Télécharger (PNG)</button>${canWrite&&assets?`<button class="ghost" data-plact="doc">Ajouter aux documents du bien</button>`:''}</div></div>
   <div class="card plside"><h3>Niveaux</h3><div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px">${PL.niveaux.map((l,k)=>`<button class="${k===PLsel.n?'pri':'ghost'} sm" data-plniv="${k}">${esc(l.nom||'Niveau '+(k+1))}</button>`).join('')}<button class="ghost sm" data-plact="addniv">+ Niveau</button></div>
   <label class="sub">Nom du niveau ${inp('niv|nom',L.nom,220,'text')}</label> ${PL.niveaux.length>1?`<button class="ghost sm" data-plact="delniv">Supprimer ce niveau</button>`:''}
   <h3 style="margin-top:14px">Pièces</h3><div class="scroll"><table class="pltab"><thead><tr><th>Nom</th><th>m²</th><th>Larg.</th><th>Prof.</th><th>x</th><th>y</th><th>Type</th><th></th></tr></thead><tbody>${rows}</tbody></table></div>
   <div style="display:flex;gap:8px;margin-top:8px"><button class="ghost sm" data-plact="addp">+ Pièce</button><button class="ghost sm" data-plact="auto">Disposition automatique</button></div>
   <h3 style="margin-top:14px">Portes</h3>${doors?`<div class="scroll"><table class="pltab"><thead><tr><th>x</th><th>y</th><th>Largeur</th><th>Position</th><th></th></tr></thead><tbody>${doors}</tbody></table></div>`:''}<button class="ghost sm" data-plact="addd" style="margin-top:6px">+ Porte d'entrée</button>
   <h3 style="margin-top:14px">Performance énergétique</h3><label><input type="checkbox" data-pl="dpe|on" ${d.on?'checked':''}> Afficher l'encadré DPE</label>
   <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:6px"><label class="sub">Classe DPE ${sel('dpe|classe',d.classe,['','A','B','C','D','E','F','G'])}</label><label class="sub">kWh/m².an ${inp('dpe|conso',d.conso,80)}</label><label class="sub">Classe GES ${sel('dpe|gesClasse',d.gesClasse,['','A','B','C','D','E','F','G'])}</label><label class="sub">kgCO₂/m².an ${inp('dpe|ges',d.ges,80)}</label><label class="sub">Coût min (€) ${inp('dpe|min',d.min,90)}</label><label class="sub">Coût max (€) ${inp('dpe|max',d.max,90)}</label></div>
   <button class="ghost sm" data-plact="dpebien" style="margin-top:6px">Reprendre le DPE de la fiche du bien</button> <label style="margin-left:8px"><input type="checkbox" data-pl="nord" ${PL.nord!==false?'checked':''}> Rose des vents</label> <label class="sub" style="margin-left:8px">Nord orienté à ${inp('nordA',PL.nordAngle||0,64)} ° <span title="0 = nord en haut, 90 = nord à droite, 180 = nord en bas, 270 = nord à gauche">ⓘ</span></label></div></div>`;
  return h}
let plGeo=[];
function plDraw(){const c=$('#plCan');if(!c||!PL)return;plGeo=drawPlan(c.getContext('2d'),PL,{sel:PLsel})}
function planMount(){if(!PL)return;if(document.fonts&&document.fonts.load){Promise.all([document.fonts.load('700 40px Poppins'),document.fonts.load('400 40px Poppins')]).then(plDraw,plDraw)}plDraw();
  const c=$('#plCan');if(!c)return;c.addEventListener('mousedown',plDown);c.addEventListener('touchstart',plDown,{passive:false});c.addEventListener('touchmove',plMove,{passive:false});c.addEventListener('touchend',plUp)}
let plDrag=null;
const plPt=e=>{const c=$('#plCan');const r=c.getBoundingClientRect();const t=e.touches?e.touches[0]:e;return{x:(t.clientX-r.left)*PLW/r.width,y:(t.clientY-r.top)*PLH/r.height}};
function plDown(e){const p=plPt(e);for(const g of plGeo.slice().reverse()){const R=g.l.pieces;for(let i=R.length-1;i>=0;i--){const r=R[i];if(!n(r.w))continue;const x1=g.X(n(r.x)),y1=g.Y(n(r.y)),x2=x1+n(r.w)*g.s,y2=y1+n(r.h)*g.s;
  const corner=Math.abs(p.x-x2)<26&&Math.abs(p.y-y2)<26;if(corner||(p.x>=x1&&p.x<=x2&&p.y>=y1&&p.y<=y2)){PLsel={n:g.ni,i};plDrag={g,r,p,o:{x:n(r.x),y:n(r.y),w:n(r.w),h:n(r.h)},rs:corner,moved:false};e.preventDefault();plDraw();plHi();return}}}}
function plMove(e){if(!plDrag)return;e.preventDefault();const p=plPt(e);const dx=(p.x-plDrag.p.x)/plDrag.g.s,dy=(p.y-plDrag.p.y)/plDrag.g.s;const sn=v=>Math.round(v*20)/20;plDrag.moved=true;
  if(plDrag.rs){plDrag.r.w=Math.max(0.5,sn(plDrag.o.w+dx));plDrag.r.h=Math.max(0.5,sn(plDrag.o.h+dy))}else{plDrag.r.x=sn(plDrag.o.x+dx);plDrag.r.y=sn(plDrag.o.y+dy)}
  const c=$('#plCan');if(c)drawPlan(c.getContext('2d'),PL,{sel:PLsel})}
function plUp(){if(!plDrag)return;const m=plDrag.moved;plDrag=null;if(m){PLdirty=true;render()}}
window.addEventListener('mousemove',plMove);window.addEventListener('mouseup',plUp);
function plHi(){document.querySelectorAll('[data-plrow]').forEach(tr=>tr.classList.toggle('plsel',PLsel.n===PL.niveaux.indexOf(PL.niveaux[PLsel.n])&&+tr.dataset.plrow===PLsel.i))}
function plAuto(L){const R=L.pieces.filter(r=>r.t!=='a');R.forEach(r=>{if(!n(r.w)||!n(r.h)){const sd=Math.sqrt(n(r.surf)||9);r.w=Math.round(sd*20)/20;r.h=Math.round(sd*20)/20}});
  const tot=R.reduce((s,r)=>s+n(r.w)*n(r.h),0);const maxW=Math.max(4,Math.sqrt(tot)*1.25);let x=0,y=0,rowH=0;
  R.sort((a,b)=>n(b.surf)-n(a.surf)).forEach(r=>{if(x>0&&x+n(r.w)>maxW+0.01){x=0;y+=rowH;rowH=0}r.x=Math.round(x*100)/100;r.y=Math.round(y*100)/100;x+=n(r.w);rowH=Math.max(rowH,n(r.h))});
  let ax=maxW+1;L.pieces.filter(r=>r.t==='a').forEach(r=>{if(!n(r.w)){const sd=Math.sqrt(n(r.surf)||4);r.w=r.h=Math.round(sd*20)/20}r.x=ax;r.y=y+rowH+0.5;ax+=n(r.w)+0.8})}
function plPrompt(){const b=byId('biens',PL.bienId)||{};
  return`Je joins le plan d'origine d'un bien (${[b.type,b.surface?b.surface+' m²':'',b.ville].filter(Boolean).join(', ')}). Transforme-le en JSON pour mon outil de plans, sans aucun texte autour, au format :
{"niveaux":[{"nom":"Rez-de-chaussée","pieces":[{"nom":"Pièce de vie","surf":17.31,"x":0,"y":3.6,"w":4.8,"h":3.6,"t":"p"}],"portes":[{"x":2.3,"y":7.2,"l":0.9,"o":"b"}]}]}
Règles : coordonnées et dimensions en mètres, origine en haut à gauche du niveau, x vers la droite, y vers le bas ; chaque pièce est un rectangle (découpe les pièces en L en rectangles, ou approxime) ; les pièces qui se touchent doivent avoir exactement les mêmes coordonnées de mur ; "surf" = surface indiquée sur le plan (sinon w×h) ; "t" = "p" pour une pièce, "c" pour un comble ou une surface non aménagée (tracé en pointillés), "a" pour une annexe séparée (abri, garage, cave) ; un niveau par étage ; portes : seulement la porte d'entrée, "o" = mur du bas "b", du haut "h", de gauche "g" ou de droite "d", x/y = début de l'ouverture sur ce mur, "l" = largeur.`}
document.addEventListener('change',async e=>{const t=e.target;if(t.id==='plBien'){if(PLdirty&&PL&&!(await ask('<h2>Changer de bien ?</h2><p>Les modifications du plan en cours ne sont pas enregistrées.</p>','Abandonner les modifications',true))){t.value=PL.bienId;return}const b=byId('biens',t.value);PL=b?plFromBien(b):null;PLsel={n:0,i:-1};PLdirty=false;render()}});
document.addEventListener('input',e=>{const t=e.target;const k=t.dataset&&t.dataset.pl;if(!k||!PL)return;const L=PL.niveaux[PLsel.n];const P=k.split('|');let v=t.type==='checkbox'?t.checked:t.value;
  if(t.type==='number')v=t.value===''?'':parseFloat(t.value);
  if(P[0]==='p'){const r=L.pieces[+P[1]];r[P[2]]=v;if(P[2]==='surf'&&n(v)&&!n(r.w)){const sd=Math.round(Math.sqrt(n(v))*20)/20;r.w=sd;r.h=sd}}
  else if(P[0]==='d')L.portes[+P[1]][P[2]]=v;else if(P[0]==='niv')L.nom=v;else if(P[0]==='dpe')PL.dpe[P[1]]=v;else if(P[0]==='nord')PL.nord=v;else if(P[0]==='nordA')PL.nordAngle=n(v)||0;
  PLdirty=true;plDraw();if(t.tagName==='SELECT'||t.type==='checkbox'||P[0]==='niv')render()});
document.addEventListener('click',async e=>{const o=e.target.closest('[data-plopen]');if(o){const bb2=byId('biens',o.dataset.plopen);if(bb2){PL=plFromBien(bb2);PLsel={n:0,i:-1};PLdirty=false;try{closeRec()}catch(_){}location.hash='#plans'}return}
  const b=e.target.closest('[data-plact],[data-plniv],[data-pldel],[data-plrow]');if(!b||!PL)return;
  if(b.dataset.plrow!=null&&!b.dataset.plact){if(e.target.closest('input,select,button'))return;PLsel={n:PLsel.n,i:+b.dataset.plrow};plDraw();plHi();return}
  e.preventDefault();const L=PL.niveaux[PLsel.n];
  if(b.dataset.plniv!=null){PLsel={n:+b.dataset.plniv,i:-1};render();return}
  if(b.dataset.pldel){const[t,i]=b.dataset.pldel.split('|');(t==='p'?L.pieces:L.portes).splice(+i,1);PLsel.i=-1;PLdirty=true;render();return}
  const a=b.dataset.plact;const bien=byId('biens',PL.bienId);
  if(a==='addniv'){PL.niveaux.push({nom:PL.niveaux.length===1?'Étage':'Niveau '+(PL.niveaux.length+1),pieces:[],portes:[]});PLsel={n:PL.niveaux.length-1,i:-1};PLdirty=true;render();return}
  if(a==='delniv'){if(!(await ask('<h2>Supprimer ce niveau ?</h2><p>Ses pièces seront retirées du plan.</p>','Supprimer',true)))return;PL.niveaux.splice(PLsel.n,1);PLsel={n:0,i:-1};PLdirty=true;render();return}
  if(a==='addp'){const y=Math.max(0,...L.pieces.map(r=>n(r.y)+n(r.h)));L.pieces.push({nom:'Pièce',surf:9,x:0,y:Math.round(y*100)/100,w:3,h:3,t:'p'});PLsel.i=L.pieces.length-1;PLdirty=true;render();return}
  if(a==='addd'){(L.portes=L.portes||[]).push({x:1,y:Math.max(0,...L.pieces.filter(r=>r.t==='p').map(r=>n(r.y)+n(r.h))),l:0.9,o:'b'});PLdirty=true;render();return}
  if(a==='auto'){if(L.pieces.some(r=>n(r.x)||n(r.y))&&!(await ask('<h2>Disposition automatique</h2><p>Les pièces de ce niveau seront replacées automatiquement.</p>','Réorganiser')))return;plAuto(L);PLdirty=true;render();return}
  if(a==='dpebien'){PL.dpe=plFromBien(Object.assign({},bien,{plan:null})).dpe;PLdirty=true;render();return}
  if(a==='save'){await put('biens',PL.bienId,{plan:{niveaux:PL.niveaux,dpe:PL.dpe,nord:PL.nord,nordAngle:PL.nordAngle||0,maj:today()}});PLdirty=false;toast('Plan enregistré');render();return}
  const png=()=>new Promise(r=>{const c=document.createElement('canvas');c.width=PLW;c.height=PLH;drawPlan(c.getContext('2d'),PL,{});c.toBlob(r,'image/png')});
  const fn=()=>'Plan '+(adrBien(PL.bienId)||lbl('biens',PL.bienId)).replace(/[\\/:*?"<>|,]+/g,' ').replace(/\s+/g,' ').trim()+'.png';
  if(a==='png'){await saveFile(fn(),await png());return}
  if(a==='doc'){try{const bl=await png();const f=new File([bl],fn(),{type:'image/png'});const r=await assets.upload(f,{type:'image/png'});await put('documents',null,{nom:fn().replace(/\.png$/,''),categorie:'Plans',agent:(bien&&bien.agent)||defAgent(),assetId:r.id,fichier:f.name,mime:r.contentType,taille:r.sizeBytes,bienId:PL.bienId},{log:false});toast('Plan ajouté aux documents du bien')}catch(er){toast(upErr(er))}return}
  if(a==='claude'){try{await navigator.clipboard.writeText(plPrompt())}catch(_){}window.open('https://claude.ai/new?q='+encodeURIComponent(plPrompt()),'_blank','noopener');toast('Ajoutez le plan d\'origine dans Claude, puis collez le résultat ici');return}
  if(a==='import'){const txt=prompt('Collez ici le JSON renvoyé par Claude :');if(!txt)return;try{const j=JSON.parse(txt.slice(txt.indexOf('{'),txt.lastIndexOf('}')+1));if(!Array.isArray(j.niveaux))throw 0;
      PL.niveaux=j.niveaux.map(l=>({nom:l.nom||'',pieces:(l.pieces||[]).map(r=>({nom:r.nom||'',surf:n(r.surf)||'',x:n(r.x),y:n(r.y),w:n(r.w),h:n(r.h),t:['p','c','a'].includes(r.t)?r.t:'p'})),portes:(l.portes||[]).map(p=>({x:n(p.x),y:n(p.y),l:n(p.l)||0.9,o:p.o||'b'}))}));PLsel={n:0,i:-1};PLdirty=true;render();toast('Plan importé : vérifiez puis enregistrez')}catch(_){toast('Format non reconnu')}return}});

/* ---------- cadastre ---------- */
const CAD_API='https://apicarto.ign.fr/api/cadastre/parcelle';
function cadRef(c){return c?`Section ${c.section} n° ${String(+c.numero)}`+(c.prefixe&&c.prefixe!=='000'?` (préfixe ${c.prefixe})`:''):''}
function cadFromFeature(f,g){const p=f.properties;const ring=(f.geometry.type==='MultiPolygon'?f.geometry.coordinates[0][0]:f.geometry.coordinates[0])||[];
  return{idu:p.idu,section:p.section,numero:p.numero,prefixe:p.com_abs||'000',insee:p.code_insee,commune:p.nom_com,contenance:p.contenance,feuille:p.feuille,
    lon:g?g.lon:+(ring.reduce((s,c)=>s+c[0],0)/ring.length).toFixed(6),lat:g?g.lat:+(ring.reduce((s,c)=>s+c[1],0)/ring.length).toFixed(6),geom:ring.map(c=>[+c[0].toFixed(6),+c[1].toFixed(6)]),maj:today()}}
async function cadChercher(b){const a=adrBien(b.id)||[b.adresse,b.cp,b.ville].filter(Boolean).join(' ');if(!a)throw Object.assign(new Error('adresse'),{code:'adresse'});
  const gr=await fetch('https://api-adresse.data.gouv.fr/search/?q='+encodeURIComponent(a)+'&limit=1&lat=47.28&lon=-2.39').then(r=>r.json()).catch(()=>null);const gf=gr&&gr.features&&gr.features[0];
  if(!gf||gf.properties.score<0.5)throw Object.assign(new Error('geo'),{code:'geo'});if(gf.properties.type!=='housenumber')throw Object.assign(new Error('num'),{code:'num'});
  const g={lon:gf.geometry.coordinates[0],lat:gf.geometry.coordinates[1],label:gf.properties.label,precis:true};
  const q=geom=>fetch(CAD_API+'?geom='+encodeURIComponent(JSON.stringify(geom))).then(r=>r.ok?r.json():null);
  let j=await q({type:'Point',coordinates:[g.lon,g.lat]});
  if(!j||!j.features||!j.features.length){const d=0.00012;j=await q({type:'Polygon',coordinates:[[[g.lon-d,g.lat-d],[g.lon+d,g.lat-d],[g.lon+d,g.lat+d],[g.lon-d,g.lat+d],[g.lon-d,g.lat-d]]]})}
  const f=j&&j.features&&j.features[0];if(!f)throw Object.assign(new Error('none'),{code:'none'});
  const c=cadFromFeature(f,{lon:g.lon,lat:g.lat});c.precis=!!g.precis;c.adresse=g.label;c.plusieurs=(j.features.length>1);return c}
async function cadParRef(b,section,numero){const g=b.cadastre||{};let insee=g.insee;if(!insee){const geo=await geocode(adrBien(b.id)||b.ville);if(geo){const r=await fetch('https://api-adresse.data.gouv.fr/reverse/?lon='+geo.lon+'&lat='+geo.lat).then(r=>r.json());insee=r.features&&r.features[0]&&r.features[0].properties.citycode}}
  if(!insee)throw Object.assign(new Error('insee'),{code:'geo'});
  const j=await fetch(CAD_API+'?code_insee='+insee+'&section='+encodeURIComponent(section.toUpperCase().padStart(2,'0'))+'&numero='+String(numero).padStart(4,'0')).then(r=>r.ok?r.json():null);
  const f=j&&j.features&&j.features[0];if(!f)throw Object.assign(new Error('none'),{code:'none'});const c=cadFromFeature(f);c.manuel=true;return c}
const cadErr=e=>({num:'Il faut le numéro de rue pour trouver la parcelle : complétez l\'adresse ou saisissez la référence',adresse:'Adresse du bien manquante',geo:'Adresse introuvable',none:'Aucune parcelle trouvée à cette adresse'}[e&&e.code]||'Service du cadastre injoignable');
function cadSvg(c,w=150,h=110){if(!c||!c.geom||c.geom.length<3)return'';const k=Math.cos(c.lat*Math.PI/180);const X=c.geom.map(p=>p[0]*k),Y=c.geom.map(p=>p[1]);
  const x1=Math.min(...X),x2=Math.max(...X),y1=Math.min(...Y),y2=Math.max(...Y);const s=Math.min((w-16)/(x2-x1||1e-9),(h-16)/(y2-y1||1e-9));const ox=(w-(x2-x1)*s)/2,oy=(h-(y2-y1)*s)/2;
  return`<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="background:var(--soft);border-radius:10px"><polygon points="${X.map((x,i)=>((x-x1)*s+ox).toFixed(1)+','+((y2-Y[i])*s+oy).toFixed(1)).join(' ')}" fill="#7B8FC655" stroke="#232D52" stroke-width="2"/></svg>`}
function cadCard(b){const c=b.cadastre;const gp=c?`https://www.geoportail.gouv.fr/carte?c=${c.lon},${c.lat}&z=19&l0=ORTHOIMAGERY.ORTHOPHOTOS::GEOPORTAIL:OGC:WMTS(1)&l1=CADASTRALPARCELS.PARCELLAIRE_EXPRESS::GEOPORTAIL:OGC:WMTS(1)&permalink=yes`:'';
  return`<div class="card" style="margin-bottom:12px"><h3>Cadastre</h3>${c?`<div style="display:flex;gap:14px;align-items:center;flex-wrap:wrap">${cadSvg(c)}<div><div class="b" style="font-size:16px">${esc(cadRef(c))}</div><div class="sub">${esc(c.commune||'')} (${esc(c.insee||'')}) · feuille ${esc(String(c.feuille||''))} · parcelle de ${nf.format(n(c.contenance))} m²</div><div class="sub">Identifiant : ${esc(c.idu||'')}${c.manuel?' · saisi à la main':c.precis===false?' · <b style="color:#c0392b">adresse approximative, à vérifier</b>':''}${c.plusieurs?' · <b style="color:#c0392b">plusieurs parcelles possibles, à vérifier</b>':''}</div></div></div>`:'<p class="sub" style="margin:0">Références cadastrales pas encore recherchées.</p>'}
  <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px">${canWrite?`<button class="ghost" data-cad="find">${c?'Rechercher à nouveau':'Rechercher la parcelle'}</button><button class="ghost" data-cad="ref">Saisir la référence</button>`:''}${c?`<button class="ghost" data-cad="png">Extrait de plan (PNG)</button>${canWrite&&assets?`<button class="ghost" data-cad="doc">Ajouter aux documents</button>`:''}<a class="btn" href="${gp}" target="_blank" rel="noopener">Géoportail ↗</a>`:''}<a class="btn" href="https://www.cadastre.gouv.fr/scpc/accueil.do" target="_blank" rel="noopener">cadastre.gouv.fr ↗</a></div>
  ${c?`<p class="sub" style="margin:8px 0 0">Données DGFiP (Parcellaire Express, IGN). La parcelle est déduite de l'adresse : vérifiez-la, surtout en copropriété ou si le terrain compte plusieurs parcelles. L'extrait officiel se commande sur cadastre.gouv.fr (recherche par commune, section ${esc(c.section||'')} et numéro ${esc(String(+c.numero||''))}).</p>`:''}</div>`}
async function cadImage(b){const c=b.cadastre;const W=1600,H=1130,top=110,bot=70;const k=Math.cos(c.lat*Math.PI/180);
  const xs=c.geom.map(p=>p[0]),ys=c.geom.map(p=>p[1]);const cx=(Math.min(...xs)+Math.max(...xs))/2,cy=(Math.min(...ys)+Math.max(...ys))/2;
  const extM=Math.max((Math.max(...xs)-Math.min(...xs))*111320*k,(Math.max(...ys)-Math.min(...ys))*110574);const spanM=Math.max(140,extM*4);
  const mh=H-top-bot;const dLon=spanM/(111320*k),dLat=dLon*k*mh/W;const bb=[cy-dLat/2,cx-dLon/2,cy+dLat/2,cx+dLon/2];
  const url='https://data.geopf.fr/wms-r?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=CADASTRALPARCELS.PARCELLAIRE_EXPRESS&STYLES=&CRS=EPSG:4326&BBOX='+bb.join(',')+`&WIDTH=${W}&HEIGHT=${mh}&FORMAT=image/png&TRANSPARENT=true`;
  const img=await createImageBitmap(await fetch(url).then(r=>{if(!r.ok)throw new Error('wms');return r.blob()}));
  const cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d');const F='Poppins, Montserrat, sans-serif';
  x.fillStyle='#fff';x.fillRect(0,0,W,H);x.drawImage(img,0,top);
  const P=([lo,la])=>[(lo-bb[1])/dLon*W,top+(bb[2]-la)/dLat*mh];x.beginPath();c.geom.forEach((p,i)=>{const[a,b2]=P(p);i?x.lineTo(a,b2):x.moveTo(a,b2)});x.closePath();x.fillStyle='rgba(123,143,198,0.38)';x.fill();x.strokeStyle='#232D52';x.lineWidth=5;x.stroke();
  x.fillStyle='#232D52';x.fillRect(0,0,W,top);x.fillStyle='#fff';x.font=`700 40px ${F}`;x.fillText('Extrait du plan cadastral',40,52);x.font=`400 26px ${F}`;
  x.fillText(`${c.commune} · ${cadRef(c)} · ${nf.format(n(c.contenance))} m²`+(adrBien(b.id)?' · '+adrBien(b.id):''),40,92);
  const mpp=spanM/W;let L=[10,20,25,50,100].find(v=>v/mpp>=140)||100;const px=L/mpp;x.fillStyle='#232D52';x.fillRect(40,H-bot+22,px,8);x.font=`400 20px ${F}`;x.fillText(L+' m',40+px+12,H-bot+33);
  x.textAlign='right';x.fillStyle='#7B8FC6';x.fillText('Source : DGFiP – Parcellaire Express (IGN). Document indicatif, sans valeur juridique.',W-40,H-bot+33);
  x.textAlign='center';x.fillStyle='#232D52';x.font=`700 30px ${F}`;x.fillText('N',W-70,top+50);x.beginPath();x.moveTo(W-70,top+60);x.lineTo(W-82,top+95);x.lineTo(W-70,top+86);x.lineTo(W-58,top+95);x.closePath();x.fill();
  return new Promise(r=>cv.toBlob(r,'image/png'))}
let cadBusy=false;
async function cadTous(){if(cadBusy)return;cadBusy=true;let ok=0,ko=[];for(const b of S.biens.filter(x=>!x.cadastre&&(x.adresse||adrBien(x.id)))){try{const c=await cadChercher(b);await put('biens',b.id,{cadastre:c},{log:false});ok++}catch(e){ko.push(b.id)}await new Promise(r=>setTimeout(r,250))}cadBusy=false;return{ok,ko}}
document.addEventListener('click',async e=>{const t=e.target.closest('[data-cad]');if(!t)return;e.preventDefault();e.stopPropagation();
  const a=t.dataset.cad;if(a==='all'){toast('Recherche des parcelles en cours…');const r=await cadTous();toast(r.ok+' parcelle'+(r.ok>1?'s':'')+' trouvée'+(r.ok>1?'s':'')+(r.ko.length?' · '+r.ko.length+' à vérifier':''));return}
  if(!D||D.c!=='biens')return;const b=byId('biens',D.id);if(!b)return;
  try{if(a==='find'){toast('Recherche de la parcelle…');const c=await cadChercher(b);await put('biens',b.id,{cadastre:c});toast(cadRef(c)+' · '+c.commune)}
    else if(a==='ref'){const v=prompt('Référence cadastrale (ex. AW 28) :',b.cadastre?b.cadastre.section+' '+(+b.cadastre.numero):'');if(!v)return;const m=v.trim().match(/^([0-9]{0,3}\s*)?([A-Za-z0-9]{1,2})\s*[- n°]*\s*(\d{1,4})$/);if(!m){toast('Format attendu : section puis numéro, ex. AW 28');return}
      const c=await cadParRef(b,m[2],m[3]);await put('biens',b.id,{cadastre:c});toast('Parcelle '+cadRef(c)+' enregistrée')}
    else if(a==='png'||a==='doc'){toast('Préparation de l\'extrait…');const bl=await cadImage(b);const fn=('Cadastre '+cadRef(b.cadastre)+' '+(b.cadastre.commune||'')).replace(/[\\/:*?"<>|]+/g,' ').replace(/\s+/g,' ').trim()+'.png';
      if(a==='png')await saveFile(fn,bl);else{const f=new File([bl],fn,{type:'image/png'});const r=await assets.upload(f,{type:'image/png'});await put('documents',null,{nom:fn.replace(/\.png$/,''),categorie:'Plans',agent:b.agent||defAgent(),assetId:r.id,fichier:fn,mime:r.contentType,taille:r.sizeBytes,bienId:b.id},{log:false});toast('Extrait ajouté aux documents du bien')}}}
  catch(er){toast(a==='png'||a==='doc'?'Plan cadastral indisponible pour le moment':cadErr(er))}},true);

/* ---------- liaison CRM <-> Google Agenda ---------- */
const GSYNC_COLS=['rdv','visites','estimations'];
function gEvO(c,d){return{agent:d.agent||defAgent(),date:c==='estimations'?d.dateRdv:d.date,heure:c==='estimations'?d.heureRdv:d.heure,heureFin:c==='rdv'?d.heureFin:'',duree:d.duree,
  summary:c==='rdv'?(d.titre||rdvTitreDe(d))+(d.type&&d.type!=='Autre'&&!(d.titre||'').includes(d.type)?' ('+d.type+')':''):c==='visites'?(d.type||'Visite')+' – '+lbl('biens',d.bienId)+' – '+lbl('contacts',d.acquereurId):'Estimation – '+lbl('contacts',d.contactId)+' – '+(d.adresse||''),
  description:d.notes||d.commentaires||'',location:c==='rdv'?d.lieu:c==='estimations'?[d.adresse,d.ville].filter(Boolean).join(', '):(d.adresseBien||adrBien(d.bienId)||lbl('biens',d.bienId))}}
function gArgs(o){const allDay=!o.heure||o.duree==='Journée';let end;if(o.heureFin&&o.heure&&o.heureFin>o.heure&&!allDay)end=o.date+'T'+o.heureFin+':00';
  else if(allDay)end=addTo(o.date,1)+'T00:00:00';else{const dur=o.duree==='30 min'?30:o.duree==='1 h 30'?90:o.duree==='2 h'?120:60;const[h,m]=o.heure.split(':').map(Number);const t=h*60+(m||0)+dur;end=t>=1440?o.date+'T23:59:00':o.date+'T'+pad(Math.floor(t/60))+':'+pad(t%60)+':00'}
  return{summary:o.summary,startTime:o.date+'T'+(allDay?'00:00':o.heure)+':00',endTime:end,allDay,description:o.description||'',location:o.location||''}}
const gCalOf=r=>r.gcalCal||GCAL[r.agent]||'primary';
async function gUpdate(c,r){if(!mcp||!r.gcalId)return false;const a=gArgs(gEvO(c,r));
  try{await mcp.callTool('Google Calendar','update_event',Object.assign({calendarId:gCalOf(r),eventId:r.gcalId},a),{cache:false});return true}catch(e){return false}}
async function gDelete(r){if(!mcp||!r||!r.gcalId)return;try{await mcp.callTool('Google Calendar','delete_event',{calendarId:gCalOf(r),eventId:r.gcalId},{cache:false})}catch(_){}}
const gSig=(c,r)=>JSON.stringify(gArgs(gEvO(c,r)));
let gSyncBusy=false,gSyncAt=0,gSyncMsg='';const gPushed=new Set();
async function gSync(force){
  if(!mcp||!db||!canWrite||!loaded||gSyncBusy)return;if(!force&&Date.now()-gSyncAt<4*60e3)return;gSyncBusy=true;gSyncAt=Date.now();
  const from=addTo(today(),-14),to=addTo(today(),90);let pulled=0,imported=0,pushed=0,unlinked=0;
  try{pushed+=await gPushAll();const q={startTime:from+'T00:00:00',endTime:to+'T23:59:00',orderBy:'startTime',pageSize:250};const ok={},byCal={};
    const cals=[['perso','primary'],...Object.entries(GCAL)];
    for(const[ag,cal]of cals){try{const r=await mcp.callTool('Google Calendar','list_events',cal==='primary'?q:Object.assign({calendarId:cal},q),{cache:false});byCal[cal]=((r.payload&&r.payload.events)||[]).map(e=>Object.assign({},e,{_ag:ag,_cal:cal}));ok[cal]=true}catch(e){ok[cal]=false;if(cal==='primary')throw e}}
    const all=new Map();Object.values(byCal).flat().forEach(e=>{if(e&&e.id&&e.status!=='cancelled')all.set(e.id,e)});
    const recs=[];for(const c of GSYNC_COLS)S[c].forEach(r=>{if(r.gcalId)recs.push([c,r])});const linked=new Set(recs.map(([c,r])=>r.gcalId));
    for(const[c,r]of recs){const d0=c==='estimations'?r.dateRdv:r.date;const e=all.get(r.gcalId);
      if(!e){const cal=gCalOf(r);if(d0&&d0>=from&&d0<=to&&ok[cal]&&(byCal[cal]||[]).length<250){
          if(String(r.id).startsWith('g-')){await removeRec(c,r.id)}else{await put(c,r.id,{gcalId:'',gcalUrl:'',gcal:false,notes:((r.notes||'')+'\n(Retiré de Google Agenda le '+dfr(today())+')').trim()},{log:false})}unlinked++}continue}
      const st=e.start||{},en=e.end||{};const gd=(st.dateTime||st.date||'').slice(0,10),gh=st.dateTime?st.dateTime.slice(11,16):'',gf=en.dateTime?en.dateTime.slice(11,16):'';
      const ch=c==='estimations'?(r.dateRdv!==gd||(r.heureRdv||'')!==gh):(r.date!==gd||(r.heure||'')!==gh||(c==='rdv'&&gf&&(r.heureFin||'')!==gf));
      const gUpd=e.updated||'',cUpd=r.gSyncAt||'';
      if(ch&&gUpd>cUpd){const u=c==='estimations'?{dateRdv:gd,heureRdv:gh}:Object.assign({date:gd,heure:gh},c==='rdv'&&gf?{heureFin:gf}:{});
        if(c==='rdv'&&String(r.id).startsWith('g-')){u.titre=e.summary||r.titre;u.lieu=e.location||r.lieu||''}
        u.gSyncAt=new Date().toISOString();await put(c,r.id,u,{log:false});logAct('a déplacé (depuis Google Agenda)',c,r.id,LBL[c](Object.assign({},r,u)),r.agent);pulled++}
      else if(String(r.id).startsWith('g-')&&c==='rdv'&&gUpd>cUpd&&((e.summary||'')!==(r.titre||'')||(e.location||'')!==(r.lieu||''))){await put(c,r.id,{titre:e.summary||r.titre,lieu:e.location||'',gSyncAt:new Date().toISOString()},{log:false});pulled++}
      else if(ch&&cUpd>gUpd){if(await gUpdate(c,r)){await put(c,r.id,{gSyncAt:new Date().toISOString()},{log:false});pushed++}}}
    for(const[ag,cal]of Object.entries(GCAL)){if(!ok[cal])continue;for(const e of byCal[cal]||[]){if(!e.id||e.status==='cancelled'||linked.has(e.id)||gPushed.has(e.id)||byId('rdv','g-'+e.id))continue;const st=e.start||{},en=e.end||{};const gd=(st.dateTime||st.date||'').slice(0,10);if(!gd)continue;
        const gh=st.dateTime?st.dateTime.slice(11,16):'';const twin=[['rdv','date','heure'],['visites','date','heure'],['estimations','dateRdv','heureRdv']].map(([c2,kd,kh])=>[c2,S[c2].find(x=>!x.gcalId&&x.agent===ag&&x[kd]===gd&&(x[kh]||'')===gh)]).find(x=>x[1]);
        if(twin){await put(twin[0],twin[1].id,{gcal:true,gcalId:e.id,gcalCal:cal,gcalUrl:typeof e.htmlLink==='string'?e.htmlLink:'',gSyncAt:e.updated||new Date().toISOString()},{log:false});continue}
        await put('rdv',null,{type:'Autre',typeAutre:'',titre:e.summary||'(sans titre)',agent:ag,date:gd,heure:st.dateTime?st.dateTime.slice(11,16):'',heureFin:en.dateTime?en.dateTime.slice(11,16):'',lieu:e.location||'',notes:e.description||'',rappel:'Aucun',gcal:true,gcalId:e.id,gcalCal:cal,gcalUrl:typeof e.htmlLink==='string'?e.htmlLink:'',origine:'Google Agenda',gSyncAt:e.updated||new Date().toISOString()},{id:'g-'+e.id,log:false});imported++}}
    gSyncMsg='Agenda relié · synchronisé à '+new Date().toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'})+((pulled+imported+pushed+unlinked)?` (${[imported?imported+' ajouté(s) depuis Google':'',pulled?pulled+' mis à jour depuis Google':'',pushed?pushed+' envoyé(s) vers Google':'',unlinked?unlinked+' retiré(s)':''].filter(Boolean).join(', ')})`:'');
    Object.keys(gcache).forEach(k=>delete gcache[k]);if(imported||pulled)toast(gSyncMsg)}
  catch(e){gSyncMsg=(e&&e.code)==='needs_reauth'?'Google Agenda à reconnecter':'Google Agenda injoignable pour le moment'}
  gSyncBusy=false;const el=$('#gSyncSt');if(el)el.textContent=gSyncMsg;if(page()==='agenda')rerender()}
async function gPushAll(){/* envoie dans Google les RDV / visites / estimations à venir qui n'y sont pas encore */
  if(!mcp||!canWrite)return 0;let k=0;for(const c of GSYNC_COLS)for(const r of S[c]){const d0=c==='estimations'?r.dateRdv:r.date;if(r.gcalId||!d0||d0<today()||r.gcalNon)continue;
    try{const o=gEvO(c,r);const ev=await createEvent(o);if(ev&&ev.id){gPushed.add(ev.id);await put(c,r.id,{gcal:true,gcalId:ev.id,gcalUrl:ev.htmlLink||'',gcalCal:o._fallback?'primary':(GCAL[o.agent]||'primary'),gSyncAt:new Date().toISOString()},{log:false});k++}}catch(_){break}}
  return k}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-gsync],[data-gconn]');if(!b)return;e.preventDefault();
  if(b.dataset.gconn){try{await window.__gConnect();toast('Google connecté');gSync(true)}catch(_){toast('Connexion Google refusée')}return}
  const el=$('#gSyncSt');if(el)el.textContent='Synchronisation…';await gSync(true)});

/* ---------- agenda en grille horaire (style Google Agenda) ---------- */
const HPX=48;const toMin=h=>{if(!h)return null;const[a,b]=String(h).split(':').map(Number);return a*60+(b||0)};const fromMin=m=>pad(Math.floor(m/60))+':'+pad(m%60);
const AGCOL={Manon:['#7B8FC6','#eef1fa','#232D52'],Nathalie:['#D9896A','#fbefe9','#6b3420']};
function evColors(e){if(e.kind&&e.kind.startsWith('g'))return e.kind.includes('oth')?['#C54846','#fbeeee','#5b1d1c']:['#9aa3b5','#f1f3f7','#2c3345'];const c=AGCOL[e.agent]||AGCOL.Manon;return e.col==='visites'?[c[0],c[1],c[2]]:c}
function layoutDay(L){const S2=L.map(e=>({e,s:e.s,f:Math.max(e.f,e.s+20)})).sort((a,b)=>a.s-b.s||b.f-a.f);let grp=[],end=-1;const out=[];
  const flush=()=>{const cols=[];grp.forEach(x=>{let k=cols.findIndex(f=>f<=x.s);if(k<0){k=cols.length;cols.push(0)}cols[k]=x.f;x.k=k});grp.forEach(x=>{x.n=cols.length;out.push(x)});grp=[]};
  S2.forEach(x=>{if(grp.length&&x.s>=end){flush();end=-1}grp.push(x);end=Math.max(end,x.f)});flush();return out}
function tgridHTML(days,ev){const t=today();const nowM=new Date().getHours()*60+new Date().getMinutes();
  const allDay=d=>ev.filter(e=>e.date===d&&!e.heure);const timed=d=>ev.filter(e=>e.date===d&&e.heure).map(e=>{const s=toMin(e.heure);let f=toMin(e.fin);if(f==null||f<=s)f=s+(e.col==='visites'?45:60);return Object.assign({},e,{s,f})});
  const ad=days.some(d=>allDay(d).length);
  const head=`<div class="tg-head" style="grid-template-columns:56px repeat(${days.length},1fr)"><div></div>${days.map(d=>{const dt=new Date(d+'T12:00:00');return`<div class="tg-dh ${d===t?'today':''}" data-gday="${d}"><span>${dt.toLocaleDateString('fr-FR',{weekday:'short'})}</span><b>${dt.getDate()}</b></div>`}).join('')}</div>`
    +(ad?`<div class="tg-all" style="grid-template-columns:56px repeat(${days.length},1fr)"><div class="sub" style="font-size:10px;padding-top:4px">journée</div>${days.map(d=>`<div>${allDay(d).map(e=>{const[c1,c2,c3]=evColors(e);return`<div class="tg-ad" ${e.kind&&e.kind.startsWith('g')?(e.url?`data-href="${esc(e.url)}"`:''):`data-open="${e.col}" data-id="${esc(e.id)}"`} style="background:${c1};color:#fff">${esc(e.title)}</div>`}).join('')}</div>`).join('')}</div>`:'');
  const hours=[...Array(24)].map((_,h)=>`<div class="tg-h"><span>${h?pad(h)+':00':''}</span></div>`).join('');
  const cols=days.map(d=>{const L=layoutDay(timed(d));return`<div class="tg-col ${d===t?'today':''}" data-tcol="${d}">${[...Array(24)].map(()=>'<div class="tg-cell"></div>').join('')}
    ${L.map(x=>{const e=x.e;const[c1,c2,c3]=evColors(e);const g=e.kind&&e.kind.startsWith('g');const drag=!g&&canWrite&&['rdv','visites','estimations'].includes(e.col);const h=Math.max(18,(x.f-x.s)/60*HPX-2);
      return`<div class="tg-ev ${g?'g':''}" ${g?(e.url?`data-href="${esc(e.url)}"`:''):`data-open="${e.col}" data-id="${esc(e.id)}"`} ${drag?`data-drag="${e.col}|${esc(e.id)}"`:''} data-s="${x.s}" data-f="${x.f}" style="top:${x.s/60*HPX}px;height:${h}px;left:calc(${x.k/x.n*100}% + 2px);width:calc(${100/x.n}% - 4px);background:${c2};border-left-color:${c1};color:${c3}" title="${esc(e.title+(e.sub?' – '+e.sub:''))}"><b>${esc(e.title)}</b>${h>30?`<span>${esc(e.heure)}${e.fin?' – '+esc(e.fin):''}${e.sub&&h>48?' · '+esc(e.sub):''}</span>`:''}${drag&&e.col==='rdv'?'<i class="tg-rs" data-rs="1"></i>':''}</div>`}).join('')}
    ${d===t?`<div class="tg-now" style="top:${nowM/60*HPX}px"></div>`:''}</div>`}).join('');
  return`<div class="tgrid">${head}<div class="tg-body" id="tgBody"><div class="tg-in" style="grid-template-columns:56px repeat(${days.length},1fr);height:${24*HPX}px"><div class="tg-hours">${hours}</div>${cols}</div></div></div>`}
function tgMount(){const b=$('#tgBody');if(!b)return;const k=ui.cal.mode+'|'+ui.cal.d;b.scrollTop=ui.calScroll!=null?ui.calScroll:7.5*HPX;b.addEventListener('scroll',()=>{ui.calScroll=b.scrollTop},{passive:true})}
let tgDrag=null,tgNoClick=0;
document.addEventListener('pointerdown',e=>{const ev=e.target.closest('.tg-ev[data-drag]');if(!ev||e.button>0)return;const col=ev.closest('.tg-col');const cols=[...document.querySelectorAll('.tg-col')];
  tgDrag={ev,col,cols,x0:e.clientX,y0:e.clientY,s:+ev.dataset.s,f:+ev.dataset.f,rs:!!e.target.closest('[data-rs]'),on:false,dd:0,dm:0,pid:e.pointerId}});
document.addEventListener('pointermove',e=>{if(!tgDrag)return;const D2=tgDrag;const dx=e.clientX-D2.x0,dy=e.clientY-D2.y0;if(!D2.on&&Math.hypot(dx,dy)<5)return;
  if(!D2.on){D2.on=true;D2.ev.classList.add('drag');try{D2.ev.setPointerCapture(D2.pid)}catch(_){}}e.preventDefault();
  D2.dm=Math.round(dy/HPX*60/15)*15;
  if(D2.rs){const f=Math.max(D2.s+15,Math.min(1440,D2.f+D2.dm));D2.ev.style.height=((f-D2.s)/60*HPX-2)+'px';D2.nf=f;return}
  const cw=D2.col.getBoundingClientRect().width;const i0=D2.cols.indexOf(D2.col);D2.dd=Math.max(-i0,Math.min(D2.cols.length-1-i0,Math.round(dx/cw)));
  const s=Math.max(0,Math.min(1440-15,D2.s+D2.dm));D2.ns=s;D2.ev.style.top=(s/60*HPX)+'px';D2.ev.style.transform=`translateX(${D2.dd*cw}px)`;D2.ev.style.left='2px';D2.ev.style.width='calc(100% - 4px)'},{passive:false});
document.addEventListener('pointerup',async e=>{const D2=tgDrag;tgDrag=null;if(!D2||!D2.on)return;tgNoClick=Date.now();const[c,id]=D2.ev.dataset.drag.split('|');const r=byId(c,id);if(!r)return render();
  const date0=D2.col.dataset.tcol;const nd=addTo(date0,D2.dd||0);let u;
  if(D2.rs){u={heureFin:fromMin(Math.min(1439,D2.nf||D2.f))}}else{const s=D2.ns!=null?D2.ns:D2.s;const dur=D2.f-D2.s;
    u=c==='estimations'?{dateRdv:nd,heureRdv:fromMin(s)}:Object.assign({date:nd,heure:fromMin(s)},c==='rdv'&&r.heureFin?{heureFin:fromMin(Math.min(1439,s+dur))}:{})}
  const nr=Object.assign({},r,u);if(r.gcalId&&await gUpdate(c,nr))u.gSyncAt=new Date().toISOString();await put(c,id,u);
  toast((D2.rs?'Durée modifiée':'Déplacé au '+dfr(nd)+' à '+(u.heure||u.heureRdv))+(r.gcalId?(u.gSyncAt?' · Google Agenda à jour':' · Google Agenda non mis à jour'):''))});
document.addEventListener('click',e=>{if(Date.now()-tgNoClick<350&&e.target.closest('.tg-ev')){e.stopPropagation();e.preventDefault();return}
  const col=e.target.closest('.tg-col');if(col&&!e.target.closest('.tg-ev')&&canWrite){e.stopPropagation();const y=e.clientY-col.getBoundingClientRect().top;const m=Math.max(0,Math.min(1410,Math.floor(y/HPX*2)*30));openRec('rdv',null,{date:col.dataset.tcol,heure:fromMin(m),heureFin:fromMin(Math.min(1439,m+60))});return}
  const dh=e.target.closest('[data-gday]');if(dh){e.stopPropagation();ui.cal={mode:'jour',d:dh.dataset.gday};render()}},true);
document.addEventListener('keydown',e=>{if(page()!=='agenda'||e.metaKey||e.ctrlKey||e.altKey)return;const a=document.activeElement;if(a&&/INPUT|TEXTAREA|SELECT/.test(a.tagName)||$('#modal').classList.contains('on')||$('#drawer').classList.contains('on'))return;
  const go=k=>{const b=document.querySelector(`[data-cnav="${k}"]`);if(b)b.click()};const m=x=>{ui.cal.mode=x;render()};
  if(e.key==='ArrowLeft'||e.key==='p')go(-1);else if(e.key==='ArrowRight'||e.key==='n')go(1);else if(e.key==='t')go(0);else if(e.key==='j'||e.key==='d')m('jour');else if(e.key==='s'||e.key==='w')m('semaine');else if(e.key==='m')m('mois');else return;e.preventDefault()});
let tgTouch=null;document.addEventListener('touchstart',e=>{if(!e.target.closest('.tgrid,.cal')||e.target.closest('.tg-ev'))return;const t0=e.touches[0];tgTouch={x:t0.clientX,y:t0.clientY,t:Date.now()}},{passive:true});
document.addEventListener('touchend',e=>{if(!tgTouch)return;const t0=e.changedTouches[0];const dx=t0.clientX-tgTouch.x,dy=t0.clientY-tgTouch.y;const dt=Date.now()-tgTouch.t;tgTouch=null;if(Math.abs(dx)>70&&Math.abs(dx)>2*Math.abs(dy)&&dt<600){const b=document.querySelector(`[data-cnav="${dx<0?1:-1}"]`);if(b)b.click()}},{passive:true});
setInterval(()=>{const n=document.querySelector('.tg-now');if(n){const d=new Date();n.style.top=((d.getHours()*60+d.getMinutes())/60*HPX)+'px'}},60e3);

/* RDV : biens de l'agent, libellés avec le n° du bien, bien de l'acquéreur */
const bienNo=b=>b.g3mandat||b.ref||'';
const bienOptLbl=b=>[bienNo(b)?'N° '+bienNo(b):'',[b.type,b.surface?nf.format(n(b.surface))+' m²':''].filter(Boolean).join(' '),adrBien(b.id)||b.ville||'',nomsBien(b)].filter(Boolean).join(' · ');
function rdvBiens(){const f=$('#dForm');if(!f||!f.elements.bienId)return;const sel=f.elements.bienId,cur=sel.value;const ag=f.elements.agent?f.elements.agent.value:'';
  const act=b=>!HORS_PORTEFEUILLE.includes(b.statut);const L=S.biens.filter(b=>!ag||!b.agent||b.agent===ag).sort((a,b)=>(act(b)-act(a))||bienOptLbl(a).localeCompare(bienOptLbl(b),'fr'));
  const extra=cur&&!L.some(b=>b.id===cur)&&byId('biens',cur)?[byId('biens',cur)]:[];
  sel.innerHTML='<option value="">—</option>'+[...extra,...L].map(b=>`<option value="${esc(b.id)}" ${b.id===cur?'selected':''}>${esc(bienOptLbl(b))}${act(b)?'':' (vendu / retiré)'}</option>`).join('')}
function rdvBienAcq(cid,ag){if(!cid)return'';const ok=id=>{const b=byId('biens',id);return b&&(!ag||!b.agent||b.agent===ag)};
  const V=S.visites.filter(v=>v.acquereurId===cid&&v.bienId&&ok(v.bienId)).sort((a,b)=>String(b.date).localeCompare(a.date));
  const T=S.transactions.filter(t=>t.acquereurId===cid&&t.bienId&&ok(t.bienId)&&t.etape!=='Annulée').sort((a,b)=>String(b.dateOffre||b.creeLe||'').localeCompare(a.dateOffre||a.creeLe||''));
  const R=S.rdv.filter(r=>r.acquereurId===cid&&r.bienId&&ok(r.bienId)).sort((a,b)=>String(b.date).localeCompare(a.date));
  return(T[0]&&T[0].bienId)||(V[0]&&V[0].bienId)||(R[0]&&R[0].bienId)||''}

/* ACRE : taux de cotisations réduit jusqu'à la date de fin */
function acreOn(g,date){const r=rg(g);return r.regime!=='reel'&&!!r.acreFin&&String(date||today())<=r.acreFin&&n(r.acrePct)>0}
function tauxAt(g,date){const r=rg(g);const t=n(r.taux);return acreOn(g,date)?r2(t*(1-n(r.acrePct)/100)*100)/100:t}

/* champ contact avec recherche par début de nom */
function cbMatch(q,cat){const Q=norm(q).split(/\s+/).filter(Boolean);const L=S.contacts.filter(c=>{if(!Q.length)return true;const W=norm([c.prenom,c.nom,cName(c),c.societe].filter(Boolean).join(' ')).split(/[\s'-]+/);return Q.every(x=>W.some(w=>w.startsWith(x)))});
  const pr=c=>(cat&&new RegExp(cat,'i').test(c.categorie||'')?0:1);return L.sort((a,b)=>pr(a)-pr(b)||byNom(a,b)).slice(0,12)}
function cbShow(inp){const box=inp.closest('.cbo'),list=box.querySelector('.cbl'),sel=box.querySelector('select');const cat=sel.name==='vendeurId'?'vendeur':sel.name==='acquereurId'?'acqu':'';
  const L=cbMatch(inp.value===inp.dataset.cur?'':inp.value,cat);box._L=L;box._i=0;
  list.innerHTML=L.length?L.map((c,i)=>`<div class="cbi ${i?'':'on'}" data-cbi="${esc(c.id)}"><b>${esc(cName(c))}</b><span>${esc([c.categorie,c.ville,c.tel].filter(Boolean).join(' · '))}</span></div>`).join('')+(sel.value?'<div class="cbi cbx0" data-cbi="">Aucun (vider le champ)</div>':''):'<div class="sub" style="padding:8px 10px">Aucun contact ne commence par « '+esc(inp.value)+' »</div>';
  list.innerHTML+=`<div class="cbi cbnew" data-cbnew="1"><b>+ Nouveau contact${inp.value.trim()&&inp.value!==inp.dataset.cur?' « '+esc(inp.value.trim())+' »':''}</b><span>Il n'est pas encore dans vos contacts : créez-le ici</span></div>`;list.hidden=false}
function cbCat(sel){const c=D&&D.c;return sel.name==='vendeurId'?'Vendeur':sel.name==='acquereurId'?'Acquéreur':c==='recherches'?'Prospect acquéreur':c==='pvendeurs'?'Prospect vendeur':c==='estimations'?'Estimation':''}
async function cbNew(box){const sel=box.querySelector('select'),inp=box.querySelector('.cbq');const t=(inp.value===inp.dataset.cur?'':inp.value).trim();const w=t.split(/\s+/).filter(Boolean);
  const nom0=w.length>1?w[0]:t,pre0=w.length>1?w.slice(1).join(' '):'';const cat=cbCat(sel);box.querySelector('.cbl').hidden=true;
  const ok=await ask(`<h2>Nouveau contact</h2><p class="sub">Il sera ajouté à vos contacts${cat?' (catégorie « '+esc(cat)+' »)':''} et relié à cette fiche.</p><div class="form" id="cbNewF"><label>Civilité<select name="civilite">${CIVILITES.map(c=>`<option>${c}</option>`).join('')}</select></label><label><span class="req">Nom</span><input name="nom" value="${esc(nom0)}"></label><label>Prénom<input name="prenom" value="${esc(pre0)}"></label><label>Téléphone<input name="tel" type="tel"></label><label class="w">E-mail<input name="email" type="email"></label><label>Code postal<input name="cp"></label><label>Ville<input name="ville"></label></div>`,'Créer le contact',false,'Annuler');
  if(!ok)return;const F0=$('#cbNewF');const g=k=>(F0.querySelector(`[name=${k}]`).value||'').trim();const d={civilite:g('civilite'),nom:g('nom'),prenom:g('prenom'),tel:g('tel'),email:g('email').toLowerCase(),cp:g('cp'),ville:g('ville')};
  if(!d.nom)return toast('Indiquez au moins le nom');const ex=findContact(d);let id;
  if(ex&&await ask(`<h2>Contact déjà existant ?</h2><p><b>${esc(cName(ex))}</b>${ex.tel?' · '+esc(ex.tel):''}${ex.email?' · '+esc(ex.email):''} est déjà dans vos contacts.</p>`,'Utiliser ce contact',false,'Créer quand même'))id=ex.id;
  else{const f=$('#dForm'),ag=(f&&f.elements.agent&&f.elements.agent.value)||defAgent();id=await put('contacts',null,Object.assign(d,{categorie:cat,agent:ag,origine:'',creeLe:today()}))}
  if(!sel.querySelector(`option[value="${CSS.escape(id)}"]`)){const o=document.createElement('option');o.value=id;o.textContent=cName(byId('contacts',id)||d);sel.appendChild(o)}
  cbPick(box,id);toast('Contact ajouté et relié')}
document.addEventListener('mousedown',e=>{const x=e.target.closest('[data-cbnew]');if(!x)return;e.preventDefault();e.stopPropagation();cbNew(x.closest('.cbo'))},true);
function cbPick(box,id){const sel=box.querySelector('select'),inp=box.querySelector('.cbq');sel.value=id;const c=id&&byId('contacts',id);inp.value=c?cName(c):'';inp.dataset.cur=inp.value;box.querySelector('.cbl').hidden=true;sel.dispatchEvent(new Event('change',{bubbles:true}))}
document.addEventListener('focusin',e=>{const i=e.target.closest&&e.target.closest('.cbq');if(!i)return;i.dataset.cur=i.value;setTimeout(()=>{try{i.select()}catch(_){}},0);cbShow(i)});
document.addEventListener('input',e=>{const i=e.target.closest&&e.target.closest('.cbq');if(i)cbShow(i)});
document.addEventListener('keydown',e=>{const i=e.target.closest&&e.target.closest('.cbq');if(!i)return;const box=i.closest('.cbo'),list=box.querySelector('.cbl'),it=[...list.querySelectorAll('[data-cbi]')];if(list.hidden||!it.length)return;
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();box._i=Math.max(0,Math.min(it.length-1,(box._i||0)+(e.key==='ArrowDown'?1:-1)));it.forEach((x,k)=>x.classList.toggle('on',k===box._i));it[box._i].scrollIntoView({block:'nearest'})}
  else if(e.key==='Enter'){e.preventDefault();cbPick(box,it[box._i||0].dataset.cbi)}else if(e.key==='Escape'){e.stopPropagation();i.value=i.dataset.cur||'';list.hidden=true}});
document.addEventListener('mousedown',e=>{const x=e.target.closest('[data-cbi]');if(!x)return;e.preventDefault();cbPick(x.closest('.cbo'),x.dataset.cbi)});
document.addEventListener('focusout',e=>{const i=e.target.closest&&e.target.closest('.cbq');if(!i)return;setTimeout(()=>{const box=i.closest('.cbo');if(!box)return;box.querySelector('.cbl').hidden=true;const sel=box.querySelector('select');if(!i.value.trim()&&sel.value)cbPick(box,'');else{const c=sel.value&&byId('contacts',sel.value);i.value=c?cName(c):''}},150)});
document.addEventListener('change',e=>{const s=e.target;if(s.tagName==='SELECT'&&s.closest&&s.closest('.cbo')){const i=s.closest('.cbo').querySelector('.cbq');const c=s.value&&byId('contacts',s.value);if(i&&document.activeElement!==i)i.value=c?cName(c):''}});

/* ---------- visites reliées à l'agenda ---------- */
const estVisite=t=>/visite/i.test(t||'');
function rdvVis(){const f=$('#dForm');if(!f||!f.elements.type)return;const on=estVisite(f.elements.type.value);f.querySelectorAll('label.vis').forEach(l=>l.hidden=!on)}
async function rdvVisiteLien(id,r){const vid='rv-'+id;const old=byId('visites',vid);
  if(!estVisite(r.type)){if(old&&!old.commentaires&&!old.positifs&&!old.negatifs&&!old.interet&&!old.dictee)await removeRec('visites',vid);return}
  const v={rdvId:id,bienId:r.bienId||'',acquereurId:r.acquereurId||'',vendeurId:r.vendeurId||'',date:r.date,heure:r.heure||'',heureFin:r.heureFin||'',agent:r.agent||defAgent(),type:/contre/i.test(r.type)?'Contre-visite':'Visite',adresseBien:r.lieu||adrBien(r.bienId)||'',
    pieceRecue:!!r.pieceRecue,pieceType:r.pieceType||'',pieceNumero:r.pieceNumero||'',pieceDate:r.pieceDate||'',coVisiteurs:r.coVisiteurs||'',gcal:false,gcalNon:true};
  const c=r.acquereurId&&byId('contacts',r.acquereurId);if(c){if(!(old&&old.email))v.email=c.email||'';if(!(old&&old.tel))v.tel=c.tel||''}
  if(old)await put('visites',vid,v,{log:false});else await put('visites',null,v,{id:vid,log:false});await visitTasks(vid,Object.assign({},old||{},v))}
async function visiteVersRdv(vid,v){const r=byId('rdv',vid.slice(3));if(!r)return;const u={};
  for(const[k,k2]of [['date','date'],['heure','heure'],['bienId','bienId'],['acquereurId','acquereurId'],['adresseBien','lieu'],['pieceRecue','pieceRecue'],['pieceType','pieceType'],['pieceNumero','pieceNumero'],['pieceDate','pieceDate']])if(v[k]!==undefined&&(v[k]||'')!==(r[k2]||''))u[k2]=v[k];
  if(v.type&&v.type!==r.type&&estVisite(v.type))u.type=v.type;if(!Object.keys(u).length)return;const nr=Object.assign({},r,u);if(r.gcalId&&await gUpdate('rdv',nr))u.gSyncAt=new Date().toISOString();await put('rdv',r.id,u,{log:false})}
async function migrRdvVisites(){if(!canWrite)return;for(const r of S.rdv){if(estVisite(r.type)&&!byId('visites','rv-'+r.id)){await rdvVisiteLien(r.id,r);await new Promise(x=>setTimeout(x,60))}}}
function vVisites(){const t=today();const V=S.visites.filter(mine).slice().sort((a,b)=>String(a.date+(a.heure||'')).localeCompare(b.date+(b.heure||'')));
  const fut=V.filter(v=>v.date>=t),pas=V.filter(v=>v.date&&v.date<t).reverse();
  const tk=(p,id)=>{const x=byId('taches',p+id);return x?x.statut==='Terminé':null};
  const chip=(ok,l)=>`<span class="tag ${ok?'ok':'al'}">${ok?'✓ ':''}${esc(l)}</span>`;
  const row=v=>{const acq=byId('contacts',v.acquereurId);const piece=!!(v.pieceRecue||v.pieceNumero);const conf=tk('vveil-',v.id);const fut2=v.date>=t;
    return`<div class="vsum" data-open="visites" data-id="${esc(v.id)}"><div class="vsd"><b>${esc(new Date(v.date+'T12:00:00').toLocaleDateString('fr-FR',{weekday:'short',day:'numeric',month:'short'}))}</b><span>${esc(v.heure||'')}</span></div>
      <div class="vsb">${bTag(v.bienId)}<div class="sub">${esc(v.type||'Visite')}${acq?' · <b style="color:var(--ink)">'+esc(cName(acq))+'</b>'+(acq.tel?' · '+esc(acq.tel):''):' · acquéreur non renseigné'}${ui.agent==='Tout'?' · '+esc(v.agent||''):''}</div>
      <div class="vchips">${fut2?chip(piece,piece?'Pièce '+(v.pieceNumero?'n° '+v.pieceNumero:'reçue'):'Pièce d\'identité à recevoir')+chip(conf===true,conf===true?'Confirmation envoyée':'Confirmation à envoyer la veille'):(v.interet?`<span class="tag">${esc(v.interet)}</span>`:'<span class="tag al">Compte rendu à faire</span>')+(v.suite?`<span class="sub">${esc(v.suite)}</span>`:'')}</div></div>
      <div class="vsa" data-stop="1">${fut2&&v.acquereurId&&!piece?`<button class="ghost sm" data-vspiece="${esc(v.id)}">Demander la pièce</button>`:''}${fut2&&v.acquereurId?`<button class="ghost sm" data-vsveille="${esc(v.id)}">Message veille</button>`:''}<button class="ghost sm" data-vsbon="${esc(v.id)}">Bon de visite</button></div></div>`};
  const sec=(tt,L,vide)=>`<div class="card" style="margin-bottom:16px"><h3>${tt} <span class="sub" style="font:500 13px Montserrat">${L.length||''}</span></h3>${L.length?L.map(row).join(''):`<p class="sub" style="margin:0">${vide}</p>`}</div>`;
  const aPiece=fut.filter(v=>!(v.pieceRecue||v.pieceNumero)).length;
  return pageHead('Visites','Résumé des visites et contre-visites de l\'agenda. Pour en ajouter une, créez un rendez-vous « Visite » dans l\'Agenda.',`<a class="btn" href="#agenda">Ouvrir l'agenda</a>`)
   +`<div class="kpis" style="margin-bottom:16px"><div class="kpi"><b>${fut.length}</b><span>Visites à venir</span></div><div class="kpi ${aPiece?'alert':''}"><b>${aPiece}</b><span>Pièces d'identité à recevoir</span></div><div class="kpi"><b>${V.filter(v=>v.date&&v.date.slice(0,7)===t.slice(0,7)).length}</b><span>Visites ce mois-ci</span></div><div class="kpi"><b>${pas.filter(v=>!v.interet).length}</b><span>Comptes rendus à faire</span></div></div>`
   +sec('À venir',fut,'Aucune visite prévue.')+sec('Passées',pas.slice(0,40),'Aucune visite passée.')}
document.addEventListener('click',e=>{const b=e.target.closest('[data-vsveille],[data-vsbon],[data-vspiece]');if(!b)return;e.preventDefault();e.stopPropagation();
  if(b.dataset.vspiece){msgPiece(byId('visites',b.dataset.vspiece));return}
  if(b.dataset.vsbon){const v=byId('visites',b.dataset.vsbon);if(v)bonVisite(v)}else{const v=byId('visites',b.dataset.vsveille);if(v)msgVeille(v,'vveil-'+v.id)}},true);

function msgPieceTxt(v){const c=byId('contacts',v.acquereurId)||{},b=byId('biens',v.bienId)||{},ag=v.agent||defAgent();const t0=String(b.type||'bien').toLowerCase();const h=v.heure?' à '+String(v.heure).replace(':','h'):'';
  return`Bonjour ${salut(c)},\n\nEn vue de notre ${/contre/i.test(v.type||'')?'contre-visite':'visite'} du ${dLong(v.date)}${h} (${t0}${b.ville?' à '+(anVille?anVille(b):b.ville):''}), pourriez-vous m'envoyer une photo de votre pièce d'identité (carte d'identité ou passeport) ? Elle me permet d'établir le bon de visite.\n\nMerci beaucoup, à très bientôt.\n\n${AG_SIGN[ag]||sigTxt(ag)}`}
async function msgPiece(v){if(!v)return;const c=byId('contacts',v.acquereurId)||{},tel=String(c.tel||'').replace(/[^\d+]/g,''),wa=tel.replace(/^\+/,'').replace(/^0/,'33');
  window._mv={v,c,tel,wa,taskId:'—',vend:false,subj:'Pièce d\'identité pour la visite du '+dfr(v.date),hist:'Pièce d\'identité demandée pour la visite du '+dfr(v.date)};
  await ask(`<h2>Demander la pièce d'identité</h2><p class="sub">À ${esc(cName(c)||'l\'acquéreur')}${c.tel?' · '+esc(c.tel):''}${c.email?' · '+esc(c.email):''}. Une fois la pièce reçue, indiquez son numéro dans le rendez-vous (Agenda).</p>
   <textarea id="mvTxt" style="width:100%;min-height:200px;font:inherit;margin-top:8px">${esc(msgPieceTxt(v))}</textarea>
   <div class="acts" style="flex-wrap:wrap;gap:8px;margin-top:10px"><button class="pri sm" data-mv="sms" ${tel?'':'disabled'}>SMS</button><button class="ghost sm" data-mv="wa" ${tel?'':'disabled'}>WhatsApp</button><button class="ghost sm" data-mv="mail" ${c.email?'':'disabled'}>E-mail</button><button class="ghost sm" data-mv="copy">Copier</button></div>`,'Fermer',false,'')}

/* avis : flux Google Business Profile et Immodvisor (mêmes sources que le site) */
const AV_SB='https://lvvgbfyhtoatcflsskhg.supabase.co',AV_KEY='sb_publishable_nh-Z5zfOdY3gNT1sUf58dQ_3XikyHPd';
const avAg=a=>/nathalie/i.test(a||'')?'Nathalie':'Manon';
const avHash=t=>{let h=0;for(const c of String(t))h=(h*31+c.charCodeAt(0))|0;return(h>>>0).toString(36)};
let avFluxAt=0;
async function importAvisFlux(force){if(!force&&Date.now()-avFluxAt<10*60e3)return 0;avFluxAt=Date.now();
  const get=f=>fetch(AV_SB+'/functions/v1/'+f,{headers:{apikey:AV_KEY}}).then(r=>r.ok?r.json():null).catch(()=>null);
  const[g,im]=await Promise.all([get('avis-google'),get('avis-immodvisor')]);let k=0;const lim=addTo(today(),-60);
  const meta={};if(g&&g.ok)meta.Google={note:g.note,total:g.total,comptes:g.comptes||[]};if(im&&im.ok)meta.Immodvisor={note:im.note,total:im.total,comptes:im.comptes||[]};
  if(Object.keys(meta).length){const old=(CFG.meta&&CFG.meta.avisFlux)||{};if(JSON.stringify(old)!==JSON.stringify(meta)){try{await db.doc('config/meta').set(Object.assign({},CFG.meta||{},{avisFlux:meta}))}catch(_){}}}
  for(const[pl,o]of [['Google',g],['Immodvisor',im]]){if(!o||!o.ok)continue;
    for(const v of o.avis||[]){const ag=avAg(v.agent);const au=String(v.auteur||'').trim();if(!au&&!v.texte)continue;
      const ex=S.avis.find(a=>a.plateforme===pl&&a.agent===ag&&norm(a.auteur)===norm(au)&&(pl==='Google'||a.date===v.date_avis||norm(a.texte).slice(0,40)===norm(v.texte).slice(0,40)));
      if(ex){if(v.texte&&(!ex.texte||/\.\.\.$|…$/.test(ex.texte)||(ex.notes||'').includes('traduit')))await put('avis',ex.id,{texte:v.texte},{log:false});continue}
      const id=(pl==='Google'?'gf-':'iv-')+avHash(ag+'|'+au+'|'+(v.date_avis||'')+'|'+String(v.texte||'').slice(0,30));if(byId('avis',id))continue;
      await put('avis',null,{date:v.date_avis||today(),plateforme:pl,agent:ag,note:String(v.note||''),auteur:au,texte:v.texte||'',statut:(v.date_avis||'')>=lim?'À répondre':'À vérifier',
        lien:pl==='Google'?'https://business.google.com/reviews':'https://pro.immodvisor.com/',notes:'Repris de la fiche '+pl+' le '+dfr(today())+'.'},{id,log:false});k++}}
  return k}

/* nouveaux avis : toast, notification système et compteur dans le menu */
const AVN_K='lc_avis_vus';
function avisNotifPerm(){if(desk&&desk.notification)return notifOK?'granted':'default';return('Notification' in window)?Notification.permission:'unsupported'}
async function avisNotifShow(title,body){
  if(desk&&desk.notification){if(notifOK)desk.notification.show({title,body}).catch(()=>{});return}
  if(!('Notification' in window)||Notification.permission!=='granted')return;
  const opt={body,icon:'icon.png',badge:'icon.png',tag:'lc-avis',renotify:true,data:{url:location.href.split('#')[0]+'#avis'}};
  try{const reg=navigator.serviceWorker&&await navigator.serviceWorker.getRegistration();if(reg){await reg.showNotification(title,opt);return}}catch(_){}
  try{const n=new Notification(title,opt);n.onclick=()=>{window.focus();location.hash='#avis';n.close()}}catch(_){}}
function checkNewAvis(){if(!loaded||!Array.isArray(S.avis))return;const ids=S.avis.map(a=>a.id);let vus=null;try{vus=JSON.parse(localStorage.getItem(AVN_K)||'null')}catch(_){}
  if(!Array.isArray(vus)){try{localStorage.setItem(AVN_K,JSON.stringify(ids))}catch(_){}return}
  const set=new Set(vus);const nv=S.avis.filter(a=>!set.has(a.id));if(!nv.length)return;
  try{localStorage.setItem(AVN_K,JSON.stringify([...new Set(vus.concat(ids))].slice(-3000)))}catch(_){}
  const M=nv.filter(mine).filter(a=>a.statut!=='À vérifier');if(!M.length)return;
  const one=a=>`${a.plateforme||'Avis'}${a.note?' '+a.note+'★':''} · ${a.auteur||'Anonyme'}`;
  const title=M.length>1?M.length+' nouveaux avis clients':'Nouvel avis '+(M[0].plateforme||'client')+(M[0].note?' · '+M[0].note+'★':'');
  const body=M.length>1?M.map(one).join('\n'):((M[0].auteur||'Anonyme')+(M[0].agent?' (fiche de '+M[0].agent+')':'')+(M[0].texte?' : « '+String(M[0].texte).slice(0,140)+(String(M[0].texte).length>140?'…':'')+' »':''));
  toast(title+(M.length===1?' · '+(M[0].auteur||''):''),9000);avisNotifShow(title,body)}
document.addEventListener('click',async e=>{const b=e.target.closest&&e.target.closest('[data-avnotif]');if(!b)return;e.preventDefault();
  try{if(desk&&desk.permissions){const r=await desk.permissions.request(['notifications']);notifOK=r.notifications==='granted'}
    else if('Notification' in window)await Notification.requestPermission();
    const ok=avisNotifPerm()==='granted';toast(ok?'Vous serez prévenue à chaque nouvel avis':'Notifications refusées');
    if(ok)avisNotifShow('Notifications des avis activées','Un message apparaîtra ici à chaque nouvel avis Google ou Immodvisor.')}
  catch(_){toast('Impossible d\'activer les notifications sur cet appareil')}
  if(page()==='avis')render()},true);

/* notaires : annuaire et dates reprises de l'agenda */
const estNotaire=c=>c&&(c.categorie==='Notaires'||/@notaires\.fr$/i.test(c.email||'')||/^notaire\b/i.test(c.nom||''));
function notaireDe(txt){const t=norm(txt);if(!t)return null;const N=S.contacts.filter(estNotaire);
  return N.find(c=>{const w=norm(c.nom||'').split(/\s+/).filter(x=>x.length>2&&!['notaire','nantes','pornichet','baule','turballe','sable','madame','monsieur'].includes(x));return w.length&&w.some(x=>new RegExp('\\b'+x+'\\b').test(t))})||null}
function datesAgendaVente(b){const V=[...(b.vendeurs||[])].map(id=>byId('contacts',id)).filter(Boolean);const noms=V.map(c=>norm(c.nom||'').split(/\s+/)[0]).filter(x=>x&&x.length>=3);
  const rue=norm(String(b.adresse||'').replace(/^\d+\s*(bis|ter)?\s*/i,'')).split(/\s+/).filter(x=>x.length>3).slice(-2).join(' ');
  const lie=r=>{if(r.bienId)return r.bienId===b.id;const t=norm([r.titre,r.lieu,r.notes].join(' '));return noms.some(n=>new RegExp('\\b'+n).test(t))||(rue&&t.includes(rue))};
  const out={promesse:null,acte:null,notaire:''};const R=S.rdv.filter(r=>r.date&&lie(r));
  for(const[k,re]of [['acte',/acte|authentique/],['promesse',/compromis|promesse/]]){
    const L=R.filter(r=>{const t=norm((r.type||'')+' '+(r.titre||''));return re.test(t)&&!/revisite|visite/.test(norm(r.titre||''))&&(k==='acte'||!/acte|authentique/.test(t))}).sort((x,y)=>String(y.maj||'').localeCompare(String(x.maj||'')));
    if(L.length){const toutes=[...new Set(L.map(r=>r.date))].sort();out[k]={date:L[0].date,heure:L[0].heure||'',toutes}}
    const m=R.map(r=>(r.titre||'')+' '+(r.lieu||'')).join(' ').match(/(?:ma[iî]tre|\bme)\s+([A-ZÉÈ][\wÀ-ÿ'-]+)/i);if(m&&!out.notaire)out.notaire='Maître '+m[1]}
  return out}
function annuaireNotaires(){const N=S.contacts.filter(estNotaire).sort(byNom);
  return`<div class="card" style="margin-top:22px"><h3>Annuaire des notaires <span class="sub" style="font:500 13px Montserrat">${N.length||''}</span>${canWrite?`<button class="more" data-new="contacts" data-preset='${esc(JSON.stringify({categorie:'Notaires'}))}'>+ Ajouter un notaire</button>`:''}</h3>
   ${N.length?`<div class="nannu">${N.map(c=>`<div class="nb"><div class="b" data-open="contacts" data-id="${esc(c.id)}" style="cursor:pointer">${esc((c.civilite?c.civilite+' ':'')+cName(c))}</div>${coordLines(c)}</div>`).join('')}</div>`:'<div class="sub">Aucun notaire dans vos contacts : ajoutez-les avec la catégorie « Notaires ».</div>'}</div>`}

/* vente : « à distance » et coordonnées des notaires */
function trDeps(){const f=$('#dForm');if(!f)return;['compDist','acteDist'].forEach(k=>{const v=f.elements[k]&&f.elements[k].value;f.querySelectorAll('label.dep-'+k).forEach(l=>l.hidden=v!=='Oui')});
  ['notaireVendeur','notaireAcquereur'].forEach(k=>{const i=f.elements[k];if(!i||i.list)return;let dl=document.getElementById('dlNot');if(!dl){dl=document.createElement('datalist');dl.id='dlNot';document.body.appendChild(dl)}
    dl.innerHTML=S.contacts.filter(estNotaire).sort(byNom).map(c=>`<option value="${esc(notNom(c))}">`).join('');i.setAttribute('list','dlNot')})}
const notNom=c=>{const n0=String(c.nom||'').replace(/^notaire\s+/i,'');return/^ma[iî]tre/i.test(n0)?n0:'Maître '+[c.prenom,n0].filter(Boolean).join(' ')};
document.addEventListener('change',e=>{const t=e.target;if(!D||D.c!=='transactions'||!t.name)return;if(t.name==='compDist'||t.name==='acteDist')trDeps();
  const M={notaireVendeur:['notVendTel','notVendMail','notVendAdr'],notaireAcquereur:['notAcqTel','notAcqMail','notAcqAdr']}[t.name];if(!M)return;const c=notaireDe(t.value);if(!c)return;const f=$('#dForm');
  const v=[c.tel||'',c.email||'',[c.adresse,[c.cp,c.ville].filter(Boolean).join(' ')].filter(Boolean).join(', ').replace(/\s+/g,' ')];M.forEach((k,i)=>{if(f.elements[k]&&!f.elements[k].value.trim()&&v[i]){f.elements[k].value=v[i];f.elements[k].classList.add('flash');setTimeout(()=>f.elements[k].classList.remove('flash'),900)}})});

/* ---------- documents de la vente : offre, promesse / compromis, acte (dépôt + lecture du PDF) ---------- */
const PIECES=[['offre','Offre d\'achat','Offres d\'achat'],['confVend','Confirmation d\'offre – vendeur','Offres d\'achat'],['confAcq','Confirmation d\'offre – acquéreur','Offres d\'achat'],['promesse','Promesse / compromis','Compromis'],['acte','Acte authentique','Documents notariés']];
const PIECE_RX={offre:/^(?!.*confirm).*offre/i,confVend:/confirm.*vendeur/i,confAcq:/confirm.*acqu/i,promesse:/promesse|compromis|avant[- ]contrat/i,acte:/acte|authentique/i};
function docsPiece(tr,k){if(!tr||!tr.id)return[];const P=PIECES.find(x=>x[0]===k);
  return S.documents.filter(d=>d.assetId&&d.transactionId===tr.id&&(d.piece===k||(!d.piece&&d.categorie===P[2])||(!d.piece&&!d.categorie&&PIECE_RX[k].test(d.nom||'')))).sort((a,b)=>String(a.creeLe||'').localeCompare(String(b.creeLe||'')))}
function pieceCard(r){const m=r.bienId&&S.mandats.find(x=>x.bienId===r.bienId);const md=m?docsMandat(m):[];
  const row=(lab,docs,k)=>`<div class="pcr"><span class="pcl">${esc(lab)}</span><span class="eyes">${docs.map(d=>eyeBtn(d,docs.length>1?dfr(d.creeLe):'')).join('')}</span>${docs.length?'':'<span class="sub">Pas encore déposé</span>'}<span class="g"></span>${k&&canWrite&&r.id&&docs.length&&/pdf/i.test(docs[docs.length-1].mime||'pdf')?`<button class="ghost sm" data-tread="${esc(docs[docs.length-1].id)}" title="Relire le document et proposer les informations à reporter">Relire</button>`:''}${k&&canWrite&&assets&&r.id?`<button class="ghost sm" data-tpiece="${k}">${ico('up')} ${docs.length?'Ajouter une version':'Déposer le PDF'}</button>`:''}</div>`;
  return`<div class="card rel pcard" style="margin-bottom:12px"><h3>Documents de la vente</h3>
   ${row('Mandat de vente',md,'')}${PIECES.map(([k,l])=>row(l,docsPiece(r,k),k)).join('')}
   <div class="sub" style="margin-top:8px">${r.id?'En déposant le PDF, la fiche se remplit à partir du document : vous vérifiez avant d\'enregistrer. Rien n\'est remplacé sans votre accord.':'Enregistrez d\'abord la vente pour pouvoir déposer ses documents.'}</div></div>`}

/* lecture */
const deacc=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const MOIS_FR=['janvier','fevrier','mars','avril','mai','juin','juillet','aout','septembre','octobre','novembre','decembre'];
const NW={un:1,une:1,premier:1,deux:2,trois:3,quatre:4,cinq:5,six:6,sept:7,huit:8,neuf:9,dix:10,onze:11,douze:12,treize:13,quatorze:14,quinze:15,seize:16,vingt:20,trente:30,quarante:40};
function wnum(s){const t=String(s).toLowerCase().split(/[\s\-]+/).filter(x=>x&&x!=='et');if(!t.length)return NaN;let n=0;for(const w of t){if(!(w in NW))return NaN;n+=NW[w]}return n}
const NWRX='(?:et|un|une|premier|deux|trois|quatre|cinq|six|sept|huit|neuf|dix|onze|douze|treize|quatorze|quinze|seize|vingt|trente)';
const MRX='(janvier|fevrier|mars|avril|mai|juin|juillet|aout|septembre|octobre|novembre|decembre)';
const YRX=`(deux mille(?:[\\s\\-]+${NWRX})*)`;
function allDates(lo,y0=2015,y1=2040){const out=[],ok=(y,m,d)=>y>=y0&&y<=y1&&m>0&&m<13&&d>0&&d<32,add=(i,y,m,d)=>{if(ok(y,m,d))out.push({i,iso:`${y}-${pad(m)}-${pad(d)}`})};
  for(const x of lo.matchAll(/\b(\d{1,2})\s*[\/.\-]\s*(\d{1,2})\s*[\/.\-]\s*(\d{4})\b/g))add(x.index,+x[3],+x[2],+x[1]);
  for(const x of lo.matchAll(/\b(\d{4})-(\d{2})-(\d{2})\b/g))add(x.index,+x[1],+x[2],+x[3]);
  for(const x of lo.matchAll(new RegExp(`\\b(\\d{1,2}|1er)\\s+${MRX}\\s+(\\d{4})\\b`,'g')))add(x.index,+x[3],MOIS_FR.indexOf(x[2])+1,parseInt(x[1]));
  for(const x of lo.matchAll(new RegExp(`\\b((?:${NWRX}[\\s\\-]+){0,3}${NWRX})\\s+${MRX}\\s+${YRX}`,'g')))add(x.index,2000+(wnum(x[3].slice(10))||0),MOIS_FR.indexOf(x[2])+1,wnum(x[1]));
  for(const x of lo.matchAll(new RegExp(`l['’ ]\\s*an\\s+${YRX}\\s*,?\\s*(?:et\\s+)?le\\s+((?:${NWRX}[\\s\\-]+){0,3}${NWRX})\\s+${MRX}`,'g')))add(x.index,2000+(wnum(x[1].slice(10))||0),MOIS_FR.indexOf(x[3])+1,wnum(x[2]));
  return out.sort((a,b)=>a.i-b.i)}
function dateAfter(lo,D,rx,win=250){const g=new RegExp(rx.source,'g');for(const m of lo.matchAll(g)){const a=m.index,b=a+m[0].length+win;const d=D.find(x=>x.i>=a&&x.i<=b);if(d)return d.iso}return''}
const RX_EUR=/(\d{1,3}(?:[\s.\u00a0\u202f]\d{3})+|\d{4,7})(?:,\d{1,2})?\s*(?:€|euros?\b|eur\b)/;
function priceAfter(lo,rx,win=180,min=10000){const g=new RegExp(rx.source,'g');for(const m of lo.matchAll(g)){const s=lo.slice(m.index,m.index+m[0].length+win);const p=s.match(RX_EUR);if(p){const v=+p[1].replace(/\D/g,'');if(v>=min)return v}}return''}
function personsIn(flat){const RX_P=/(Monsieur|Madame|Mademoiselle|M\.|Mme\.?|Mlle\.?)\s+((?:[A-ZÀ-Ÿ][A-ZÀ-Ÿa-zà-ÿ'’\-]+\s+){0,4}[A-ZÀ-Ÿ][A-ZÀ-Ÿa-zà-ÿ'’\-]+)/g;const out=[],seen=new Set(),hits=[...flat.matchAll(RX_P)];
  hits.forEach((h,k)=>{let words=h[2].split(/\s+/);const cut=words.findIndex(w=>/^(n[ée]e?|demeurant|domicili|[ée]pou|veu|c[ée]libat|agissant|repr[ée]sent|de|du|et|ou|ci|son|sa|ses|aux?|qui|les?|la|vendeurs?|acqu[ée]reurs?|promettants?|b[ée]n[ée]ficiaires?|prix|retrait[ée]e?|profession)$/i.test(w));if(cut>=0)words=words.slice(0,cut);if(!words.length)return;
    const up=words.filter(w=>w.length>1&&w===w.toUpperCase()),lo=words.filter(w=>!(w.length>1&&w===w.toUpperCase()));if(!up.length&&words.length<2)return;
    const nom0=up.length?up.join(' '):words[words.length-1],prenom=up.length?lo.join(' '):words.slice(0,-1).join(' ');
    if(/^(morel|chaudet|chaudet morel|toussaint)$/i.test(norm(nom0)))return;if(/immo|soci[ée]t[ée]|\bsas\b|sarl|notaire|vendeur|acqu[ée]reur|promettant|b[ée]n[ée]ficiaire/i.test(nom0+' '+prenom))return;
    const key=norm(nom0+' '+prenom);if(seen.has(key))return;seen.add(key);
    const p={civilite:/^(Monsieur|M\.)/i.test(h[1])?'Monsieur':'Madame',nom:nom0.toUpperCase()===nom0?nom0.charAt(0)+nom0.slice(1).toLowerCase().replace(/([\s\-'’])(\p{L})/gu,(m2,x,y)=>x+y.toUpperCase()):nom0,prenom:capW(prenom)};
    const end=k+1<hits.length?hits[k+1].index:flat.length,seg=flat.slice(h.index,Math.min(end,h.index+700));
    const da=seg.match(/(?:demeurant|domicili[ée]e?s?|r[ée]sidant)\s*(?:à|au|aux|:)?\s*([\s\S]{0,200})/i);const aa=da?da[1].match(RX_ADR):null;if(aa){p.adresse=cleanAdr(aa[1]);p.cp=aa[2];p.ville=capW(aa[3].trim())}
    else{const a2=seg.match(/(?:demeurant|domicili[ée]e?s?|r[ée]sidant)\s+(?:à|a|au)\s+([A-ZÀ-Ÿ][A-ZÀ-Ÿa-zà-ÿ'’\- ]{1,40}?)\s*\((\d{5})\)\s*,?\s*([^.;]{3,90}?)\s*(?=[.;]|$)/);if(a2){p.adresse=cleanAdr(a2[3]);p.cp=a2[2];p.ville=capW(a2[1].trim())}}
    const tl=seg.match(RX_TEL);if(tl)p.tel=tl[0].replace(/[^\d+]/g,'').replace(/^\+33/,'0').replace(/(\d{2})(?=\d)/g,'$1 ').trim();
    const ml=seg.match(RX_MAIL);if(ml&&!/lacabane|3gimmo|notaires\.fr/i.test(ml[0]))p.email=ml[0].toLowerCase();
    const lw=words[words.length-1],ne=seg.indexOf(lw)+lw.length;Object.assign(p,etatCivil(seg,ne));
    out.push({p,i:h.index})});return out}
function etatCivil(seg,ne){const sl=deacc(seg).toLowerCase(),o={};
  const b=sl.match(/\bnee?s?\s+(?=le\s|a\s|au\s)/);if(b){const z=sl.slice(b.index,b.index+170),D=allDates(z,1900,2014);if(D.length)o.dateNaissance=D[0].iso;
    const l=z.match(/\ba(?:u)?\s+([a-z][a-z'’\- ]{1,40}?(?:\s*\([^)]{1,30}\))?)(?=\s*[,;.]|\s+(?:le\s|de nationalit|demeurant|domicili|marie|celib|pacs|divorc|veu|profession|ci-apr|et\s))/);
    if(l){const a=b.index+l.index+l[0].indexOf(l[1]);o.lieuNaissance=seg.slice(a,a+l[1].length).trim().replace(/^[^a-zà-ÿ(]+(?=\(|$)/,w=>capW(w.trim())+' ').replace(/\s+\(/,' (').trim()}}
  o.situationFamiliale=/\bcelibataire/.test(sl)?'Célibataire':/\bdivorce/.test(sl)?'Divorcé(e)':/\bveu(?:f|ve)\b/.test(sl)?'Veuf / veuve':/\bpacse|pacte civil de solidarite/.test(sl)?'Pacsé(e)':/\bmarie(?:e|\(e\))?s?\b|\bepou(?:x|se)\b/.test(sl)?'Marié(e)':/concubin/.test(sl)?'En concubinage':'';
  const r=sl.match(/sous\s+le\s+regime\s+([^,;.]{3,90})/);if(r){const a=r.index+r[0].indexOf(r[1]);o.regimeMatrimonial='Régime '+seg.slice(a,a+r[1].length).trim()}else if(/sans\s+contrat\s+(?:de\s+mariage|prealable)/.test(sl))o.regimeMatrimonial='Régime légal (sans contrat de mariage)';
  const pr=seg.match(/(?:profession(?:nelle)?\s*:?|exer[cç]ant\s+la\s+profession\s+d[e'’])\s*([^,;.\n]{2,60})/i);
  if(pr)o.profession=pr[1].trim();else{const c=seg.slice(ne).match(/^\s*(?:n[ée]e\s+[A-ZÀ-Ÿ'’\- ]{2,40}?)?\s*,\s*([^,;:()]{2,50}?)\s*(?=,)/);if(c&&!/\d|@/.test(c[1])&&!/^(n[ée]e?s?|demeurant|domicili|mari|[ée]pou|c[ée]libat|pacs|divorc|veu|de nationalit|ci-apr|agissant|repr|et\b|ensemble|son|sa|les?|la)/i.test(c[1]))o.profession=c[1].trim()}
  for(const k of Object.keys(o))if(!o[k])delete o[k];return o}
function rolesOf(lo,P,dflt){const R=[...lo.matchAll(/ci[- ]apres\s+(?:denomm|design|appel|nomm|qualifi)\w*\s*(?:ensemble\s*)?[«"“'\s]*(?:le|la|les|l['’])\s*['’]?\s*(vendeur|acquereur|promettant|beneficiaire|cedant|cessionnaire|acheteur|proprietaire|offrant)s?/g)];
  return P.map(x=>{const r=R.find(y=>y.index>x.i&&y.index-x.i<2500);let role=r?(/vendeur|promettant|cedant|proprietaire/.test(r[1])?'v':'a'):'';
    if(!role){const back=lo.slice(Math.max(0,x.i-250),x.i),L=w=>Math.max(...w.map(k=>back.lastIndexOf(k)));const v=L(['vendeur','appartenant','proprietaire','promettant']),a=L(['acquereur','acheteur','beneficiaire','offre de','offre faite par','formulee par','propose par']),so=back.lastIndexOf('soussign');
      role=so>v&&so>a?(dflt||'a'):v>a?'v':a>v?'a':dflt}
    return Object.assign({role},x)}).filter(x=>x.role)}
function notairesIn(flat,lo){const out=[];for(const m of flat.matchAll(/(?:Ma[îi]tre|\bMe\.?)\s+((?:[A-ZÀ-Ÿ][A-Za-zÀ-ÿ'’\-]+\s+){0,3}[A-ZÀ-Ÿ][A-Za-zÀ-ÿ'’\-]+)/g)){
    const around=lo.slice(Math.max(0,m.index-80),m.index+m[0].length+160);if(!/notaire/.test(around))continue;
    let w=m[1].split(/\s+/);const cut=w.findIndex(x=>/^(notaire|associ|membre|titulaire|soussign|r[ée]dacteur|de|du|et|à|avec|office)/i.test(x));if(cut>=0)w=w.slice(0,cut);if(!w.length)continue;
    const nom='Maître '+w.map(x=>x===x.toUpperCase()&&x.length>1?x:capW(x)).join(' ');if(out.some(o=>norm(o.nom)===norm(nom)))continue;
    const ctx=lo.slice(Math.max(0,m.index-220),m.index+m[0].length+220);const v=/vendeur|promettant|cedant/.test(ctx),a=/acquereur|beneficiaire|cessionnaire|acheteur/.test(ctx);
    out.push({nom,role:v&&!a?'v':a&&!v?'a':''})}
  out.forEach(o=>{if(!o.role)o.role=out.some(x=>x.role==='v')?'a':'v'});return out}
function signersOf(raw){const out=[];const t=String(raw||'');
  for(const m of t.matchAll(/First name\s+([^\n]+?)\s*\n+\s*Last name\s+([^\n]+?)\s*\n[\s\S]{0,400}?Email address\s+(\S+@\S+)[\s\S]{0,200}?Phone number\s+(\+?[\d ]{9,16}\d)/g)){
    const nom0=m[2].trim(),tel=m[4].replace(/\s/g,'').replace(/^\+33/,'0').replace(/(\d{2})(?=\d)/g,'$1 ');
    out.push({p:{nom:nom0.toUpperCase()===nom0?capW(nom0):nom0,prenom:capW(m[1].trim()),email:m[3].toLowerCase(),tel}})}
  const d=t.match(/Signature process completed at\s+(\d{4})-(\d{2})-(\d{2})/);return{list:out,date:d?`${d[1]}-${d[2]}-${d[3]}`:''}}
function parsePiece(kind,raw){const flat=String(raw||'').replace(/\r/g,'').replace(/\s*\n\s*/g,' ').normalize('NFC'),lo=deacc(flat).toLowerCase(),D=allDates(lo),o={};
  const signe=()=>{let d='';for(const m of lo.matchAll(/fait\s+(?:a|en)\s+[^,]{1,60}?,?\s+le\b|sign[ee]s?\s+electroniquement\s+le|date\s+de\s+(?:la\s+)?signature\s*:?/g)){const x=D.find(y=>y.i>=m.index&&y.i<=m.index+m[0].length+40);if(x)d=x.iso}
    if(d)return d;const L=D.filter(x=>!/jusqu|avant le|au plus tard|valable|expir|limite/.test(lo.slice(Math.max(0,x.i-45),x.i)));return L.length?L[L.length-1].iso:''};
  if(kind==='offre'){o.dateOffre=signe();
    o.prixOffre=priceAfter(lo,/propos(?:e|ons)\s+(?:d['’ ]\s*acquerir|d['’ ]\s*acheter|la\s+somme|le\s+prix|un\s+prix)|offre\s+d['’ ]\s*achat\s+(?:au\s+prix|pour\s+un\s+montant|d['’ ]\s*un\s+montant|a\s+hauteur)|montant\s+de\s+(?:l['’ ]\s*|mon\s+|notre\s+)offre|pour\s+(?:la|un)\s+(?:somme|montant|prix)\s+(?:global\s+)?de|au\s+prix\s+(?:net\s+vendeur\s+)?de/)}
  if(kind==='confVend'||kind==='confAcq'){const pr=priceAfter(lo,/accept\w*\s+(?:l['’ ]\s*)?offre|offre\s+d['’ ]\s*achat|au\s+prix\s+(?:net\s+vendeur\s+)?de|pour\s+(?:la|un)\s+(?:somme|montant|prix)\s+(?:global\s+)?de|prix\s+de/);
    if(pr){if(kind==='confVend')o.prixAccepte=pr;else o.prixOffre=pr}if(kind==='confAcq')o.dateOffre=signe()}
  if(kind==='promesse'){const lan=D.find(x=>/l['’ ]\s*an\s+deux mille/.test(lo.slice(x.i,x.i+20)));const d=lan?lan.iso:signe();if(/promesse\s+unilat/.test(lo))o.datePromesse=d;else if(/compromis|synallagm/.test(lo))o.dateCompromis=d;else o.datePromesse=d;
    o.prixAccepte=priceAfter(lo,/moyennant\s+(?:le\s+)?prix|prix\s+de\s+vente|prix\s+principal|pour\s+le\s+prix|au\s+prix\s+de/);
    o.dateSignature=dateAfter(lo,D,/promesse\s+(?:de\s+vente\s+)?est\s+consentie\s+pour\s+une\s+duree\s+expirant|reiteration\s+(?:des\s+presentes\s+)?(?:devra|aura|interviendra)|reiteree?s?\s+par\s+acte|acte\s+authentique\s+(?:devra|sera|interviendra)|signature\s+de\s+l['’ ]\s*acte\s+authentique\s+(?:devra|aura|interviendra)/,200);
    o.datePret=dateAfter(lo,D,/obtention\s+d[^.]{0,70}?(?:offres?|prets?)\b[^.]{0,40}?au\s+plus\s+tard|condition\s+suspensive\s+d['’ ]\s*obtention/,300);
    o.honoraires=priceAfter(lo,/doit\s+a\s+l['’ ]\s*agence\s+une\s+remuneration|frais\s+de\s+negociation|(?:honoraires|commission|remuneration)\s+(?:de\s+|du\s+)?(?:l['’ ]\s*)?(?:agence|agent|intermediaire|mandataire|negociat|3g)/,200,500)}
  if(kind==='acte'){const a=D.find(x=>/l['’ ]\s*an\s+deux mille/.test(lo.slice(x.i,x.i+20)));o.dateSignature=a?a.iso:signe();
    o.prixAccepte=priceAfter(lo,/moyennant\s+(?:le\s+)?prix|prix\s+de\s+vente|prix\s+principal|pour\s+le\s+prix|au\s+prix\s+de/)}
  if(kind!=='acte'&&kind!=='confVend'){const sans=/sans\s+(?:recours\s+a\s+(?:un|aucun)\s+)?pret|ne\s+pas\s+(?:avoir\s+)?recour\w*\s+a\s+(?:un|aucun)\s+pret|paiement\s+comptant|au\s+moyen\s+de\s+(?:ses|leurs)\s+(?:fonds|deniers)\s+propres/.test(lo);
    const pm=priceAfter(lo,/fonds\s+empruntes|montant\s+maxim\w*\s+de\s+la\s+somme\s+emprunt\w*/,80,1000)||priceAfter(lo,/(?:pret|emprunt)s?\s+(?:immobilier\s+)?(?:d['’ ]\s*un\s+)?(?:montant\s+)?(?:maximum\s+|principal\s+)?(?:de|d['’ ]\s*un\s+montant)/,120,1000);
    const ap=priceAfter(lo,/fonds\s+personnels/,60,500)||priceAfter(lo,/apport\s+personnel\s+(?:de|d['’ ]\s*un\s+montant|:)|apport\s+de\s+fonds\s+propres|fonds\s+propres|deniers\s+(?:personnels|propres)|epargne\s+personnelle|au\s+moyen\s+de\s+(?:ses|leurs)\s+(?:fonds|deniers)/,100,500);
    const du=lo.match(/duree\s+maxim\w*\s+(?:de\s+)?(?:remboursement|du\s+pret)\s*:?\s*(\d{1,2})\s+ans/)||lo.match(/(?:pret|emprunt)[^.]{0,260}?(?:duree|sur)\s+(?:maximale\s+|maximum\s+)?(?:de\s+)?(\d{1,2})\s+ans/),tx=lo.match(/taux\s+(?:nominal\s+)?d['’ ]\s*interet\s+maxim\w*\s*:?\s*(\d{1,2}(?:[,.]\d{1,3})?)\s*%/)||lo.match(/(?:pret|emprunt)[^.]{0,320}?taux[^%]{0,70}?(\d{1,2}(?:[,.]\d{1,3})?)\s*%/);
    if(pm)o.montantPret=pm;else if(sans)o.montantPret=0;if(ap&&ap!==pm)o.apportPerso=ap;if(du&&pm)o.dureePret=+du[1];if(tx&&pm)o.tauxPret=+tx[1].replace(',','.');
    const t=[];if(ap&&ap!==pm)t.push('Apport personnel de '+fmtNum(ap)+' €');if(pm)t.push('Prêt de '+fmtNum(pm)+' €'+(o.dureePret?' sur '+o.dureePret+' ans':'')+(o.tauxPret?' au taux maximum de '+String(o.tauxPret).replace('.',',')+' %':''));else if(sans)t.push('Sans prêt (fonds propres)');if(o.datePret)t.push('obtention au plus tard le '+dfr(o.datePret));if(t.length)o.conditions=t.join(', ')}
  const P=rolesOf(lo,personsIn(flat),kind==='offre'||kind==='confAcq'?'a':kind==='confVend'?'v':'');o.acquereurs=P.filter(x=>x.role==='a').map(x=>x.p);o.vendeurs=P.filter(x=>x.role==='v').map(x=>x.p);
  for(const L of [o.acquereurs,o.vendeurs]){const w=L.find(p=>p.adresse);if(w)L.forEach(p=>{if(!p.adresse){p.adresse=w.adresse;p.cp=w.cp;p.ville=w.ville}});
    const s2=L.find(p=>/Mari|Pacs/.test(p.situationFamiliale||''));if(s2&&L.length===2)L.forEach(p=>{if(!p.situationFamiliale)p.situationFamiliale=s2.situationFamiliale;if(!p.regimeMatrimonial&&s2.regimeMatrimonial)p.regimeMatrimonial=s2.regimeMatrimonial})}
  const SG=signersOf(raw);if(SG.list.length){const dfl=kind==='confVend'?'v':kind==='offre'||kind==='confAcq'?'a':'';
    const all=[...o.acquereurs,...o.vendeurs];
    SG.list.forEach(({p})=>{const k=norm(p.nom),pre=norm(p.prenom).split(' ')[0];const hit=all.find(x=>norm(x.nom)===k&&(!pre||norm(x.prenom).split(' ')[0]===pre));
      if(hit){if(!hit.tel)hit.tel=p.tel;if(!hit.email)hit.email=p.email}else if(dfl)(dfl==='v'?o.vendeurs:o.acquereurs).push(p)});
    if(SG.date&&(kind==='offre'||kind==='confAcq')&&!/\d/.test(String(o.dateOffre||'').slice(0,0))&&(!o.dateOffre||flat.length<8000))o.dateOffre=SG.date}
  const N=notairesIn(flat,lo);const nv=N.find(x=>x.role==='v'),na=N.find(x=>x.role==='a');if(nv)o.notaireVendeur=nv.nom;if(na&&(!nv||na.nom!==nv.nom))o.notaireAcquereur=na.nom;
  for(const k of Object.keys(o))if(o[k]===''||o[k]==null||(Array.isArray(o[k])&&!o[k].length))delete o[k];return o}
const fmtNum=v=>String(Math.round(+v)).replace(/\B(?=(\d{3})+(?!\d))/g,'\u202f');

/* dépôt + vérification */
let PIM=null;
async function importPiece(kind){if(!canWrite||!assets||!D||D.c!=='transactions'||!D.id)return;const tr=byId('transactions',D.id);if(!tr)return;
  const files=await pickFiles('application/pdf,image/*',false);const f=files[0];if(!f)return;const P=PIECES.find(x=>x[0]===kind);
  let docId='';try{toast('Envoi de '+f.name+'…');const r=await assets.upload(f,{type:f.type||'application/pdf'});
    docId=await put('documents',null,{nom:P[1]+' – '+(lbl('biens',tr.bienId)||f.name.replace(/\.[^.]+$/,'')),categorie:P[2],piece:kind,agent:tr.agent||defAgent(),assetId:r.id,fichier:f.name,mime:r.contentType,taille:r.sizeBytes,transactionId:tr.id,bienId:tr.bienId||''},{log:false})}
  catch(e){toast(upErr(e));return}
  let o={},txt='';if(/pdf/i.test(f.type)||/\.pdf$/i.test(f.name)){toast('Lecture du document…');try{txt=await pdfText(f);o=parsePiece(kind,txt)}catch(_){}}
  if(txt.replace(/\s/g,'').length<80){toast('Document ajouté. Il semble scanné : le texte ne peut pas être lu, complétez la fiche à la main.');openWhenReady('transactions',tr.id);return}
  const rows=pieceRows(tr,o,kind);if(!rows.length){toast('Document ajouté. Rien de nouveau à reprendre dans la fiche.');openWhenReady('transactions',tr.id);return}
  PIM={tr,rows,kind,file:f.name};pimShow()}
const PERS_K=['civilite','nom','prenom','dateNaissance','lieuNaissance','situationFamiliale','regimeMatrimonial','profession','adresse','cp','ville','tel','email'];
const PERS_LAB={dateNaissance:'date de naissance',lieuNaissance:'lieu de naissance',situationFamiliale:'situation familiale',regimeMatrimonial:'régime',profession:'profession',adresse:'adresse',tel:'téléphone',email:'e-mail'};
function persDetail(p){const nee=p.civilite==='Madame'?'Née':'Né';return[p.dateNaissance||p.lieuNaissance?`${nee}${p.dateNaissance?' le '+dfr(p.dateNaissance):''}${p.lieuNaissance?' à '+p.lieuNaissance:''}`:'',
  [p.situationFamiliale,p.regimeMatrimonial].filter(Boolean).join(', '),p.profession,[p.adresse,[p.cp,p.ville].filter(Boolean).join(' ')].filter(Boolean).join(', '),p.tel,p.email].filter(Boolean)}
const NUMK=/^(prix|honoraires|apportPerso|montantPret|dureePret|tauxPret)/;
function pieceRows(tr,o,kind){const rows=[],fv=(k,v)=>k.startsWith('date')?dfr(v):k==='dureePret'?v+' ans':k==='tauxPret'?String(v).replace('.',',')+' %':NUMK.test(k)?fmtNum(v)+' €':String(v);
  const lab={dateOffre:'Date de l\'offre',prixOffre:'Prix de l\'offre',datePromesse:'Date de la promesse',dateCompromis:'Date du compromis',prixAccepte:'Prix de vente accepté',honoraires:'Honoraires de la vente',dateSignature:kind==='acte'?'Date de l\'acte authentique':'Acte authentique au plus tard le',
    apportPerso:'Apport personnel',montantPret:'Emprunt',dureePret:'Durée du prêt',tauxPret:'Taux maximum',datePret:'Date limite d\'obtention du prêt',conditions:'Conditions',notaireVendeur:'Notaire du vendeur',notaireAcquereur:'Notaire de l\'acquéreur'};
  for(const k of Object.keys(lab)){if(o[k]==null)continue;const old=tr[k];if(old!=null&&old!==''&&String(old)===String(o[k]))continue;
    if(k==='notaireVendeur'||k==='notaireAcquereur'){if(old&&norm(old).includes(norm(o[k]).replace(/^maitre /,'')))continue}
    rows.push({t:'f',k,label:lab[k],val:o[k],disp:fv(k,o[k]),old:old!=null&&old!==''?fv(k,old):'',on:old==null||old===''})}
  if(kind==='acte'&&o.dateSignature&&!tr.dateActe)rows.push({t:'f',k:'dateActe',label:'Vente signée le',val:o.dateSignature,disp:dfr(o.dateSignature),old:'',on:true,hide:1});
  const b=byId('biens',tr.bienId)||{};
  const f1=x=>norm(x||'').split(' ')[0];
  const roleRow=(list,role)=>{list.slice(0,4).forEach((p,i)=>{const ex=findContact(p)||S.contacts.find(c=>!estNotaire(c)&&norm(c.nom)===norm(p.nom)&&f1(p.prenom)&&f1(c.prenom)===f1(p.prenom));
    const linked=ex&&(role==='a'?(tr.acquereurId===ex.id||(tr.coAcquereurs||[]).includes(ex.id)):(tr.vendeurId===ex.id||(b.vendeurs||[]).includes(ex.id)));
    const fill=ex?PERS_K.filter(k=>p[k]&&!ex[k]):[];if(linked&&!fill.length)return;
    const mainK=role==='a'?'acquereurId':'vendeurId',cur=tr[mainK],conflict=i===0&&cur&&(!ex||cur!==ex.id)&&!linked;
    const note=!ex?'nouveau contact':fill.length?'fiche complétée : '+fill.filter(k=>PERS_LAB[k]).map(k=>PERS_LAB[k]).join(', '):'déjà dans vos contacts';
    rows.push({t:'c',role,p,ex,fill,label:(role==='a'?'Acquéreur':'Vendeur')+(list.length>1?' '+(i+1):''),disp:[p.civilite,p.prenom,p.nom].filter(Boolean).join(' '),det:persDetail(p),note,old:conflict?'Dans la fiche : '+lbl('contacts',cur):'',on:!conflict,main:i===0&&!cur})})};
  roleRow(o.acquereurs||[],'a');roleRow(o.vendeurs||[],'v');
  const target=ETAPES.indexOf({offre:'Offre reçue',confVend:'Offre acceptée',confAcq:'Offre acceptée',promesse:'Compromis signé',acte:'Vente réalisée'}[kind]);if(target>ETAPES.indexOf(tr.etape))rows.push({t:'f',k:'etape',label:'Étape',val:ETAPES[target],disp:ETAPES[target],old:tr.etape||'',on:true});
  return rows}
function pimShow(){const{rows,kind,file}=PIM;const P=PIECES.find(x=>x[0]===kind);
  $('#mbox').innerHTML=`<h2>${esc(P[1])} : ce que j'ai lu</h2><p class="sub">Document « ${esc(file)} »${PIM.again?'':' ajouté à la vente'}. Cochez ce que vous voulez reporter dans la fiche. Ce qui est déjà renseigné et diffère du document n'est pas coché : rien n'est remplacé sans votre accord.</p>
   <div class="pim">${rows.map((r,i)=>r.hide?'':`<label class="pimr${r.old&&!r.on?' diff':''}"><input type="checkbox" data-pim="${i}" ${r.on?'checked':''}><span class="pl">${esc(r.label)}</span><span class="pv">${esc(r.disp)}${r.t==='c'?` <span class="tag ${r.ex?'ok':''}">${esc(r.note)}</span>${r.det.length?`<span class="pd">${r.det.map(esc).join('<br>')}</span>`:''}`:''}${r.old?`<span class="po">${r.t==='c'?'':'Dans la fiche : '}${esc(r.old)}</span>`:''}</span></label>`).join('')}</div>
   <p class="sub" style="margin-top:8px">Les informations des vendeurs et acquéreurs vont dans leur fiche contact (partie « État civil »). Une information déjà saisie dans une fiche contact n'est jamais remplacée.</p>
   <div class="acts" style="justify-content:flex-end;margin-top:14px"><button class="ghost" data-pimok="0">Ne rien reporter</button><button class="pri" data-pimok="1">Reporter dans la fiche</button></div>`;
  $('#modal').classList.add('on');$('#modal').onclick=null}
async function rereadPiece(docId){const d=byId('documents',docId);if(!d||!D||D.c!=='transactions')return;const tr=byId('transactions',D.id);let u=photoUrl(d.assetId);for(let i=0;!u&&i<25;i++){await new Promise(r=>setTimeout(r,200));u=photoUrl(d.assetId)}if(!tr||!u)return toast('Fichier indisponible');
  toast('Lecture du document…');let o={},txt='';try{const bl=await (await fetch(u)).blob();txt=await pdfText(new File([bl],d.fichier||'document.pdf',{type:'application/pdf'}));o=parsePiece(d.piece,txt)}catch(_){return toast('Lecture impossible')}
  if(txt.replace(/\s/g,'').length<80)return toast('Ce document semble scanné : le texte ne peut pas être lu.');
  const rows=pieceRows(tr,o,d.piece);if(!rows.length)return toast('Tout ce que contient ce document est déjà dans la fiche.');PIM={tr,rows,kind:d.piece,file:d.fichier||d.nom,again:1};pimShow()}
document.addEventListener('click',async e=>{const t=e.target.closest('[data-tpiece]');if(t){e.preventDefault();e.stopPropagation();importPiece(t.dataset.tpiece);return}
  const rr=e.target.closest('[data-tread]');if(rr){e.preventDefault();e.stopPropagation();rereadPiece(rr.dataset.tread);return}
  const b=e.target.closest('[data-pimok]');if(!b||!PIM)return;e.stopPropagation();
  if(b.dataset.pimok==='0'){$('#modal').classList.remove('on');const id=PIM.tr.id;PIM=null;openWhenReady('transactions',id);return}
  b.disabled=true;$('#mbox').querySelectorAll('[data-pim]').forEach(c=>{PIM.rows[+c.dataset.pim].on=c.checked});
  try{await pimSave()}catch(_){toast('Enregistrement impossible');b.disabled=false}},true);
async function pimSave(){const{tr,rows}=PIM;const up={},ag=tr.agent||defAgent();let nC=0;const co=[...(tr.coAcquereurs||[])],vb=[];
  for(const r of rows){if(!r.on)continue;
    if(r.t==='f'){up[r.k]=NUMK.test(r.k)?+String(r.val).replace(',','.'):r.val;
      if(r.k==='notaireVendeur'||r.k==='notaireAcquereur'){const c=notaireDe(r.val);const M=r.k==='notaireVendeur'?['notVendTel','notVendMail','notVendAdr']:['notAcqTel','notAcqMail','notAcqAdr'];
        if(c){const v=[c.tel||'',c.email||'',[c.adresse,[c.cp,c.ville].filter(Boolean).join(' ')].filter(Boolean).join(', ')];M.forEach((k,i)=>{if(v[i]&&!tr[k])up[k]=v[i]})}}
      continue}
    const p=r.p,d={};PERS_K.forEach(k=>{if(p[k])d[k]=p[k]});let cid;
    if(r.ex){cid=r.ex.id;const u={};for(const k of r.fill)u[k]=p[k];if(r.role==='v'&&['Prospect vendeur','Estimation','Archivé',''].includes(r.ex.categorie||''))u.categorie='Vendeur';if(r.role==='a'&&['Prospect acquéreur',''].includes(r.ex.categorie||''))u.categorie='Acquéreur';if(Object.keys(u).length)await put('contacts',cid,u,{log:false})}
    else{cid=await put('contacts',null,Object.assign(d,{categorie:r.role==='a'?'Acquéreur':'Vendeur',agent:ag,origine:'',creeLe:today(),notes:'Ajouté depuis '+({offre:'l\'offre d\'achat',confVend:'la confirmation d\'offre du vendeur',confAcq:'la confirmation d\'offre de l\'acquéreur',promesse:'la promesse / le compromis',acte:'l\'acte authentique'}[PIM.kind])}),{log:false});nC++}
    if(r.role==='a'){if(r.main&&!up.acquereurId)up.acquereurId=cid;else if(cid!==(up.acquereurId||tr.acquereurId)&&!co.includes(cid))co.push(cid)}
    else{if(r.main&&!up.vendeurId)up.vendeurId=cid;vb.push(cid)}}
  if(co.length!==(tr.coAcquereurs||[]).length)up.coAcquereurs=co;
  if(Object.keys(up).length)await put('transactions',tr.id,up);
  const b=byId('biens',tr.bienId);if(b&&vb.length){const nv=[...new Set([...(b.vendeurs||[]),...vb])];if(nv.length!==(b.vendeurs||[]).length)await put('biens',b.id,{vendeurs:nv},{log:false})}
  $('#modal').classList.remove('on');PIM=null;toast('Fiche complétée'+(nC?` · ${nC} contact${nC>1?'s':''} ajouté${nC>1?'s':''}`:''));openWhenReady('transactions',tr.id)}

/* ---------- annonces : rédaction à partir de la fiche descriptive du bien (format fixe) ---------- */
const ANF={bienId:'',d:null,src:'',titre:'',texte:'',dirty:false};
const anfV=(d,k)=>String((d||{})[k]??'').replace(/\s+/g,' ').trim(),anfY=(d,k)=>!!(d||{})[k];
const anfM2=x=>{const s=String(x||'').trim();if(!s)return'';if(/m²|m2/i.test(s))return s.replace(/m2/i,'m²');const v=fiN(s);return v?String(v).replace('.',',')+' m²':s};
const anfDist=x=>{const s=String(x||'').trim();if(!s)return'';if(/^\d+([.,]\d+)?$/.test(s))return s+' m';return s};
const anfFem=w=>/^(cuisine|chambre|salle|entr[ée]e|buanderie|v[ée]randa|mezzanine|arri[èe]re|pi[èe]ce|cave|lingerie|suite|biblioth|cellier|chaufferie|d[ée]pendance|grange|terrasse|loggia|piscine|cour|dalle|remise|alc[ôo]ve|souillarde|laverie|annexe)/i.test(w);
const anfVoy=w=>/^[aeéèêiîouyh]/i.test(w);
function anfPiece(d,pre){const nom=anfV(d,pre+'_nom');if(!nom)return'';const nm=/^.[A-Z]/.test(nom)?nom:nom.charAt(0).toLowerCase()+nom.slice(1);const s=anfM2(anfV(d,pre+'_surf'));const obs=anfV(d,pre+'_obs');
  return`${/^\d/.test(nm)?'':anfFem(nm)?'une ':'un '}${nm}${s?' de '+s:''}${obs&&obs.length<=60?' '+(/^[,(]/.test(obs)?obs:'('+obs.charAt(0).toLowerCase()+obs.slice(1)+')'):''}`}
const ANF_COM=/^(plage|plages|gare|march[ée]|centre|centre-ville|port|commerces?|[ée]coles?|coll[èe]ge|lyc[ée]e|mer|golf|bourg|boulangerie|supermarch[ée]|h[ôo]pital|casino|lac|remparts|marais|for[êe]t|bois|parc|place|mairie|[ée]glise|pharmacie|piste|sentier|promenade|c[ôo]te|baie|avenue|rue|boulevard|route|chemin|all[ée]e|quai|rond-point|voie|front|rivi[èe]re|centre-bourg|zone|m[ée]diath[èe]que|cin[ée]ma|thalasso|thalassoth[ée]rapie|hippodrome|a[ée]rodrome|digue|esplanade|cr[èe]che|n\s?\d|d\s?\d|rn|rd)$/i;
function anfDe(nm){nm=String(nm).trim();const w=nm.split(/[\s']/)[0];if(/^(la|le|les|l|du|des|de|d)$/i.test(w))return('de '+nm).replace(/^de le /i,'du ').replace(/^de les /i,'des ').replace(/^de de /i,'de ').replace(/^de du /i,'du ').replace(/^de des /i,'des ').replace(/^de d'/i,"d'");
  if(!ANF_COM.test(w.replace(/-.*/,'')))return(anfVoy(nm)?"d'":'de ')+nm;const l=nm.charAt(0).toLowerCase()+nm.slice(1);
  if(/^(n|d|rn|rd)\s?\d/i.test(w))return'de la '+nm;if(/s$/i.test(w))return'des '+l;if(anfVoy(l))return"de l'"+l;return(anfFem(l)||/^(plage|gare|mer|place|mairie|[ée]glise|pharmacie|piste|for[êe]t|promenade|c[ôo]te|baie|rue|route|zone|rivi[èe]re|digue|esplanade|cr[èe]che|thalasso|boulangerie|voie|front)/i.test(l)?'de la ':'du ')+l}
const anfList=a=>a.length<2?(a[0]||''):a.slice(0,-1).join(', ')+' et '+a[a.length-1];
const ANF_NIV=[['piece_rdc',8,'Au rez-de-chaussée'],['piece_etage1',7,'Au premier étage'],['piece_etage2',5,'Au deuxième étage'],['piece_sous_sol',4,'Au sous-sol'],['piece_dependance',4,'En dépendance'],['piece_autre',4,'']];
function anfType(d,b){const apt=Object.keys(d||{}).some(k=>/^ap_bien_/.test(k)&&d[k]===true&&k!=='ap_bien_autre_precision');
  if(apt){const t=anfY(d,'ap_bien_studio')?'studio':anfY(d,'ap_bien_loft')?'loft':anfY(d,'ap_bien_duplex')?'appartement en duplex':'appartement';return{t,fem:false,apt:true}}
  if(anfY(d,'bien_propriete'))return{t:'propriété',fem:true,apt:false};if(anfY(d,'bien_maison'))return{t:'maison',fem:true,apt:false};
  const au=anfV(d,'bien_autre');if(au)return{t:au.toLowerCase(),fem:anfFem(au),apt:false};
  const bt=String((b||{}).type||'bien').toLowerCase();return{t:bt,fem:/^(maison|propri|villa)/.test(bt),apt:bt==='appartement'}}
function anfGen(d,b){b=b||{};d=d||{};const T=anfType(d,b),e=T.fem?'e':'',il=T.fem?'elle':'il';
  const adr=fiSplitAdr([anfV(d,'entete_adresse'),anfV(d,'entete_adresse_2'),anfV(d,'entete_adresse_3')].filter(Boolean).join(', '));
  const villeRaw=adr.ville||b.ville||'';const vb=Object.assign({},b,{ville:villeRaw});const ville=anVille(vb)||capW(villeRaw);const com=anCom(vb);
  const pieces=fiN(d.carac_nombre_de_pieces)||n(b.pieces),ch=fiN(d.carac_nombre_de_chambres)||n(b.chambres);
  const surf=fiN(d.surface_habitable)||fiN(d.surface_carrez)||n(b.surface),terr=fiN(d.surface_terrain)||n(b.terrain);
  const style=['traditionnelle','contemporaine','architecte','charme_ancien','neo_bretonne'].find(k=>anfY(d,'construction_'+k));
  const styleTxt={traditionnelle:'traditionnelle',contemporaine:'contemporaine',architecte:'d\'architecte',charme_ancien:'de charme',neo_bretonne:'néo-bretonne'}[style]||'';
  const pp=anfY(d,'construction_plain_pied')||anfY(d,'carac_plain_pied');
  // titre
  const atouts=[];if(anfY(d,'vue_vue_mer'))atouts.push('vue mer');if(anfY(d,'exterieurs_oui_9'))atouts.push('piscine');if(!T.apt&&(fiN(d.exterieurs_surface_3)||terr))atouts.push('jardin');if(anfY(d,'exterieurs_oui_2'))atouts.push('terrasse');if(T.apt&&anfY(d,'exterieurs_oui_5'))atouts.push('balcon');if(anfY(d,'stationnement_oui'))atouts.push('garage');
  const typT=T.apt?(pieces?'Appartement T'+pieces:'Appartement'):(T.t.charAt(0).toUpperCase()+T.t.slice(1))+(pieces?' '+pieces+' pièces':'');
  const titre=`${typT}${surf?' de '+String(surf).replace('.',',')+' m²':''}${atouts.length?' avec '+anfList(atouts.slice(0,2)):''} – ${ville||'[ville]'}`;
  // 1. situation
  const rep=[];const ax=anfV(d,'env_axe');for(let i=1;i<=4;i++){const nm=anfV(d,`repere_${i}_nom`);if(!nm)continue;const ds=anfDist(anfV(d,`repere_${i}_distance`));rep.push((ds?'à '+ds+' ':'proche ')+anfDe(nm))}
  if(ax){const ds=anfDist(anfV(d,'env_axe_distance'));rep.push((ds?'à '+ds+' ':'proche ')+(/^(rue|avenue|boulevard|bd|route|chemin|allée|allee|quai|rond|voie|n\s?\d|d\s?\d|rn|rd|a\s?\d)/i.test(ax)?anfDe(ax):'de l\'axe '+ax))}
  const P=[];
  const det=T.fem?'cette':anfVoy(T.t)?'cet':'ce';
  let q=`${T.t}${styleTxt?' '+styleTxt:''}${pp&&!T.apt?' de plain-pied':''}`;if(T.apt&&pieces&&T.t==='appartement')q+=' T'+pieces;
  if(surf)q+=` de ${String(surf).replace('.',',')} m²${T.apt&&fiN(d.surface_carrez)?' (loi Carrez)':' habitables'}`;if(!T.apt&&terr)q+=` sur un terrain de ${nf.format(terr)} m²`;
  const etg=anfV(d,'etage_appartement');if(T.apt){const et=anfY(d,'config_rdc')?'en rez-de-chaussée':etg?`au ${/^1(er)?$/.test(etg)?'1er':etg.replace(/e?$/,'e').replace(/ee$/,'e')} étage${anfY(d,'config_dernier_etage')?' (dernier étage)':''}`:anfY(d,'config_dernier_etage')?'au dernier étage':'';if(et)q+=' situé '+et+(anfY(d,'ap_communes_ascenseur')?' avec ascenseur':'')}
  P.push(`Situé${e} à ${ville||'[ville]'}${com?', '+com.split(',').slice(1).join(',').trim():''}${rep.length?', '+anfList(rep):''}, venez découvrir ${det} ${q}.`.replace(/, ,/g,',').replace(/\s+/g,' '));
  // 2. construction / état
  const an=anfV(d,'annee_construction')||b.annee,etat=anfY(d,'bien_neuf')?'neuf':anfY(d,'bien_tres_bon_etat')?'en très bon état':anfY(d,'bien_bon_etat')?'en bon état':anfY(d,'bien_a_renover')?'à rénover':'';
  const mat=['parpaing','brique','pierre','beton_banche','monomur','ossature_bois'].find(k=>anfY(d,'construction_'+k));const matTxt={parpaing:'en parpaing',brique:'en brique',pierre:'en pierre',beton_banche:'en béton banché',monomur:'en monomur',ossature_bois:'à ossature bois'}[mat]||'';
  const couv=anfY(d,'construction_ardoise')?'sous ardoise':anfY(d,'construction_tuile')?'sous tuile':anfY(d,'construction_zinc')?'avec couverture en zinc':anfY(d,'construction_toit_terrasse')?'en toit-terrasse':'';
  if(an||etat||matTxt){P.push(`${an?`Construit${e} en ${an}`:`Construit${e}`}${matTxt?' '+matTxt:''}${couv&&!T.apt?' '+couv:''}, ${il} ${etat?(etat==='neuf'?'est neu'+(T.fem?'ve':'f'):etat==='à rénover'?'est à rénover':'est '+etat):'offre de beaux volumes'}.`)}
  // 3. composition par niveau
  let lvl=0;for(const[pre,max,lab]of ANF_NIV){const L=[];for(let i=1;i<=max;i++){const x=anfPiece(d,`${pre}_${i}`);if(x)L.push(x)}if(!L.length)continue;lvl++;
    const l0=pre==='piece_autre'?(anfV(d,'piece_autre_niveau')?'Au '+anfV(d,'piece_autre_niveau').toLowerCase():'Également'):lab;
    const only=lvl===1&&!ANF_NIV.slice(ANF_NIV.findIndex(x=>x[0]===pre)+1).some(([p2,m2])=>Array.from({length:m2},(_,i)=>anfV(d,`${p2}_${i+1}_nom`)).some(Boolean));
    P.push(only&&(T.apt||pre==='piece_rdc')?`${T.apt?'L\'appartement':(T.fem?'Elle':'Il')} se compose ${anfVoy(L[0].replace(/^une? /,''))?'d\'':'de '}${anfList(L)}.`.replace('de un ','d\'un ').replace('de une ','d\'une '):`${l0}, nous retrouvons ${anfList(L)}.`)}
  if(!lvl&&(pieces||ch))P.push(`${T.fem?'Elle':'Il'} offre ${pieces?pieces+' pièces':''}${pieces&&ch?' dont ':''}${ch?ch+' chambre'+(ch>1?'s':''):''}${fiN(d.carac_nb_de_salles_de_bain)?', '+fiN(d.carac_nb_de_salles_de_bain)+' salle'+(fiN(d.carac_nb_de_salles_de_bain)>1?'s':'')+' de bains':''}${fiN(d.carac_nb_de_salles_d_eau)?', '+fiN(d.carac_nb_de_salles_d_eau)+' salle'+(fiN(d.carac_nb_de_salles_d_eau)>1?'s':'')+' d\'eau':''}.`);
  const pr=[];if(anfY(d,'prestation_cave'))pr.push('une cave');if(anfY(d,'prestation_grenier'))pr.push('un grenier');if(anfY(d,'prestation_combles'))pr.push('des combles aménageables');if(pr.length)P.push(`Vous disposerez également d${pr[0].startsWith('des')?'e ':'\''}${anfList(pr)}.`.replace("d'des","de des").replace('de des','de'));
  // 4. extérieurs
  const X=[];const js=anfM2(anfV(d,'exterieurs_surface_3'));const jx=anfV(d,'exterieurs_exposition_3');
  if(!T.apt&&(js||anfY(d,'terrain_terrain')||anfY(d,'terrain_grand_terrain')||terr)){const car=[anfY(d,'surfaces_clos')?'clos':anfY(d,'surfaces_clos_en_partie')?'en partie clos':'',anfY(d,'surfaces_paysage')?'paysagé':'',anfY(d,'surfaces_arbore')?'arboré':''].filter(Boolean);X.push(`un jardin${js?' de '+js:''}${car.length?' '+anfList(car):''}${jx?' exposé '+jx.toLowerCase():''}`)}
  if(anfY(d,'exterieurs_oui_2')){const ts=anfM2(anfV(d,'exterieurs_surface')),tx=anfV(d,'exterieurs_exposition');X.push(`${fiN(d.exterieurs_nombre_2)>1?fiN(d.exterieurs_nombre_2)+' terrasses':'une terrasse'}${anfY(d,'exterieurs_couverte')?' couverte':''}${ts?' de '+ts:''}${tx?' exposée '+tx.toLowerCase():''}`)}
  if(anfY(d,'exterieurs_oui_5')){const bs=anfM2(anfV(d,'exterieurs_surface_2')),bx=anfV(d,'exterieurs_exposition_2');X.push(`${fiN(d.exterieurs_nombre_3)>1?fiN(d.exterieurs_nombre_3)+' balcons':'un balcon'}${bs?' de '+bs:''}${bx?' exposé '+bx.toLowerCase():''}`)}
  if(anfY(d,'exterieurs_oui_9')){const pc=[anfY(d,'exterieurs_chauffee')?'chauffée':'',anfY(d,'exterieurs_au_sel')?'au sel':''].filter(Boolean);const dim=anfV(d,'exterieurs_dimensions');X.push(`une piscine${pc.length?' '+pc.join(' '):''}${dim?' ('+dim+')':''}`)}
  if(anfY(d,'exterieurs_oui_4'))X.push(anfY(d,'exterieurs_bioclimatique')?'une pergola bioclimatique':'une pergola');
  if(anfY(d,'jardin_abri'))X.push('un abri de jardin');if(anfY(d,'exterieurs_oui_6'))X.push('un puits');
  const ng=fiN(d.stationnement_nombre_de_garages);if(anfY(d,'stationnement_oui')){const gt=anfY(d,'stationnement_attenant')?' attenant':anfY(d,'stationnement_independant')?' indépendant':anfY(d,'stationnement_en_sous_sol')?' en sous-sol':anfY(d,'stationnement_box_ferme')?' (box fermé)':'';X.push(ng>1?ng+' garages'+gt.replace('attenant','attenants').replace('indépendant','indépendants'):'un garage'+gt+(anfY(d,'stationnement_motorisee')?' avec porte motorisée':''))}
  const pc2=fiN(d.stationnement_nb_de_parkings_couverts),pe=fiN(d.stationnement_nb_de_parkings_exterieurs);if(pc2)X.push(pc2>1?pc2+' places de parking couvertes':'une place de parking couverte');if(pe)X.push(pe>1?pe+' places de stationnement extérieures':'une place de stationnement extérieure');
  if(X.length)P.push(`${T.apt?'Le bien dispose également':'À l\'extérieur, le bien dispose'} ${anfList(X.map(x=>/^une? /.test(x)?'d\''+x:'de '+x))}.`);
  if(T.apt){const cm=[anfY(d,'ap_communes_ascenseur')&&!/ascenseur/.test(P.join(' '))?'un ascenseur':'',anfY(d,'ap_communes_local_velos')?'un local vélos':'',anfY(d,'ap_communes_piscine_commune')?'une piscine commune':'',anfY(d,'ap_communes_jardin_commun')||anfY(d,'ap_communes_espaces_verts')?'des espaces verts':'',anfY(d,'ap_communes_gardien_concierge')?'un gardien':''].filter(Boolean);if(cm.length)P.push(`La résidence offre ${anfList(cm)}.`)}
  // 5. confort / équipements
  const chf={carac_pompe_a_chaleur:'pompe à chaleur',carac_geothermie:'géothermie',carac_gaz_de_ville:'gaz de ville',carac_gaz_citerne:'gaz (citerne)',carac_fuel:'fioul',carac_electrique_inertie:'radiateurs électriques à inertie',carac_electrique_convecteurs:'convecteurs électriques',carac_granules:'granulés',carac_bois:'bois',carac_solaire:'solaire',carac_chauffage_au_sol:'plancher chauffant',carac_collectif:'chauffage collectif'};
  const C=[];const ch1=Object.keys(chf).filter(k=>anfY(d,k)).map(k=>chf[k]);if(ch1.length)C.push(/collectif/.test(ch1[0])?ch1.join(', '):'chauffage par '+anfList(ch1));
  if(anfY(d,'clim_oui')||anfY(d,'clim_reversible')||anfY(d,'carac_climatisation_reversible'))C.push('climatisation'+(anfY(d,'clim_reversible')||anfY(d,'carac_climatisation_reversible')?' réversible':''));
  const chem=anfY(d,'cheminee_foyer_ferme')?'cheminée avec insert':anfY(d,'cheminee_foyer_ouvert')?'cheminée':anfY(d,'cheminee_poele_bois')?'poêle à bois':anfY(d,'cheminee_poele_granules')?'poêle à granulés':'';if(chem)C.push(chem);
  const vit=anfY(d,'vitrage_triple')?'triple vitrage':anfY(d,'vitrage_double')?'double vitrage':'';const hu=anfY(d,'huisseries_pvc')?'PVC':anfY(d,'huisseries_alu')?'aluminium':anfY(d,'huisseries_bois')?'bois':'';if(vit||hu)C.push(`menuiseries${hu?' '+hu:''}${vit?' '+vit:''}`);
  if(anfY(d,'occultation_electriques'))C.push('volets roulants électriques');else if(anfY(d,'occultation_roulants'))C.push('volets roulants');
  if(anfY(d,'carac_thermodynamique'))C.push('ballon thermodynamique');if(anfY(d,'equip_alarme'))C.push('alarme');if(anfY(d,'fibre_raccorde'))C.push('fibre raccordée');
  if(C.length)P.push(`Côté confort : ${anfList(C)}.`);
  const tr=anfV(d,'travaux_recents_detail');if(anfY(d,'travaux_recents_oui')&&tr)P.push(`Travaux récents : ${tr.charAt(0).toLowerCase()+tr.slice(1)}${anfV(d,'travaux_recents_annee')?' ('+anfV(d,'travaux_recents_annee')+')':''}.`);
  if(anfY(d,'dispo_occupe_locataire')&&anfV(d,'loyer_mensuel'))P.push(`Le bien est actuellement loué ${anfV(d,'loyer_mensuel')} € par mois${anfY(d,'loyer_charges_comprises')?' charges comprises':anfY(d,'loyer_hors_charges')?' hors charges':''}.`);
  const tf=fiN(d.taxes_taxe_fonciere)||n(b.taxeFonciere);if(tf)P.push(`Taxe foncière : ${anEur(tf)}.`);
  P.push('N\'hésitez pas à me contacter pour organiser une visite !');
  const ag=b.agent||defAgent();const sign=(ag==='Nathalie'?'Nathalie Chaudet-Morel':'Manon Morel')+' - Réseau 3G IMMO';
  // mentions obligatoires
  const prix=fiN(d.prix_fai)||n(b.prix),hono=fiN(d.honoraires)||(b.prix?honoBien(b):0),net=fiN(d.prix_estime_net_vendeur)||(prix&&hono?prix-hono:0);
  const dpe=(['a','b','c','d','e','f','g'].find(l=>anfY(d,'diag_dpe_'+l))||'').toUpperCase()||b.dpe||'';const M=[];
  if(prix)M.push(hono?`Prix : ${anEur(prix)} honoraires inclus, dont ${String(Math.round(hono/(net||prix-hono)*10000)/100).replace('.',',')} % TTC à la charge de l'acquéreur (${anEur(net||prix-hono)} hors honoraires).`:`Prix : ${anEur(prix)}, honoraires à la charge du vendeur.`);else M.push('Prix : [à compléter].');
  M.push(`Classe énergie : ${dpe||'[à compléter]'} – Classe climat : ${b.ges||'[à compléter]'}.`);
  if(n(b.coutEnergieMin)&&n(b.coutEnergieMax))M.push(`Dépenses annuelles d'énergie estimées pour un usage standard : entre ${anEur(b.coutEnergieMin)} et ${anEur(b.coutEnergieMax)} par an.`);
  if(anfY(d,'copro_oui')||T.apt){const lots=anfV(d,'ap_copro_nb_total_de_lots'),chg=fiN(d.ap_copro_charges_annuelles)||n(b.charges);M.push(`Copropriété de ${lots||'[nombre]'} lots, charges annuelles : ${chg?anEur(chg):'[montant]'}${anfY(d,'ap_copro_oui_2')?'. Procédure en cours contre le syndicat des copropriétaires':''}.`)}
  const ref=String(b.g3mandat||(b.ref||'').replace(/^3G-/,'')||'');if(ref)M.push('Réf. '+ref+'.');
  return{titre,texte:P.join(' ')+'\n\n'+sign+'\n\n'+M.join('\n')}}
function anfFindBien(d){const a=fiSplitAdr([anfV(d,'entete_adresse'),anfV(d,'entete_adresse_2'),anfV(d,'entete_adresse_3')].filter(Boolean).join(', '));const k=normTxt(a.adresse);if(!k)return null;
  const num=(k.match(/^\d+/)||[''])[0],rue=k.replace(/^\d+\s*(bis|ter)?\s*/,'');return S.biens.find(b=>{const x=normTxt(b.adresse);return x&&rue.length>4&&x.includes(rue.slice(0,Math.min(rue.length,18)))&&(!num||x.startsWith(num))})||null}
async function anfDeposer(){const f=(await pickFiles('application/pdf',false))[0];if(!f)return;toast('Lecture de la fiche…');let d={};
  try{await loadLib(PDFLIB_URL);const doc=await PDFLib.PDFDocument.load(await f.arrayBuffer(),{ignoreEncryption:true});
    for(const fl of doc.getForm().getFields()){const k=fl.getName();try{if(typeof fl.isChecked==='function'){let on=false;try{on=fl.isChecked()}catch(_){}if(!on){const v=fl.acroField.dict.get(PDFLib.PDFName.of('V'));on=!!v&&!/^\/?Off$/.test(String(v))}if(on)d[k]=true}else if(typeof fl.getText==='function'){const t=fl.getText();if(t)d[k]=t}}catch(_){}}}catch(_){}
  if(Object.keys(d).length<3)return toast('Je ne trouve pas de champs remplis dans ce PDF. Déposez la fiche descriptive remplie (PDF du CRM ou rempli sur ordinateur), pas un scan.');
  const b=(ANF.bienId&&byId('biens',ANF.bienId))||anfFindBien(d);ANF.d=d;ANF.src=f.name;ANF.bienId=b?b.id:'';Object.assign(ANF,anfGen(d,b),{dirty:true});render();toast('Annonce rédigée')}
function anfLoad(id){const b=byId('biens',id);ANF.bienId=id;ANF.dirty=false;ANF.d=null;ANF.src='';if(!b){ANF.titre=ANF.texte='';return}
  const m=S.mandats.find(x=>x.bienId===id&&x.fiche&&Object.keys(x.fiche).length);const a=b.annonce||{};
  if(a.texte&&a.format==='fiche'){ANF.titre=a.titre||'';ANF.texte=a.texte;ANF.src='annonce enregistrée le '+dfr(a.maj);ANF.d=m?m.fiche:null;return}
  if(m){ANF.d=m.fiche;ANF.src='fiche descriptive enregistrée dans le CRM';Object.assign(ANF,anfGen(m.fiche,b))}else{ANF.titre='';ANF.texte=''}}
function vAnnonces(){
  const biens=S.biens.filter(mine).filter(x=>!['Vendu','Retiré de la vente','Mandat expiré'].includes(x.statut)).sort((x,y)=>String(x.ville||'').localeCompare(String(y.ville||'')));
  const b=ANF.bienId?byId('biens',ANF.bienId):null;
  const head=pageHead('Annonces','Déposez la fiche descriptive du bien : l\'annonce est rédigée automatiquement, toujours dans le même format.');
  const dep=`<div class="card anfdep"><div class="anfdz">${canWrite?`<button class="pri" data-anfdep="1">${ico('up')} Déposer la fiche du bien (PDF)</button>`:''}<span class="sub">ou</span><select id="anfBien" aria-label="Bien"><option value="">Choisir un bien déjà enregistré</option>${biens.map(x=>`<option value="${esc(x.id)}" ${x.id===ANF.bienId?'selected':''}>${esc(lbl('biens',x.id))}</option>`).join('')}</select></div>
   ${ANF.src?`<p class="sub" style="margin:10px 0 0">Rédigée d'après : ${esc(ANF.src)}${b?' · bien : '+esc(lbl('biens',b.id)):ANF.d?' · <span class="late">bien non trouvé dans le CRM : choisissez-le dans la liste pour enregistrer l\'annonce</span>':''}</p>`:''}</div>`;
  if(!ANF.texte)return head+dep+(ANF.bienId&&!ANF.d?`<div class="card"><p class="sub">Pas de fiche descriptive enregistrée pour ce bien. Déposez sa fiche (PDF) pour rédiger l'annonce.</p></div>`:'');
  const W=[];if(/\[[^\]]+\]/.test(ANF.texte))W.push('des éléments [entre crochets] sont à compléter');
  return head+dep+`<div class="card"><div class="form"><label class="w">Titre <span class="sub">${ANF.titre.length} caractères</span><input data-anf="titre" value="${esc(ANF.titre)}"></label>
    <label class="w">Annonce <span class="sub" id="anfN">${ANF.texte.length} caractères</span><textarea data-anf="texte" style="min-height:440px;line-height:1.55">${esc(ANF.texte)}</textarea></label></div>
    ${W.length?`<p class="late" style="margin:6px 0 0">À vérifier : ${esc(W.join(' ; '))}.</p>`:''}
    <div class="acts" style="margin-top:12px"><button class="ghost" data-anfcopy="titre">Copier le titre</button><button class="pri" data-anfcopy="texte">Copier l'annonce</button>${ANF.d?'<button class="ghost" data-anfregen="1">Rédiger à nouveau</button>':''}${b&&canWrite?`<button class="ghost" data-anfsave="1">Enregistrer sur la fiche du bien</button>`:''}<span class="sub" id="anfMsg">${ANF.dirty&&b?'Non enregistrée':''}</span></div></div>`}
document.addEventListener('input',e=>{const t=e.target;if(!t.dataset||!t.dataset.anf)return;ANF[t.dataset.anf]=t.value;ANF.dirty=true;const m=$('#anfMsg');if(m)m.textContent='Non enregistrée';if(t.dataset.anf==='texte'){const c=$('#anfN');if(c)c.textContent=t.value.length+' caractères'}});
document.addEventListener('change',e=>{const t=e.target;if(t.id!=='anfBien')return;const v=t.value;
  if(ANF.d&&ANF.src&&!/enregistr/.test(ANF.src)&&v){const bb=byId('biens',v);ANF.bienId=v;Object.assign(ANF,anfGen(ANF.d,bb),{dirty:true});render();return}
  if(ANF.dirty&&ANF.bienId){t.value=ANF.bienId;ask('<h2>Changer de bien ?</h2><p>L\'annonce affichée n\'est pas enregistrée et sera perdue.</p>','Changer quand même',true,'Rester').then(ok=>{if(ok){anfLoad(v);render()}});return}anfLoad(v);render()});
document.addEventListener('click',async e=>{const t=e.target.closest('[data-anfdep],[data-anfcopy],[data-anfsave],[data-anfregen]');if(!t)return;e.preventDefault();const ds=t.dataset;
  if(ds.anfdep){anfDeposer();return}
  if(ds.anfcopy){try{await navigator.clipboard.writeText(ANF[ds.anfcopy]||'');toast('Copié')}catch(_){toast('Copie refusée : sélectionnez le texte et copiez-le')}return}
  if(ds.anfregen){if(ANF.dirty&&!await ask('<h2>Rédiger à nouveau ?</h2><p>Vos modifications du texte seront remplacées.</p>','Rédiger à nouveau',false,'Annuler'))return;Object.assign(ANF,anfGen(ANF.d,byId('biens',ANF.bienId)),{dirty:true});render();return}
  if(ds.anfsave){const b=byId('biens',ANF.bienId);if(!b)return;const a=Object.assign({},b.annonce||{},{titre:ANF.titre,texte:ANF.texte,format:'fiche',maj:today()});try{await put('biens',b.id,{annonce:a});ANF.dirty=false;toast('Annonce enregistrée sur la fiche du bien');render()}catch(_){}}});

/* ---------- jauges et secteurs multiples (prospects acquéreurs) ---------- */
function jgTxt(x,u){x=n(x);return x?(u==='€'?eur(x):nf.format(x)+' '+u)+' minimum':'Indifférent'}
function jg2Txt(a,b,mx){const f=v=>nf.format(v)+' €';return!a&&b>=mx?'Indifférent':!a?'Jusqu\'à '+f(b):b>=mx?'À partir de '+f(a):f(a)+' – '+f(b)}
function jg2Paint(box){const[a,b]=box.querySelectorAll('input[type=range]'),mx=+a.max,i=box.querySelector('.jgt i');if(i){i.style.left=(+a.value/mx*100)+'%';i.style.right=(100-+b.value/mx*100)+'%'}const o=box.parentElement.querySelector('output');if(o)o.textContent=jg2Txt(+a.value,+b.value,mx)}
document.addEventListener('input',e=>{const t=e.target;if(t.dataset&&t.dataset.jg){const o=t.parentElement.querySelector('output');if(o)o.textContent=jgTxt(+t.value,t.dataset.jg);return}
  const box=t.closest&&t.closest('[data-jg2]');if(box){const[a,b]=box.querySelectorAll('input[type=range]');if(+a.value>+b.value){if(t===a)a.value=b.value;else b.value=a.value}jg2Paint(box)}});
new MutationObserver(()=>document.querySelectorAll('[data-jg2]:not([data-p])').forEach(b=>{b.dataset.p=1;jg2Paint(b)})).observe(document.body,{childList:true,subtree:true});
function mlsSet(box,arr){const h=box.querySelector('input[type=hidden]');h.value=arr.join(', ');const k=box.dataset.mls;
  box.querySelectorAll('.rc').forEach(x=>x.remove());const q=box.querySelector('.mlq');for(const x of arr){const sp=document.createElement('span');sp.className='rc';sp.innerHTML=`${esc(x)}<button type="button" data-mlrm="${esc(x)}" aria-label="Retirer">×</button>`;box.insertBefore(sp,q||null)}
  if(q){q.value='';q.placeholder='Ajouter un autre secteur…';const dl=box.querySelector('datalist');if(dl)dl.querySelectorAll('option').forEach(o=>o.disabled=arr.includes(o.value))}
  h.dispatchEvent(new Event('change',{bubbles:true}))}
const mlsArr=box=>String(box.querySelector('input[type=hidden]').value||'').split(/\s*[,;]\s*/).filter(Boolean);
function mlsAdd(q){const box=q.closest('[data-mls]');const v=q.value.trim().replace(/\s*,\s*$/,'');if(!v)return;const arr=mlsArr(box);v.split(/\s*[,;]\s*/).filter(Boolean).forEach(x=>{if(!arr.some(y=>norm(y)===norm(x)))arr.push(x)});mlsSet(box,arr)}
document.addEventListener('keydown',e=>{const q=e.target;if(!q.classList||!q.classList.contains('mlq'))return;if(e.key==='Enter'||e.key===','){e.preventDefault();mlsAdd(q)}else if(e.key==='Backspace'&&!q.value){const box=q.closest('[data-mls]');const arr=mlsArr(box);arr.pop();mlsSet(box,arr)}});
document.addEventListener('input',e=>{const q=e.target;if(!q.classList||!q.classList.contains('mlq'))return;const box=q.closest('[data-mls]');const opts=[...box.querySelectorAll('datalist option')].map(o=>o.value);if(opts.includes(q.value)||(e.inputType==='insertReplacementText'))mlsAdd(q)});
document.addEventListener('focusout',e=>{const q=e.target;if(q.classList&&q.classList.contains('mlq')&&q.value.trim())mlsAdd(q)});
document.addEventListener('click',e=>{const b=e.target.closest('[data-mlrm]');if(!b)return;e.preventDefault();e.stopPropagation();const box=b.closest('[data-mls]');mlsSet(box,mlsArr(box).filter(x=>x!==b.dataset.mlrm))},true);

/* ---------- fiche de présentation d'un bien (prospect vendeur, sans mandat) : saisie + PDF sur la trame La Cabane ---------- */
let PVF=null;
const PVF_F=[
 ['Présentation',[['titre','Titre de la fiche','text','Maison familiale'],['lieu','Village / quartier','text','village de Queniquen'],['ville','Ville'],['cp','Code postal'],['type','Type de bien','text','Maison individuelle']]],
 ['Prix',[['prixNet','Prix hors honoraires (€)','number'],['honoPct','Honoraires (% TTC du prix hors honoraires)','number']]],
 ['Surfaces et pièces',[['surface','Surface habitable (m²)','number'],['terrain','Terrain (m²)','number'],['terrainPlus','Précision terrain','text','+ parcelle devant'],['pieces','Pièces','number'],['chambres','Chambres','number'],['chambresRdc','Dont chambres au RDC','number'],['sdb','Salles d\'eau / de bains','number'],['garage','Garage','text','Mitoyen, 27 m²']]],
 ['Le bien',[['construction','Construction (matériau)','text','Brique'],['annee','Année de construction','number'],['niveaux','Niveaux','number'],['etat','État','select',['','Neuf','Très bon état','Bon état','Rafraîchissement à prévoir','Travaux à prévoir','À rénover']],['exposition','Exposition','text','Est, sud, ouest'],['taxeFonciere','Taxe foncière (€ / an)','number']]],
 ['Équipements',[['chauffage','Chauffage','text','Électrique au sol + poêle à pellets'],['eauChaude','Eau chaude','text','Ballon récent 300 L'],['vitrage','Vitrage','text','Double vitrage, alu'],['volets','Volets','text','Électriques, domotique'],['portail','Portail / garage','text','Motorisés'],['assainissement','Assainissement','select',['','Tout-à-l\'égout','Fosse septique','Fosse toutes eaux','Micro-station']],['internet','Internet','select',['','Fibre','ADSL','4G / 5G box']]]],
 ['Diagnostic de performance énergétique',[['dpe','Classe énergie','select',['','A','B','C','D','E','F','G']],['dpeNote','Précision DPE','text','à 1 kWh/m²/an de la classe B'],['ges','Classe climat (GES)','select',['','A','B','C','D','E','F','G']],['coutMin','Dépenses d\'énergie min (€ / an)','number'],['coutMax','Dépenses d\'énergie max (€ / an)','number']]],
 ['Vos notes pour la description',[['notesRdc','Rez-de-chaussée (pièces, surfaces, points forts)','textarea','pièce de vie de 68 m² avec deux baies, cuisine aménagée avec îlot, suite parentale, WC, buanderie de 8 m², garage'],['notesEtage','Étage','textarea','trois chambres avec placards, salle de bains, WC, espace bureau'],['notesPlus','Autres points forts (un par ligne)','textarea','Parcelle devant la maison incluse']]]];
const pvfV=k=>PVF&&PVF.d[k]!=null?PVF.d[k]:'';
function pvfInit(pv){const f=Object.assign({},pv.fiche||{});const b0=pv.bienId?byId('biens',pv.bienId):null;
  const d=Object.assign({titre:pv.type||'Maison',ville:pv.ville||'',cp:pv.cp||'',type:pv.type==='Maison'?'Maison individuelle':pv.type||'',prixNet:n(pv.prixSouhaite)||'',honoPct:4,surface:pv.surface||'',terrain:pv.terrain||'',pieces:pv.pieces||'',dpe:pv.dpe||''},f);
  return{pvId:pv.id,d,dirty:false}}
function pvfFai(d){const net=n(d.prixNet),p=n(d.honoPct);return net?Math.round(net*(1+p/100)):0}
const pvfLow=s=>{s=String(s||'').trim();return s?s.charAt(0).toLowerCase()+s.slice(1):''};
const pvfCap=s=>{s=String(s||'').trim();return s?s.charAt(0).toUpperCase()+s.slice(1):''};
function pvfRedige(d){const fem=/^(maison|propriété|villa|longère|ferme)/i.test(d.titre||d.type||'');const il=fem?'elle':'il',e=fem?'e':'';const tl=pvfLow(d.titre||d.type||'bien');
  const det=fem?'cette':/^[aeéèiouhy]/i.test(tl)?'cet':'ce';const v=d.ville||'[ville]';
  const lieu=String(d.lieu||'').trim();const lp=lieu?(/^(le|la|les|l'|l’)\s/i.test(lieu)?lieu:/^(village|quartier|hameau|lieu-dit|secteur)\b/i.test(lieu)?'le '+lieu:lieu):'';
  const un=n(d.niveaux)===1||/plain-pied/i.test(d.notesRdc||'');
  const intro=`${lp?`Dans ${lp}, à ${v}`:`À ${v}`}, découvrez ${det} ${tl}${d.construction?' en '+pvfLow(d.construction):''}${d.annee?` construit${e} en ${d.annee}`:''}. ${d.etat?`En ${pvfLow(d.etat)}, `:''}${d.etat?il:pvfCap(il)} offre ${n(d.surface)?nf.format(n(d.surface))+' m² habitables':'de beaux volumes'}${n(d.pieces)?`, ${d.pieces} pièces${n(d.chambres)?' dont '+d.chambres+' chambre'+(n(d.chambres)>1?'s':''):''}`:''}${un?' avec une vraie vie de plain-pied':''}${n(d.terrain)?`, sur un terrain de ${nf.format(n(d.terrain))} m²${d.terrainPlus?(/^\+/.test(String(d.terrainPlus).trim())?' (':' ')+String(d.terrainPlus).trim()+(/^\+/.test(String(d.terrainPlus).trim())?')':''):''}`:''}.`;
  const fin=s=>{s=String(s||'').trim().replace(/\s*\n+\s*/g,', ');return s?pvfLow(s).replace(/[.\s]+$/,'')+'.':''};
  const rdc=fin(d.notesRdc),et=fin(d.notesEtage);
  const C=[d.chauffage?'chauffage '+pvfLow(d.chauffage):'',d.eauChaude?'eau chaude : '+pvfLow(d.eauChaude):'',d.vitrage?pvfLow(d.vitrage):'',d.volets?'volets '+pvfLow(d.volets):'',d.portail?'portail et porte de garage '+pvfLow(d.portail):'',d.assainissement?pvfLow(d.assainissement):'',d.internet?pvfLow(d.internet):''].filter(Boolean);
  const etat=/très bon|neuf/i.test(d.etat||'')?' Aucuns travaux à prévoir.':'';
  return{descIntro:intro.replace(/\s+/g,' '),descRdc:rdc,descEtage:et,descConfort:C.length?pvfCap(C.join(', '))+'.'+etat:''}}
function pvfAtouts(d){const A=[];const un=n(d.niveaux)===1||/plain-pied/i.test((d.notesRdc||'')+(d.notesPlus||''));if(un)A.push('Vie de plain-pied');if(n(d.chambresRdc))A.push(/suite/i.test(d.notesRdc||'')?'Suite parentale au rez-de-chaussée':'Chambre au rez-de-chaussée');
  if(/cuisine[^,.]*(am[ée]nag|[ée]quip)/i.test(d.notesRdc||''))A.push('Cuisine aménagée et équipée');if(/po[êe]le/i.test(d.chauffage||''))A.push(/pellet|granul/i.test(d.chauffage)?'Poêle à pellets':'Poêle à bois');
  if(d.construction&&d.annee)A.push(`${pvfCap((d.titre||'Maison').split(' ')[0])} en ${pvfLow(d.construction)} de ${d.annee}`);if(/très bon|neuf/i.test(d.etat||''))A.push(pvfCap(pvfLow(d.etat))+', sans travaux');
  if(/domotique/i.test(d.volets||''))A.push('Volets électriques en domotique');else if(/[ée]lectr/i.test(d.volets||''))A.push('Volets électriques');if(/motoris|[ée]lectr/i.test(d.portail||''))A.push('Portail et porte de garage électriques');
  if(d.garage)A.push('Garage'+(/mitoyen/i.test(d.garage)?' mitoyen':''));if(n(d.terrain)>=800)A.push('Grand terrain de '+nf.format(n(d.terrain))+' m²');if(/sud/i.test(d.exposition||''))A.push('Exposition '+pvfLow(d.exposition));
  String(d.notesPlus||'').split('\n').map(x=>x.trim()).filter(Boolean).forEach(x=>A.push(pvfCap(x)));if(d.internet==='Fibre')A.push('Fibre');if(d.dpe)A.push('DPE '+d.dpe+(d.dpeNote?', '+String(d.dpeNote).replace(/kWh\/m²\/an /,'kWh '):''));
  return[...new Set(A)].join('\n')}
function pvfOpen(pvId){const pv=byId('pvendeurs',pvId);if(!pv)return;PVF=pvfInit(pv);closeRec();pvfShow()}
function pvfPhotos(){const d=PVF.d,ph=(k,lab,one)=>{const L=(one?[d[k]]:(d[k]||[])).filter(Boolean);return`<div class="pvfph"><b>${esc(lab)}</b><div class="pvfthumbs">${L.map(id=>`<span class="pvft"><img src="${esc(photoUrl(id))}" alt=""><button type="button" data-pvfrm="${k}|${esc(id)}" aria-label="Retirer">×</button></span>`).join('')}${assets&&canWrite&&(!one||!L.length)?`<button type="button" class="ghost sm" data-pvfup="${k}">${ico('up')} ${one?'Ajouter':'Ajouter des photos'}</button>`:''}</div></div>`};
  return`${ph('photoMain','Photo principale (page 1)',1)}${ph('photos','Galerie « En images » (jusqu\'à 9 photos)')}${ph('photoExtra','Photo supplémentaire (page des plans)',1)}<label class="w">Légende de cette photo<input data-pvf="photoExtraLeg" value="${esc(pvfV('photoExtraLeg'))}" placeholder="La parcelle devant la maison, incluse dans la vente"></label>${ph('planRdc','Plan du rez-de-chaussée (image)',1)}${ph('planEtage','Plan de l\'étage (image)',1)}<label class="w">Note sous les plans<input data-pvf="planNote" value="${esc(pvfV('planNote')||'Plan de construction d\'origine, donné à titre indicatif.')}"></label>`}
function pvfShow(){let el=$('#pvfView');if(!el){el=document.createElement('div');el.id='pvfView';el.className='fview';document.body.appendChild(el)}const pv=byId('pvendeurs',PVF.pvId),d=PVF.d;
  const inp=([k,l,t,ph])=>t==='textarea'?`<label class="w">${esc(l)}<textarea data-pvf="${k}" rows="3" placeholder="${esc(ph||'')}">${esc(pvfV(k))}</textarea></label>`:t==='select'?`<label>${esc(l)}<select data-pvf="${k}">${ph.map(o=>`<option ${o===String(pvfV(k))?'selected':''}>${esc(o)}</option>`).join('')}</select></label>`:`<label>${esc(l)}<input data-pvf="${k}" ${t==='number'?'type="number" step="any"':''} value="${esc(pvfV(k))}" placeholder="${esc(ph||'')}"></label>`;
  const fai=pvfFai(d);
  el.innerHTML=`<div class="fbar"><div class="g"><b>Fiche du bien</b><div class="sub">${esc(lbl('contacts',pv&&pv.contactId)||'')} · ${esc([pv&&pv.adresse,pv&&pv.ville].filter(Boolean).join(', '))}</div></div><span class="sub" id="pvfMsg">${PVF.dirty?'Non enregistrée':''}</span><button class="ghost" data-pvfx="close">Fermer</button>${canWrite?'<button class="ghost" data-pvfx="save">Enregistrer</button>':''}<button class="pri" data-pvfx="pdf">${ico('pdf')} Voir la fiche et l'enregistrer en PDF</button></div>
   <div style="overflow:auto;flex:1;padding:18px 20px"><div style="max-width:980px;margin:0 auto">
   <p class="sub" style="margin:0 0 12px">Renseignez ce que vous savez du bien : la fiche reprend la trame « Maison familiale – Guérande » (description, atouts, photos, plans, caractéristiques, DPE, vos coordonnées). Les cases vides n'apparaissent pas sur la fiche.</p>
   ${PVF_F.map(([t,fs])=>`<div class="card" style="margin-bottom:12px"><h3>${esc(t)}</h3><div class="form">${fs.map(inp).join('')}</div>${t==='Prix'?`<p class="sub" id="pvfPrix" style="margin:8px 0 0">${fai?'Prix honoraires inclus : <b>'+eur(fai)+'</b>'+(n(d.surface)?' · '+nf.format(Math.round(fai/n(d.surface)))+' € / m²':''):''}</p>`:''}</div>`).join('')}
   <div class="card" style="margin-bottom:12px"><h3>Texte de la fiche <button class="more" data-pvfx="redige">Rédiger à partir des infos</button></h3><p class="sub">Rédigé automatiquement à partir de vos infos et de vos notes ; vous pouvez tout modifier.</p><div class="form">
    <label class="w">Introduction<textarea data-pvf="descIntro" rows="4">${esc(pvfV('descIntro'))}</textarea></label><label class="w">Au rez-de-chaussée :<textarea data-pvf="descRdc" rows="3">${esc(pvfV('descRdc'))}</textarea></label><label class="w">À l'étage :<textarea data-pvf="descEtage" rows="3">${esc(pvfV('descEtage'))}</textarea></label><label class="w">Confort :<textarea data-pvf="descConfort" rows="3">${esc(pvfV('descConfort'))}</textarea></label>
    <label class="w">Les atouts de ce bien (un par ligne)<textarea data-pvf="atouts" rows="6">${esc(pvfV('atouts'))}</textarea></label></div></div>
   <div class="card" style="margin-bottom:24px"><h3>Photos et plans</h3>${assets?'':'<p class="late">Le dépôt de photos demande un accès en écriture.</p>'}<div class="form" id="pvfPh">${pvfPhotos()}</div></div></div></div>`;
  el.classList.add('on')}
async function pvfSave(quiet){const pv=byId('pvendeurs',PVF.pvId);if(!pv||!canWrite)return;await put('pvendeurs',pv.id,{fiche:Object.assign({},PVF.d,{maj:today()})},{log:!quiet});PVF.dirty=false;const m=$('#pvfMsg');if(m)m.textContent='Enregistrée';if(!quiet)toast('Fiche enregistrée')}
document.addEventListener('input',e=>{const t=e.target;if(!PVF||!t.dataset||!t.dataset.pvf)return;PVF.d[t.dataset.pvf]=t.value;PVF.dirty=true;const m=$('#pvfMsg');if(m)m.textContent='Non enregistrée';
  if(['prixNet','honoPct','surface'].includes(t.dataset.pvf)){const p=$('#pvfPrix'),fai=pvfFai(PVF.d);if(p)p.innerHTML=fai?'Prix honoraires inclus : <b>'+eur(fai)+'</b>'+(n(PVF.d.surface)?' · '+nf.format(Math.round(fai/n(PVF.d.surface)))+' € / m²':''):''}});
document.addEventListener('change',e=>{const t=e.target;if(!PVF||!t.dataset||!t.dataset.pvf||t.tagName!=='SELECT')return;PVF.d[t.dataset.pvf]=t.value;PVF.dirty=true});
document.addEventListener('click',async e=>{const t=e.target.closest('[data-pvfx],[data-pvfup],[data-pvfrm],[data-pvfopen]');if(!t)return;e.preventDefault();e.stopPropagation();const ds=t.dataset;
  if(ds.pvfopen){pvfOpen(ds.pvfopen);return}
  if(ds.pvfx==='close'){if(PVF.dirty&&canWrite&&!await ask('<h2>Fermer sans enregistrer ?</h2><p>Les modifications de la fiche seront perdues.</p>','Fermer',true,'Rester'))return;const id=PVF.pvId;$('#pvfView').classList.remove('on');PVF=null;openRec('pvendeurs',id);return}
  if(ds.pvfx==='save'){await pvfSave();return}
  if(ds.pvfx==='redige'){const has=['descIntro','descRdc','descEtage','descConfort','atouts'].some(k=>String(PVF.d[k]||'').trim());if(has&&!await ask('<h2>Rédiger à nouveau ?</h2><p>Le texte actuel de la fiche (description et atouts) sera remplacé.</p>','Rédiger',false,'Annuler'))return;Object.assign(PVF.d,pvfRedige(PVF.d),{atouts:pvfAtouts(PVF.d)});PVF.dirty=true;pvfShow();return}
  if(ds.pvfx==='pdf'){if(!['descIntro','atouts'].some(k=>String(PVF.d[k]||'').trim()))Object.assign(PVF.d,pvfRedige(PVF.d),{atouts:pvfAtouts(PVF.d)});if(canWrite)await pvfSave(true);pvfPrint();return}
  if(ds.pvfup){const k=ds.pvfup,many=k==='photos';const files=await pickFiles('image/jpeg,image/png,image/webp',many);if(!files.length)return;const ids=[];
    for(const f of files.slice(0,many?9:1)){try{toast('Envoi de '+f.name+'…');const r=await assets.upload(f,{type:f.type||'image/jpeg'});ids.push(r.id)}catch(err){toast(upErr(err))}}
    if(!ids.length)return;if(many)PVF.d.photos=[...(PVF.d.photos||[]),...ids].slice(0,9);else PVF.d[k]=ids[0];PVF.dirty=true;$('#pvfPh').innerHTML=pvfPhotos();if(canWrite)await pvfSave(true);return}
  if(ds.pvfrm){const[k,id]=ds.pvfrm.split('|');if(k==='photos')PVF.d.photos=(PVF.d.photos||[]).filter(x=>x!==id);else PVF.d[k]='';PVF.dirty=true;$('#pvfPh').innerHTML=pvfPhotos()}},true);

/* rendu A4 (impression / PDF) */
const PVF_DPE={A:'#009C6D',B:'#52B153',C:'#78BD76',D:'#F4E70F',E:'#F0B40F',F:'#EB8235',G:'#D7221F'},PVF_GES={A:'#A4DBF8',B:'#8CB4D3',C:'#7792B1',D:'#606F8F',E:'#4A4D6E',F:'#373350',G:'#281B35'};
function pvfBars(cl,col,note){return['A','B','C','D','E','F','G'].map((l,i)=>{const on=l===cl;return`<div class="pfb${on?' on':''}" style="width:${on?(note?52:42)+i*4:28+i*7}%;background:${col[l]};color:${['D','E'].includes(l)&&col===PVF_DPE?'#fff':'#fff'}"><b>${l}</b>${on&&note?`<span>${esc(note)}</span>`:''}</div>`}).join('')}
function pvfHTML(){const d=PVF.d,pv=byId('pvendeurs',PVF.pvId)||{},ag=pv.agent||defAgent(),R=rg(ag);const fai=pvfFai(d),net=n(d.prixNet),pct=n(d.honoPct);
  const nom=R.sigNom||(ag==='Nathalie'?'Nathalie Chaudet-Morel':'Manon Morel'),tel=R.sigTel||'',mail=ag==='Manon'?'manon.morel@3gimmobilier.com':(R.sigEmail&&R.sigEmail!=='contact@lacabane-immo.com'?R.sigEmail:'contact@lacabane-immo.com');
  const img=id=>id?esc(photoUrl(id)):'';const villeL=[d.ville,d.cp?'('+d.cp+')':''].filter(Boolean).join(' ');
  const facts=[n(d.pieces)?d.pieces+' pièces':'',n(d.chambres)?d.chambres+' chambre'+(n(d.chambres)>1?'s':''):'',n(d.surface)?nf.format(n(d.surface))+' m²':'',n(d.terrain)?'terrain '+nf.format(n(d.terrain))+' m²':''].filter(Boolean).join(' · ');
  const head=`<div class="pfh"><img src="logo.png" alt=""><div><b>${esc(d.titre||'')}</b><span>${esc([d.ville,pvfCap(d.lieu?String(d.lieu).replace(/^(village|quartier|hameau|lieu-dit) (de |du |des )?/i,''):'')].filter(Boolean).join(' · '))}</span></div></div>`;
  const P=(t,b)=>b?`<p>${t?'<b>'+esc(t)+'</b> ':''}${esc(b)}</p>`:'';
  const at=String(d.atouts||'').split('\n').map(x=>x.trim()).filter(Boolean);const gal=(d.photos||[]).filter(Boolean);
  const caract=[['Surface habitable',n(d.surface)?nf.format(n(d.surface))+' m²':''],['Terrain',n(d.terrain)?nf.format(n(d.terrain))+' m²'+(d.terrainPlus?' '+d.terrainPlus:''):''],['Pièces',d.pieces],['Chambres',n(d.chambres)?d.chambres+(n(d.chambresRdc)?' dont '+d.chambresRdc+' au RDC':''):''],['Salles d\'eau / de bains',d.sdb],['Garage',d.garage]].filter(x=>x[1]!==''&&x[1]!=null&&x[1]!==0);
  const L1=[['Type',d.type],['Construction',[d.construction,d.annee].filter(Boolean).join(', ')],['Niveaux',d.niveaux],['État',d.etat],['Exposition',d.exposition],['Taxe foncière',n(d.taxeFonciere)?nf.format(n(d.taxeFonciere))+' € / an':'']].filter(x=>x[1]);
  const L2=[['Chauffage',d.chauffage],['Eau chaude',d.eauChaude],['Vitrage',d.vitrage],['Volets',d.volets],['Portail / garage',d.portail],['Assainissement',d.assainissement],['Internet',d.internet]].filter(x=>x[1]);
  const tbl=L=>L.map(([k,v])=>`<div class="pfr"><span>${esc(k)}</span><b>${esc(v)}</b></div>`).join('');
  const planNote=d.planNote||'Plan de construction d\'origine, donné à titre indicatif.';
  const pages=[];
  pages.push(`${head}<div class="pft"><div><div class="pfk">BIEN À VENDRE</div><h1>${esc(d.titre||'')}</h1><div class="pfl">${esc(villeL)}${d.lieu?' · '+esc(d.lieu):''}</div><div class="pfl">${esc(facts)}</div></div>
   ${fai?`<div class="pfp"><div class="pfpx">${esc(nf.format(fai))} €</div><div>Honoraires inclus${n(d.surface)?' · '+nf.format(Math.round(fai/n(d.surface)))+' € / m²':''}</div>${pct?`<div>Prix hors honoraires : ${nf.format(net)} € · honoraires de ${String(pct).replace('.',',')} % TTC</div><div>du prix hors honoraires, à la charge de l'acquéreur</div>`:''}</div>`:''}</div>
   ${d.photoMain?`<div class="pfhero"><img src="${img(d.photoMain)}" alt=""></div>`:''}
   <h2>Description</h2><div class="pfd">${P('',d.descIntro)}${P('Au rez-de-chaussée :',d.descRdc)}${P('À l\'étage :',d.descEtage)}${P('Confort :',d.descConfort)}</div>
   ${at.length?`<h2>Les atouts de ce bien</h2><div class="pfa">${at.map(x=>`<span>${esc(x)}</span>`).join('')}</div>`:''}`);
  if(gal.length)pages.push(`<h2>En images</h2><div class="pfg">${gal.map(id=>`<img src="${img(id)}" alt="">`).join('')}</div>`);
  const pl=[];if(d.photoExtra)pl.push(`<div class="pfx"><img src="${img(d.photoExtra)}" alt="">${d.photoExtraLeg?`<span>${esc(d.photoExtraLeg)}</span>`:''}</div>`);
  if(d.planRdc)pl.push(`<h2>Plan du rez-de-chaussée</h2><div class="pfplan"><img src="${img(d.planRdc)}" alt=""></div><div class="pfn">${esc(planNote)}</div>`);if(pl.length)pages.push(pl.join(''));
  const p4=[];if(d.planEtage)p4.push(`<h2>Plan de l'étage</h2><div class="pfplan"><img src="${img(d.planEtage)}" alt=""></div><div class="pfn">${esc(planNote)}</div>`);
  if(caract.length)p4.push(`<h2>Caractéristiques</h2><div class="pfc">${caract.map(([k,v])=>`<div><span>${esc(k)}</span><b>${esc(String(v))}</b></div>`).join('')}</div>`);if(p4.length)pages.push(p4.join(''));
  pages.push(`${L1.length||L2.length?`<h2>Informations complémentaires</h2><div class="pfi"><div><div class="pfk">LE BIEN</div>${tbl(L1)}</div><div><div class="pfk">ÉQUIPEMENTS</div>${tbl(L2)}</div></div>`:''}
   ${d.dpe||d.ges?`<h2>Diagnostic de performance énergétique</h2><div class="pfi"><div><div class="pfbt">Consommation énergétique</div>${d.dpe?pvfBars(d.dpe,PVF_DPE,d.dpeNote):'<p class="pfn">À compléter</p>'}</div><div><div class="pfbt">Émissions de gaz à effet de serre</div>${d.ges?pvfBars(d.ges,PVF_GES,''):'<p class="pfn">À compléter</p>'}</div></div>`:''}
   <div class="pfm">${n(d.coutMin)&&n(d.coutMax)?`Montant estimé des dépenses annuelles d'énergie pour un usage standard : entre ${nf.format(n(d.coutMin))} € et ${nf.format(n(d.coutMax))} € par an.<br>`:''}Les informations sur les risques auxquels ce bien est exposé sont disponibles sur le site Géorisques : www.georisques.gouv.fr.</div>
   <div class="pfag"><img src="${AV[ag]||'manon.jpg'}" alt=""><div><b>${esc(nom)}</b><span>${esc(tel)}</span><span>${esc(mail)}</span></div><div class="pfagr"><span>La Cabane Immobilière</span><span>Réseau 3G Immobilier</span><span>lacabane-immo.com</span></div></div>
   <div class="pflg">Bien proposé par ${esc(nom)}, agent commercial indépendant en immobilier, La Cabane Immobilière, réseau 3G Immo.${ag==='Manon'?' Entrepreneur individuel inscrit au RSAC de Saint-Nazaire sous le n° 131 051 831.':''} Visite sur rendez-vous uniquement. Document non contractuel, établi à titre informatif.</div>`);
  return pages.map(x=>`<section class="pfpage">${x}</section>`).join('')}
function pvfPrint(){let v=$('#pvfPrint');if(!v){v=document.createElement('div');v.id='pvfPrint';document.body.appendChild(v)}
  v.innerHTML=`<div class="pfbar"><b>Aperçu de la fiche</b><span class="sub">Pour le PDF : « Imprimer » puis destination « Enregistrer au format PDF ».</span><span style="flex:1"></span><button class="ghost" data-pvfp="close">Retour à la saisie</button><button class="pri" data-pvfp="print">${ico('pdf')} Imprimer / enregistrer en PDF</button></div><div class="pfdoc">${pvfHTML()}</div>`;v.classList.add('on')}
document.addEventListener('click',e=>{const t=e.target.closest('[data-pvfp]');if(!t)return;e.preventDefault();if(t.dataset.pvfp==='close'){$('#pvfPrint').classList.remove('on');return}
  const pv=PVF&&byId('pvendeurs',PVF.pvId);const old=document.title;document.title=('Fiche – '+((PVF&&PVF.d.titre)||'bien')+' '+((PVF&&PVF.d.ville)||'')+' – La Cabane Immobilière').trim();document.body.classList.add('pvfprinting');
  setTimeout(()=>{try{window.print()}catch(_){toast('Impression impossible ici : ouvrez le CRM dans votre navigateur')}setTimeout(()=>{document.body.classList.remove('pvfprinting');document.title=old},500)},100)});

/* ---------- répartition des ventes entre Manon et Nathalie (qui facture ?) ---------- */
const REP_DEF={Manon:{pack:96,tmi:11,vl:0,cotReel:0,tvaAss:0},Nathalie:{pack:360,tmi:30,vl:0,cotReel:40,tvaAss:0,charges:0},tol:2000,choix:{},avantages:[]};
function RP(){const R=(CFG.reglages||{}).repartition||{};const o={cap:R.cap||'tva',tol:R.tol!=null&&R.tol!==''?n(R.tol):REP_DEF.tol,choix:Object.assign({},R.choix||{}),avantages:[...(R.avantages||[])]};
  AG.forEach(g=>{o[g]=Object.assign({},REP_DEF[g]||REP_DEF.Manon,(R[g]||{}))});return o}
async function rpSave(o){CFG.reglages=Object.assign({},CFG.reglages,{repartition:o});await db.doc('config/reglages').set(CFG.reglages)}
/* net qui reste à g pour des honoraires h encaissés à la date d */
function repNet(g,h,d){const r=rg(g),P=RP()[g],p3=n(r.part3g)/100,com=h*(1-p3);
  if(r.regime!=='reel'){const t=tauxAt(g,d||today())/100,cot=com*t,imp=P.vl?com*0.022:com*0.66*n(P.tmi)/100;return{g,com,ht:com,cot,imp,net:com-cot-imp,taux:(cot+imp)/(com||1)}}
  const ht=P.tvaAss?com/(1+(n(r.tauxTva)||20)/100):com,cot=ht*n(P.cotReel)/100,imp=(ht-cot)*n(P.tmi)/100;return{g,com,ht,cot,imp,net:ht-cot-imp,taux:(cot+imp)/(ht||1)}}
function repData(y){const P=RP(),A=affaires();const by={};
  for(const a of A){const k=a.bienId||a.trId;if(!by[k])by[k]={k,bienId:a.bienId,trId:a.trId,etat:a.etat,date:a.date,hon:a.honTot,agent0:(byId('biens',a.bienId)||{}).agent||a.agent}}
  const L=Object.values(by).filter(x=>x.hon>0&&(x.etat==='Vendu'?String(x.date||'').startsWith(y):true)&&!(x.etat==='Vendu'&&String(x.date||'')<'2027'));
  L.forEach(x=>{x.dReal=x.etat==='Vendu'?x.date:((x.trId&&(byId('transactions',x.trId)||{}).dateSignature)||'');const d=x.dReal||today();x.M=repNet('Manon',x.hon,d);x.N=repNet('Nathalie',x.hon,d);
    const c=P.choix[x.k];x.col=c==='Manon'||c==='Nathalie'?c:'';x.p3={Manon:x.hon*n(rg('Manon').part3g)/100,Nathalie:x.hon*n(rg('Nathalie').part3g)/100}});
  L.sort((a,b)=>String(a.dReal||'9').localeCompare(b.dReal||'9'));
  const av=P.avantages.filter(v=>String(v.date||'').startsWith(y)),avT=av.reduce((s,v)=>s+n(v.montant),0),avCout=avT*(1-repNet('Nathalie',10000,today()).taux);
  return{P,L,av,avT,avCout}}
function repTot(D,g){const L=D.L.filter(x=>x.col===g);const R=g==='Manon'?'M':'N';const s=k=>L.reduce((t,x)=>t+(k==='p3'?x.p3[g]:x[R][k]),0);
  const pack=n(D.P[g].pack)*12;const net=s('net');return{n:L.length,hon:L.reduce((t,x)=>t+x.hon,0),p3:s('p3'),tva:L.reduce((t,x)=>t+(x[R].com-x[R].ht),0),cot:s('cot'),imp:s('imp'),net,pack,com:s('com'),reste:net-pack+(g==='Manon'?D.avT:-D.avCout)}}
const rpPc=(v,b)=>b?String(Math.round(v/b*1000)/10).replace('.',',')+' %':'';
function rpRates(g,o){/* o : {hon,p3,com,ht,cot,imp,net} */const reel=rg(g).regime==='reel';
  return{p3:rpPc(o.p3,o.hon)+' des honoraires',tva:rpPc(o.com-o.ht,o.ht)+' (TVA)',cot:rpPc(o.cot,o.ht)+(reel?' du bénéfice':' du CA'),imp:reel?rpPc(o.imp,o.ht-o.cot)+' du bénéfice':rpPc(o.imp,o.com)+' du CA',net:rpPc(o.net,o.hon)+' des honoraires'}}
const pcf=v=>String(Math.round(v*100)/100).replace('.',',')+' %';
function rpLab(g,d){const r=rg(g),P=RP()[g],reel=r.regime==='reel';d=d||today();const ex=repNet(g,10000,d);
  return{p3:pcf(n(r.part3g)),tva:P.tvaAss?pcf(n(r.tauxTva)||20):'',cot:pcf(reel?n(P.cotReel):tauxAt(g,d)),imp:pcf(reel?n(P.tmi):P.vl?2.2:n(P.tmi)*0.66),net:pcf(Math.round(ex.net/100*10)/10)}}
function rpNote(g){const r=rg(g),P=RP()[g],reel=r.regime==='reel';
  return reel?`Cotisations : ${pcf(n(P.cotReel))} du bénéfice. Impôt : ${pcf(n(P.tmi))} du bénéfice (après cotisations). Reste : part des honoraires qui reste.`
   :`Cotisations : ${pcf(tauxAt(g,today()))} du chiffre d'affaires${acreOn(g,today())?` avec l'ACRE jusqu'au ${dfr(r.acreFin)}, puis ${pcf(n(r.taux))}`:''}. Impôt : ${P.vl?'2,2 % du chiffre d\'affaires (versement libératoire)':`${pcf(n(P.tmi)*0.66)} du chiffre d'affaires (tranche de ${pcf(n(P.tmi))} sur 66 %, après l'abattement de 34 %)`}. Reste : part des honoraires qui reste.`}
function repCard(x){const c=x.col;const det=(g,R)=>{const q=rpLab(g,x.dReal||today());q.net=rpPc(R.net,x.hon);return`<div class="rpd"><span>3G Immo <i>${q.p3}</i></span><b>${eur(x.p3[g])}</b>${R.com-R.ht>0.5?`<span>TVA <i>${q.tva}</i></span><b>${eur(R.com-R.ht)}</b>`:''}<span>Cotisations <i>${q.cot}</i></span><b>${eur(R.cot)}</b><span>Impôt <i>${q.imp}</i></span><b>${eur(R.imp)}</b><span class="rpn">Reste <i>${q.net}</i></span><b class="rpn">${eur(R.net)}</b></div>`};
  const body=c?det(c,c==='Manon'?x.M:x.N):`<div class="rpd2"><div><span>Si Manon</span><b>${eur(x.M.net)}</b></div><div><span>Si Nathalie</span><b>${eur(x.N.net)}</b></div></div>`;
  const mv=g=>`<button type="button" class="ghost sm" data-rpmv="${esc(x.k)}|${g}">${g?'→ '+g:'Retirer'}</button>`;
  return`<div class="rpc" draggable="${canWrite}" data-rpk="${esc(x.k)}"><div class="rph"><b>${esc(lbl('biens',x.bienId)||'Vente')}</b><span class="sub">${esc(x.etat)}${x.dReal?' · acte '+dfr(x.dReal):''} · honoraires ${eur(x.hon)}</span></div>${body}${canWrite?`<div class="rpm">${['','Manon','Nathalie'].filter(g=>g!==c).map(mv).join('')}</div>`:''}</div>`}
function rpSimple(y){const D=repData(y),P=D.P,rM=rg('Manon');const cap=P.cap==='micro'?n(rM.seuil)||83600:P.cap==='none'?Infinity:n(rM.tva)||37500;
  let ca=0;const rows=D.L.map(x=>{const rec=x.M.net>x.N.net&&ca+x.M.com<=cap?'Manon':'Nathalie';const why=x.M.net<=x.N.net?'plus avantageux sur Nathalie':rec==='Nathalie'?'Manon atteindrait sa limite':'';const use=x.col||rec;if(use==='Manon')ca+=x.M.com;
    const net=use==='Manon'?x.M.net:x.N.net;return{x,rec,why,use,net,gain:Math.abs(x.M.net-x.N.net)}});
  const netM=rows.filter(r=>r.use==='Manon').reduce((s,r)=>s+r.net,0),netN=rows.filter(r=>r.use==='Nathalie').reduce((s,r)=>s+r.net,0);
  const fraisM=n(P.Manon.pack)*12,fraisN=n(P.Nathalie.pack)*12+n(P.Nathalie.charges);const avT=D.avT;
  const gagne=netM+netN,frais=fraisM+fraisN,reste=gagne-frais,moit=reste/2;const aM=netM-fraisM+avT,vir=aM-moit;
  const capTxt=cap===Infinity?'':eur(cap),pc=cap===Infinity?0:Math.min(100,ca/cap*100);
  const row=r=>{const x=r.x,on=g=>r.use===g;return`<div class="rs">
    <div class="rsn"><b>${esc(lbl('biens',x.bienId)||'Vente')}</b><span>${eur(x.hon)} d'honoraires · ${esc(x.etat.toLowerCase())}</span></div>
    <div class="rsv"><span class="rsp ${r.rec==='Manon'?'m':'n'}">Sur le compte de ${r.rec}</span><small>${r.why?esc(r.why):'+ '+eur(r.gain)+' gagnés en plus à vous deux'}</small></div>
    <div class="rsb">${canWrite?['Manon','Nathalie'].map(g=>`<button type="button" class="${on(g)?'on':''}" data-rpmv="${esc(x.k)}|${g}">${g}</button>`).join(''):esc(r.use)}${x.col&&x.col!==r.rec?'<small class="late">pas le conseil</small>':x.col?'':'<small>conseil appliqué</small>'}</div>
    <div class="rss">Il reste <b>${eur(r.net)}</b><small>soit ${eur(r.net/2)} chacune</small></div></div>`};
  return`<div class="rsw">
   <div class="card rslim"><div class="rsl"><b>Limite de Manon</b><span>${capTxt?`${eur(ca)} sur ${capTxt}`:'pas de limite choisie'}</span></div>${capTxt?`<div class="rsbar"><i class="${pc>85?'hot':''}" style="width:${pc}%"></i></div><p>${ca>=cap?'<b class="late">Limite atteinte : les prochaines ventes vont sur le compte de Nathalie.</b>':`Encore <b>${eur(cap-ca)}</b> avant la limite : tant que ce n'est pas atteint, mieux vaut passer les ventes sur le compte de Manon.`}</p>`:''}</div>
   <div class="card rsbox"><h3>Le partage de l'année ${y}</h3>
    <div class="rseq"><div><span>Gagné à vous deux</span><b>${eur(gagne)}</b><small>après 3G, cotisations et impôts</small></div><i>−</i><div><span>Frais</span><b>${eur(frais)}</b><small>packs et charges de Nathalie</small></div><i>=</i><div><span>À partager</span><b>${eur(reste)}</b></div><i>÷ 2</i><div class="hl"><span>Pour chacune</span><b>${eur(moit)}</b></div></div>
    <div class="rsvir">${Math.abs(vir)<1?'Vous êtes à égalité, aucun versement à faire.':`<b>${vir>0?'Manon verse':'Nathalie verse'} ${eur(Math.abs(vir))} à ${vir>0?'Nathalie':'Manon'}</b><span>pour que chacune ait ${eur(moit)} sur l'année</span>`}</div></div>
   <div class="card"><h3>Chaque vente : sur quel compte ?</h3>${rows.length?rows.map(row).join(''):'<p class="sub">Aucune vente sous offre, sous compromis ou vendue en '+y+' avec des honoraires renseignés.</p>'}
    <p class="sub" style="margin:10px 0 0">Le conseil compare ce qu'il reste à vous deux (après 3G, cotisations et impôts) selon le compte. Cliquez sur Manon ou Nathalie pour choisir ; une vente non choisie suit le conseil.</p></div></div>`}
function vRepartition(){let y=ui.rpY||'2027';if(y<'2027')y='2027';const D=repData(y),P=D.P;const T={Manon:repTot(D,'Manon'),Nathalie:repTot(D,'Nathalie')};
  const ec=T.Manon.net-T.Nathalie.net,rM=rg('Manon');const libre=D.L.filter(x=>!x.col);
  const tot=(g,t)=>{const q=rpLab(g,today());if(t.hon)q.net=rpPc(t.net,t.hon);return`<div class="rpt"><div><span>Honoraires</span><b>${eur(t.hon)}</b></div><div><span>Reversé à 3G Immo <i>${q.p3}</i></span><b>− ${eur(t.p3)}</b></div>${t.tva>0.5?`<div><span>TVA <i>${q.tva}</i></span><b>− ${eur(t.tva)}</b></div>`:''}<div><span>Cotisations Urssaf <i>${q.cot}</i></span><b>− ${eur(t.cot)}</b></div><div><span>Impôt sur le revenu <i>${q.imp}</i></span><b>− ${eur(t.imp)}</b></div><div class="rptr"><span>Net des ventes <i>${q.net}</i></span><b>${eur(t.net)}</b></div><p class="sub" style="margin:6px 0 0;font-size:11.5px">${rpNote(g)}</p></div>`};
  const plaf=g=>{const r=rg(g),t=T[g],ca=t.com,reel=r.regime==='reel';const bar=(v,max,lab,extra)=>{const p=v/max*100;return`<div class="sub" style="margin-top:6px">${lab} : <b>${eur(v)}</b> / ${eur(max)}${extra||''}${p>=100?' · <span class="late">dépassé</span>':''}</div><div class="meter"><i class="${p>80?'hot':''}" style="width:${Math.min(100,p)}%"></i></div>`};
    if(reel)return`<div class="rppl"><b>Plafonds</b><div class="sub">Régime réel : pas de plafond de chiffre d'affaires, ni de franchise de TVA.</div></div>`;
    return`<div class="rppl"><b>Plafonds ${y}</b>${bar(ca,n(r.seuil)||83600,'Micro-entreprise (activité libérale)')}${bar(ca,n(r.tva)||37500,'Franchise de TVA',' (seuil majoré 41 250 €)')}<div class="sub" style="margin-top:4px">Chiffre d'affaires = commissions après la part 3G Immo.</div></div>`};
  const warnM=[];if(T.Manon.com>n(rM.tva))warnM.push(`Chiffre d'affaires de Manon (${eur(T.Manon.com)}) au-dessus de la franchise de TVA (${eur(rM.tva)}) : TVA à facturer au-delà.`);if(T.Manon.com>n(rM.seuil))warnM.push(`Plafond de la micro-entreprise (${eur(rM.seuil)}) dépassé.`);
  const col=(g,cls)=>`<div class="rpcol ${cls}" data-rpdrop="${g}"><div class="rpch">${g?`${av(g,'sm')} <b>${g}</b><span class="sub">${T[g].n} vente${T[g].n>1?'s':''}</span>`:'<b>À répartir</b><span class="sub">glissez chaque vente vers Manon ou Nathalie</span>'}</div>${(g?D.L.filter(x=>x.col===g):libre).map(repCard).join('')||`<div class="rpvide">${g?'Glissez une vente ici':'Toutes les ventes sont réparties'}</div>`}${g?tot(g,T[g])+plaf(g):''}</div>`;
  const exM=repNet('Manon',10000,today()),exN=repNet('Nathalie',10000,today());
  const hyp=(g,P0)=>{const r=rg(g),reel=r.regime==='reel';const ip=(k,l,v)=>`<label>${l}<input type="number" step="any" data-rpp="${g}|${k}" value="${esc(v)}" ${canWrite?'':'disabled'}></label>`;
    return`<div class="card"><h3>${g} <span class="tag">${reel?'EI au réel':'micro-entreprise'}</span></h3><div class="form">${ip('pack','Pack réseau (€ / mois)',P0.pack)}<label>Part reversée au réseau<input value="${esc(r.part3g)} %" disabled></label>
     ${reel?`${ip('cotReel','Cotisations sociales (% du bénéfice)',P0.cotReel)}<label>TVA sur la commission<select data-rpp="${g}|tvaAss" ${canWrite?'':'disabled'}><option value="0" ${P0.tvaAss?'':'selected'}>Facturée en plus de la commission (neutre)</option><option value="1" ${P0.tvaAss?'selected':''}>Comprise dans la commission (prise dessus)</option></select></label>`:`<label>Cotisations Urssaf<input value="${String(tauxAt(g,today())).replace('.',',')} %${acreOn(g,today())?' (ACRE jusqu\'au '+dfr(r.acreFin)+', puis '+String(r.taux).replace('.',',')+' %)':''}" disabled></label><label>Impôt<select data-rpp="${g}|vl" ${canWrite?'':'disabled'}><option value="0" ${P0.vl?'':'selected'}>Barème (abattement de 34 %)</option><option value="1" ${P0.vl?'selected':''}>Versement libératoire (2,2 %)</option></select></label>`}
     ${reel||!P0.vl?ip('tmi','Tranche marginale d\'imposition (%)',P0.tmi):''}</div><p class="sub" style="margin:8px 0 0">Sur 10 000 € d'honoraires, il reste <b>${eur(g==='Manon'?exM.net:exN.net)}</b> à ${g}.</p></div>`};
  const avRows=D.av.map(v=>`<tr><td>${dfr(v.date)}</td><td>${esc(v.libelle)}</td><td class="num">${eur(v.montant)}</td><td>${canWrite?`<button class="ghost sm" data-rpavdel="${esc(v.id)}">Retirer</button>`:''}</td></tr>`).join('');
  const sum=Object.values(T).reduce((s,t)=>s+t.net,0);const chN=n(P.Nathalie.charges);
  const sitM=T.Manon.net-T.Manon.pack+D.avT,sitN=T.Nathalie.net-T.Nathalie.pack-chN-D.avT,pot=sitM+sitN,moit=pot/2,vir=sitM-moit;
  const capV=P.cap==='micro'?n(rM.seuil)||83600:P.cap==='none'?0:n(rM.tva)||37500;
  return pageHead('Répartition des ventes',`Sur quel compte passer chaque vente, et combien reverser pour partager en deux.`,`<select id="rpY" style="width:auto" aria-label="Année">${['2027','2028'].map(v=>`<option ${v===y?'selected':''}>${v}</option>`).join('')}</select>`)
   +rpSimple(y)+`<details class="rpdet" ${ui.rpDet?'open':''}><summary>Voir le détail des calculs (impôts, cotisations, plafonds, réglages)</summary><div class="card rpbil" style="margin-bottom:14px"><div><span>Net des ventes · Manon</span><b>${eur(T.Manon.net)}</b></div><div><span>Net des ventes · Nathalie</span><b>${eur(T.Nathalie.net)}</b></div><div><span>Net total à vous deux</span><b>${eur(sum)}</b></div><div><span>Après frais, à partager</span><b>${eur(pot)}</b></div><div><span>Pour chacune</span><b>${eur(moit)}</b></div>
    ${canWrite?`<div class="rpact"><button class="ghost sm" data-rpauto="1" title="Un maximum de ventes sur Manon tant que c'est plus rentable${capV?', sans dépasser '+eur(capV)+' de chiffre d\'affaires':''}">Proposer une répartition</button><button class="ghost sm" data-rpraz="1">Tout remettre à répartir</button></div>`:''}</div>
   <div class="rpboard">${col('','rplib')}${col('Manon','')}${col('Nathalie','')}</div>
   <p class="sub" style="margin:8px 0 16px">Ventes comptées : celles sous offre ou sous compromis et celles vendues en ${y} (les ventes de 2026 ne sont pas reprises). Sur téléphone, utilisez les boutons « → Manon » / « → Nathalie » de chaque vente. « Proposer une répartition » met un maximum de ventes sur Manon tant que c'est plus rentable pour vous deux${capV?`, sans dépasser ${eur(capV)} de chiffre d'affaires pour Manon (réglable en bas de page)`:''}.</p>
   <div class="card" style="margin-bottom:16px"><h3>Partage en deux · ${y}</h3><p class="sub" style="margin:-4px 0 10px">Le total gagné à vous deux, une fois retirés les frais de chacune (packs, charges de Nathalie, dépenses qu'elle paie pour Manon), est partagé à parts égales.</p>
    <div class="scroll"><table><thead><tr><th></th><th class="num">Manon</th><th class="num">Nathalie</th></tr></thead><tbody>
     <tr><td>Net des ventes</td><td class="num">${eur(T.Manon.net)}</td><td class="num">${eur(T.Nathalie.net)}</td></tr>
     <tr><td>Pack réseau (12 mois)</td><td class="num">− ${eur(T.Manon.pack)} <span class="sub">(${eur(P.Manon.pack)}/mois)</span></td><td class="num">− ${eur(T.Nathalie.pack)} <span class="sub">(${eur(P.Nathalie.pack)}/mois)</span></td></tr>
     <tr><td>Autres charges de Nathalie</td><td class="num">–</td><td class="num">− ${eur(chN)}</td></tr>
     <tr><td>Dépenses payées par Nathalie pour Manon</td><td class="num">+ ${eur(D.avT)} <span class="sub">(payées pour elle)</span></td><td class="num">− ${eur(D.avT)}</td></tr>
     <tr><td><b>Ce qui reste à chacune avant partage</b></td><td class="num"><b>${eur(sitM)}</b></td><td class="num"><b>${eur(sitN)}</b></td></tr>
     <tr><td><b>Après partage en deux</b></td><td class="num"><b>${eur(moit)}</b></td><td class="num"><b>${eur(moit)}</b></td></tr></tbody></table></div>
    <p style="margin:10px 0 0">${Math.abs(vir)<1?'Vous êtes déjà à parts égales.':`Pour partager en deux : <b>${vir>0?'Manon verse':'Nathalie verse'} ${eur(Math.abs(vir))} à ${vir>0?'Nathalie':'Manon'}</b> sur l'année.`}</p>
    <p class="sub" style="margin:6px 0 0">Ce versement se fait sur l'argent déjà net d'impôt et de cotisations. Faites valider avec votre comptable la façon de le faire (don familial, prise en charge de frais…).</p></div>
   <div class="card" style="margin-bottom:16px"><h3>Dépenses payées par Nathalie pour Manon · ${y}</h3><p class="sub" style="margin:-4px 0 8px">Publicité, restaurants… Elles comptent pour Manon, et pour Nathalie à leur coût réel (après l'économie d'impôt et de cotisations).</p>${avRows?`<div class="scroll"><table><thead><tr><th>Date</th><th>Dépense</th><th class="num">Montant</th><th></th></tr></thead><tbody>${avRows}</tbody></table></div>`:''}
    ${canWrite?`<div class="form" style="margin-top:10px"><label>Date<input type="date" id="rpAvD" value="${y}-01-01"></label><label>Dépense<input id="rpAvL" placeholder="Publicité Facebook, restaurant…"></label><label>Montant (€)<input type="number" step="any" id="rpAvM"></label><label style="align-self:end"><button class="ghost" data-rpavadd="1">Ajouter</button></label></div>`:''}</div>
   <div class="card" style="margin-bottom:12px"><h3>Hypothèses de calcul</h3><p class="sub" style="margin:-4px 0 10px">Statut, part réseau et cotisations de micro-entreprise viennent des Paramètres. Les taux d'imposition et de cotisations au réel sont des estimations à faire valider par votre comptable.</p><div class="grid g2">${AG.map(g=>hyp(g,P[g])).join('')}</div>
    <div class="form" style="margin-top:12px"><label>Autres charges de Nathalie (€ / an, hors pack)<input type="number" step="any" data-rpp="Nathalie|charges" value="${esc(P.Nathalie.charges||'')}" ${canWrite?'':'disabled'}></label><label>Limite de chiffre d'affaires pour Manon (« Proposer une répartition »)<select data-rpcap="1" ${canWrite?'':'disabled'}><option value="tva" ${P.cap==='tva'?'selected':''}>Franchise de TVA (${eur(n(rM.tva)||37500)})</option><option value="micro" ${P.cap==='micro'?'selected':''}>Plafond micro-entreprise (${eur(n(rM.seuil)||83600)})</option><option value="none" ${P.cap==='none'?'selected':''}>Pas de limite</option></select></label></div></div></details>`}
async function rpMove(k,g){const o=RP();if(g)o.choix[k]=g;else delete o.choix[k];CFG.reglages=Object.assign({},CFG.reglages,{repartition:o});render();try{await db.doc('config/reglages').set(CFG.reglages)}catch(_){toast('Enregistrement impossible')}}
document.addEventListener('dragstart',e=>{const c=e.target.closest&&e.target.closest('[data-rpk]');if(!c)return;e.dataTransfer.setData('text/plain',c.dataset.rpk);e.dataTransfer.effectAllowed='move';c.classList.add('drag')});
document.addEventListener('dragend',e=>{document.querySelectorAll('.rpc.drag,.rpcol.over').forEach(x=>x.classList.remove('drag','over'))});
document.addEventListener('dragover',e=>{const z=e.target.closest&&e.target.closest('[data-rpdrop]');if(!z)return;e.preventDefault();document.querySelectorAll('.rpcol.over').forEach(x=>x!==z&&x.classList.remove('over'));z.classList.add('over')});
document.addEventListener('drop',e=>{const z=e.target.closest&&e.target.closest('[data-rpdrop]');if(!z)return;e.preventDefault();const k=e.dataTransfer.getData('text/plain');if(k)rpMove(k,z.dataset.rpdrop)});
document.addEventListener('click',async e=>{const t=e.target.closest('[data-rpmv],[data-rpauto],[data-rpraz]');if(!t)return;e.preventDefault();
  if(t.dataset.rpmv){const[k,g]=t.dataset.rpmv.split('|');rpMove(k,g);return}
  const y=ui.rpY&&ui.rpY>='2027'?ui.rpY:'2027';const D=repData(y),o=RP();
  if(t.dataset.rpraz){if(!await ask('<h2>Tout remettre à répartir ?</h2><p>Toutes les ventes de la page repassent dans « À répartir ».</p>','Remettre à zéro',false,'Annuler'))return;D.L.forEach(x=>delete o.choix[x.k])}
  else{const rM=rg('Manon'),cap=o.cap==='micro'?n(rM.seuil)||83600:o.cap==='none'?Infinity:n(rM.tva)||37500;let ca=0;const L=[...D.L].sort((a,b)=>(b.M.net-b.N.net)/b.M.com-(a.M.net-a.N.net)/a.M.com);
    for(const x of L){const g=x.M.net>x.N.net&&ca+x.M.com<=cap?'Manon':'Nathalie';o.choix[x.k]=g;if(g==='Manon')ca+=x.M.com}}
  try{await rpSave(o);render();toast(t.dataset.rpraz?'Ventes remises à répartir':'Répartition proposée : ajustez en glissant les ventes')}catch(_){toast('Enregistrement impossible')}});
document.addEventListener('change',async e=>{const t=e.target;if(t.id==='rpY'){ui.rpY=t.value;render();return}
  if(t.dataset&&t.dataset.rpcap){const o=RP();o.cap=t.value;try{await rpSave(o);render()}catch(_){toast('Enregistrement impossible')}return}
  if(t.dataset&&t.dataset.rpch!=null){const o=RP();const v=t.value;if(v)o.choix[t.dataset.rpch]=v;else delete o.choix[t.dataset.rpch];try{await rpSave(o);toast('Décision enregistrée');render()}catch(_){toast('Enregistrement impossible')}return}
  if(t.dataset&&t.dataset.rpp){const o=RP();const[a,b]=t.dataset.rpp.split('|');if(b){o[a]=Object.assign({},o[a],{[b]:+t.value||0})}else o[a]=+t.value||0;delete o.Manon.__;try{await rpSave(o);render()}catch(_){toast('Enregistrement impossible')}}});
document.addEventListener('click',async e=>{const t=e.target.closest('[data-rpavadd],[data-rpavdel]');if(!t)return;e.preventDefault();const o=RP();
  if(t.dataset.rpavadd){const d=$('#rpAvD').value,l=$('#rpAvL').value.trim(),m=+$('#rpAvM').value;if(!l||!m)return toast('Indiquez la dépense et son montant');o.avantages.push({id:uid(),date:d||today(),libelle:l,montant:m})}
  else o.avantages=o.avantages.filter(v=>v.id!==t.dataset.rpavdel);try{await rpSave(o);render()}catch(_){toast('Enregistrement impossible')}});

document.addEventListener('toggle',e=>{if(e.target.classList&&e.target.classList.contains('rpdet'))ui.rpDet=e.target.open},true);
