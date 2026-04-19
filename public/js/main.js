// Fichier principal JavaScript
console.log('Bienvenue sur le site ULM !');

// Import de l'API pour remplacer localStorage
import { ApiStorage, STORAGE_KEYS } from './api.js';

// Exemple d'utilisation :
// Au lieu de localStorage.getItem(STORAGE_KEYS.profiles), utilisez ApiStorage.getProfiles()
// Pour la connexion : ApiStorage.loginUser(username, password)
// Pour obtenir l'utilisateur actuel : ApiStorage.getCurrentUser()

// Note : Adaptez votre code existant pour utiliser ces fonctions API au lieu de localStorage
// Par exemple, remplacez :
// const profiles = JSON.parse(localStorage.getItem(STORAGE_KEYS.profiles) || '{}');
// par :
// const profiles = await ApiStorage.getProfiles();