# ulm85230

Site web pour ULM Records avec backend Node.js et base de données SQLite.

## Installation et démarrage

1. Installez les dépendances :
   ```bash
   npm install
   ```

2. Démarrez le serveur :
   ```bash
   npm start
   ```
   Ou en mode développement :
   ```bash
   npm run dev
   ```

3. Ouvrez votre navigateur à `http://localhost:3000`

## Structure du projet

- `database.sql` : Schéma de la base de données
- `db.js` : Initialisation de la base SQLite
- `server.js` : Serveur Express avec les routes API
- `public/` : Fichiers front-end (HTML, CSS, JS)
- `package.json` : Dépendances Node.js

## API Routes

- `POST /api/login` : Connexion utilisateur
- `POST /api/register` : Inscription nouvel utilisateur
- `GET /api/profiles` : Obtenir tous les profils (admin)
- `GET /api/profile/:username` : Obtenir un profil spécifique
- `PUT /api/profile/:username` : Mettre à jour un profil
- `PUT /api/profile/:username/password` : Changer mot de passe

## Migration depuis localStorage

Le fichier `public/js/api.js` fournit des fonctions pour remplacer localStorage par des appels API. Adaptez votre code JavaScript existant pour utiliser `ApiStorage` au lieu de `localStorage`.

Exemple :
```javascript
// Ancien code
const profiles = JSON.parse(localStorage.getItem('ulm_profiles') || '{}');

// Nouveau code
const profiles = await ApiStorage.getProfiles();
```

## Déploiement

Pour la production, changez `API_BASE_URL` dans `api.js` vers l'URL de votre serveur déployé. Utilisez une base de données plus robuste comme PostgreSQL si nécessaire.