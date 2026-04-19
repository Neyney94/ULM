-- Base de données SQL pour le site ULM Records
-- Création de la table des utilisateurs

CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username VARCHAR(50) UNIQUE NOT NULL,
    prenom VARCHAR(100),
    nom VARCHAR(100),
    poste VARCHAR(100),
    email VARCHAR(255),
    phone VARCHAR(20),
    bio TEXT,
    playerId VARCHAR(10),
    memberSince DATE,
    grades TEXT, -- Stocké en JSON pour les listes
    passwordHash VARCHAR(255) NOT NULL,
    avatarDataUrl TEXT,
    birth DATE,
    iban VARCHAR(34),
    idCardDataUrl TEXT,
    driverLicenseDataUrl TEXT,
    documentFocus VARCHAR(20),
    lastPasswordUpdate DATETIME,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insertion du compte admin par défaut
INSERT OR IGNORE INTO users (username, prenom, nom, poste, playerId, memberSince, grades, passwordHash) 
VALUES ('admin', 'Admin', 'ULM', 'CEO', '00001', '2024-01-01', '["Chief Executive Officer"]', 'b1e2e2e2e2e2e2e2e2e2e2e2e2e2e2e2e2e2e2e2e2e2e2e2e2e2e2e2e2e2e2e2e2');

-- Index pour optimiser les recherches
CREATE INDEX IF NOT EXISTS idx_username ON users(username);
CREATE INDEX IF NOT EXISTS idx_email ON users(email);