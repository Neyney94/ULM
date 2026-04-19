const sqlite3 = require('sqlite3').verbose();
const fs = require('fs');
const path = require('path');

// Chemin vers la base de données
const dbPath = path.join(__dirname, 'ulm_database.db');

// Créer la base de données
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Erreur lors de l\'ouverture de la base de données:', err.message);
  } else {
    console.log('Connexion à la base de données SQLite réussie.');
  }
});

// Lire et exécuter le fichier SQL
const sqlFile = path.join(__dirname, 'database.sql');
const sql = fs.readFileSync(sqlFile, 'utf8');

db.exec(sql, (err) => {
  if (err) {
    console.error('Erreur lors de l\'exécution du SQL:', err.message);
  } else {
    console.log('Base de données initialisée avec succès.');
  }
});

module.exports = db;