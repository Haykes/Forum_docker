const express = require('express');
const app = express();
const mysql = require('mysql2');

// Configuration de la base de données
const db = mysql.createPool({
    connectionLimit: 5,
    queueLimit: 30,
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

// Middleware pour parser le JSON et servir des fichiers statiques
app.disable('x-powered-by');
app.use(express.json({limit: '16kb'}));

// Configuration pour servir des fichiers statiques depuis le répertoire "public"
app.use(express.static('public'));

// Route pour afficher les messages
app.get('/messages', (req, res) => {
    db.query('SELECT pseudo, content, timestamp FROM messages ORDER BY timestamp DESC LIMIT 200', (err, rows) => {
        if (err) {
            console.error('Erreur lors de la récupération des messages.');
            return res.status(500).json({ error: 'Erreur lors de la récupération des messages' });
        }
        res.json(rows.reverse());
    });
});

// Route pour servir le fichier index.html
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/public/index.html');
});

// Démarrage du serveur sur le port 8080
const port = 8080;
app.listen(port, () => {
    console.log(`Serveur Thread démarré sur http://localhost:${port}`);
});
