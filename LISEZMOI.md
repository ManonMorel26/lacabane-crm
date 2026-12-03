# La Cabane – CRM · web app

Web app indépendante de Claude : hébergée sur GitHub Pages, données dans Supabase, connexion Google pour Gmail et l'agenda.

## Mise en route (une seule fois)

### 1. Supabase (la base de données)
1. Ouvrir https://supabase.com → le projet du site (lvvgbfyhtoatcflsskhg) → **SQL Editor**.
2. Coller le contenu de `supabase.sql`, en remplaçant `EMAIL_DE_MANON` et `EMAIL_DE_NATHALIE` par vos e-mails de connexion, puis **Run**.
3. **Authentication → Users → Add user → Create new user** : créer Manon et Nathalie (e-mail + mot de passe, cocher « Auto Confirm User »).
4. **Authentication → URL Configuration** : ajouter l'adresse de la web app dans « Redirect URLs » (pour « Mot de passe oublié »).

### 2. GitHub Pages (l'hébergement, gratuit)
1. Dépôt public `lacabane-crm` : **Settings → Pages → Deploy from a branch → main / (root)**.
2. Adresse : https://manonmorel26.github.io/lacabane-crm/ (ou `crm.lacabane-immo.com` avec un enregistrement CNAME chez OVH vers `manonmorel26.github.io`).

### 3. Google (Gmail et Agenda)
1. https://console.cloud.google.com → nouveau projet « La Cabane CRM ».
2. **API et services → Bibliothèque** : activer **Gmail API** et **Google Calendar API**.
3. **Écran de consentement OAuth** : type Externe, nom « La Cabane CRM », ajouter vos adresses Google en « utilisateurs test ».
4. **Identifiants → Créer → ID client OAuth → Application Web** : origine JavaScript autorisée = l'adresse de la web app (ex. `https://manonmorel26.github.io`).
5. Copier l'identifiant (`…apps.googleusercontent.com`) dans le CRM : **Paramètres → Web app → Connexion Google**.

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
