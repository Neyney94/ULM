const express = require('express');
const bcrypt = require('bcrypt');
const cors = require('cors');
const bodyParser = require('body-parser');
const db = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Servir les fichiers statiques du front-end
app.use(express.static('public'));

// Route de connexion
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;

  db.get('SELECT * FROM users WHERE username = ?', [username], async (err, user) => {
    if (err) {
      return res.status(500).json({ error: 'Erreur serveur' });
    }

    if (!user) {
      return res.status(401).json({ error: 'Utilisateur non trouvé' });
    }

    const isValidPassword = await bcrypt.compare(password, user.passwordHash);
    if (!isValidPassword) {
      return res.status(401).json({ error: 'Mot de passe incorrect' });
    }

    // Retourner les infos utilisateur sans le hash
    const { passwordHash, ...userWithoutPassword } = user;
    res.json({ success: true, user: userWithoutPassword });
  });
});

// Route d'inscription (pour ajouter de nouveaux utilisateurs)
app.post('/api/register', async (req, res) => {
  const { username, password, prenom, nom, poste, email, phone } = req.body;

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    db.run(`INSERT INTO users (username, passwordHash, prenom, nom, poste, email, phone, memberSince)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [username, hashedPassword, prenom, nom, poste, email, phone, new Date().toISOString().split('T')[0]],
      function(err) {
        if (err) {
          if (err.code === 'SQLITE_CONSTRAINT_UNIQUE') {
            return res.status(400).json({ error: 'Nom d\'utilisateur déjà pris' });
          }
          return res.status(500).json({ error: 'Erreur lors de l\'inscription' });
        }
        res.json({ success: true, userId: this.lastID });
      });
  } catch (error) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

// Route pour obtenir tous les profils (pour admin)
app.get('/api/profiles', (req, res) => {
  db.all('SELECT id, username, prenom, nom, poste, email, phone, bio, playerId, memberSince, grades, avatarDataUrl, birth, iban, idCardDataUrl, driverLicenseDataUrl, documentFocus, lastPasswordUpdate FROM users', [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'Erreur serveur' });
    }
    res.json(rows);
  });
});

// Route pour obtenir un profil spécifique
app.get('/api/profile/:username', (req, res) => {
  const { username } = req.params;

  db.get('SELECT id, username, prenom, nom, poste, email, phone, bio, playerId, memberSince, grades, avatarDataUrl, birth, iban, idCardDataUrl, driverLicenseDataUrl, documentFocus, lastPasswordUpdate FROM users WHERE username = ?', [username], (err, row) => {
    if (err) {
      return res.status(500).json({ error: 'Erreur serveur' });
    }
    if (!row) {
      return res.status(404).json({ error: 'Utilisateur non trouvé' });
    }
    res.json(row);
  });
});

// Route pour mettre à jour un profil
app.put('/api/profile/:username', async (req, res) => {
  const { username } = req.params;
  const updates = req.body;

  // Ne pas permettre la mise à jour du mot de passe via cette route (utiliser une route séparée)
  delete updates.passwordHash;

  const fields = Object.keys(updates);
  const values = Object.values(updates);
  values.push(username);

  const setClause = fields.map(field => `${field} = ?`).join(', ');

  db.run(`UPDATE users SET ${setClause}, updated_at = CURRENT_TIMESTAMP WHERE username = ?`, values, function(err) {
    if (err) {
      return res.status(500).json({ error: 'Erreur lors de la mise à jour' });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Utilisateur non trouvé' });
    }
    res.json({ success: true });
  });
});

// Route pour changer le mot de passe
app.put('/api/profile/:username/password', async (req, res) => {
  const { username } = req.params;
  const { oldPassword, newPassword } = req.body;

  db.get('SELECT passwordHash FROM users WHERE username = ?', [username], async (err, user) => {
    if (err) {
      return res.status(500).json({ error: 'Erreur serveur' });
    }
    if (!user) {
      return res.status(404).json({ error: 'Utilisateur non trouvé' });
    }

    const isValidOldPassword = await bcrypt.compare(oldPassword, user.passwordHash);
    if (!isValidOldPassword) {
      return res.status(401).json({ error: 'Ancien mot de passe incorrect' });
    }

    const hashedNewPassword = await bcrypt.hash(newPassword, 10);

    db.run('UPDATE users SET passwordHash = ?, lastPasswordUpdate = CURRENT_TIMESTAMP WHERE username = ?', [hashedNewPassword, username], function(err) {
      if (err) {
        return res.status(500).json({ error: 'Erreur lors du changement de mot de passe' });
      }
      res.json({ success: true });
    });
  });
});

// Démarrer le serveur
app.listen(PORT, () => {
  console.log(`Serveur démarré sur le port ${PORT}`);
});