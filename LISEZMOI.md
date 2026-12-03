# La Cabane – CRM · web app

Web app indépendante de Claude : hébergée sur GitHub Pages, données dans Supabase, connexion Google pour Gmail et l'agenda.

## Mise en route (une seule fois)

### 1. Supabase (la base de données)
1. Ouvrir https://supabase.com → le projet du site (lvvgbfyhtoatcflsskhg) → **SQL Editor**.
2. Coller le contenu de `supabase.sql` puis **Run** (fait le 3 déc. 2026).
3. **Authentication → URL Configuration** : `https://manonmorel26.github.io/lacabane-crm/**` ajouté aux « Redirect URLs » (fait).
4. Première connexion : sur la page de connexion, saisir son e-mail puis « Première connexion : recevoir mon lien » ; ouvrir le lien reçu et choisir son mot de passe.

### 2. GitHub Pages (l'hébergement, gratuit)
1. Dépôt public `lacabane-crm` : **Settings → Pages → Deploy from a branch → main / (root)**.
2. Adresse : https://manonmorel26.github.io/lacabane-crm/ (ou `crm.lacabane-immo.com` avec un enregistrement CNAME chez OVH vers `manonmorel26.github.io`).

### 3. Google (Gmail, Agenda, Contacts) — fait le 3 déc. 2026
- Projet Google Cloud `la-cabane-crm` (compte manon.morel02@gmail.com), Gmail API, Google Calendar API et People API activées.
- Écran de consentement « La Cabane CRM », type Externe, mode Test ; utilisatrices tests : manon.morel02@gmail.com, nathaliechaudetmorel@gmail.com.
- ID client OAuth « CRM web app », origine `https://manonmorel26.github.io`, inscrit dans `config.js`.
- Dans le CRM : Paramètres → Web app → « Se connecter à Google » (à refaire environ toutes les heures quand Gmail/Agenda sont utilisés).

### 4. Reprendre les données
1. Dans la version Claude : **Paramètres → Sauvegardes → Exporter tout pour la web app (ZIP)**.
2. Dans la web app : **Paramètres → Web app → Importer le fichier ZIP**.

## Fichiers
- `index.html`, `app.js` : le CRM (même code que la version Claude).
- `shim.js` : branche le CRM sur Supabase et Google.
- `web.js` : adaptations propres à la web app (identité, flux 3G direct, connexion Google, import ZIP).
- `config.js` : adresse et clé publique Supabase, identifiant Google.
- `supabase.sql` : création des tables, des droits d'accès et de l'espace fichiers.
- `manifest.webmanifest`, `sw.js` : installation comme application (ordinateur, téléphone).
