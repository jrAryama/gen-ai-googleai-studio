import express from 'express';
import { createServer as createViteServer } from 'vite';
import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const db = new Database('sportshub.db');

// Initialize Database Tables
db.exec(`
  CREATE TABLE IF NOT EXISTS categories (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL UNIQUE,
    icon TEXT
  );

  CREATE TABLE IF NOT EXISTS players (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    team TEXT NOT NULL,
    sport TEXT NOT NULL,
    photo TEXT,
    stats TEXT -- JSON string
  );

  CREATE TABLE IF NOT EXISTS matches (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    sport TEXT NOT NULL,
    team1 TEXT NOT NULL,
    team2 TEXT NOT NULL,
    score1 TEXT,
    score2 TEXT,
    status TEXT DEFAULT 'upcoming', -- live, finished, upcoming
    startTime DATETIME,
    details TEXT -- JSON string for scorecard, timeline etc
  );

  CREATE TABLE IF NOT EXISTS news (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    category TEXT NOT NULL,
    image TEXT,
    author TEXT,
    publishedAt DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

// Seed Initial Data if empty
const categoryCount = db.prepare('SELECT COUNT(*) as count FROM categories').get() as { count: number };
if (categoryCount.count === 0) {
  const insertCat = db.prepare('INSERT INTO categories (name, icon) VALUES (?, ?)');
  ['Cricket', 'Football', 'Basketball', 'Tennis'].forEach(cat => insertCat.run(cat, cat.toLowerCase()));

  const insertNews = db.prepare('INSERT INTO news (title, content, category, image, author) VALUES (?, ?, ?, ?, ?)');
  insertNews.run('India wins Thriller against Pakistan', 'A last ball finish saw India clinch victory...', 'Cricket', 'https://picsum.photos/seed/cricket/800/400', 'Sports Desk');
  insertNews.run('Champions League Final Set', 'Real Madrid to face Liverpool in Paris...', 'Football', 'https://picsum.photos/seed/football/800/400', 'Football Weekly');

  const insertMatch = db.prepare('INSERT INTO matches (sport, team1, team2, score1, score2, status, startTime) VALUES (?, ?, ?, ?, ?, ?, ?)');
  insertMatch.run('Cricket', 'India', 'Australia', '245/4', '120/2', 'live', new Date().toISOString());
  insertMatch.run('Football', 'Man City', 'Arsenal', '2', '1', 'live', new Date().toISOString());
  insertMatch.run('Basketball', 'Lakers', 'Warriors', '0', '0', 'upcoming', new Date(Date.now() + 86400000).toISOString());
}

async function startServer() {
  const app = express();
  app.use(express.json());

  // API Routes
  app.get('/api/news', (req, res) => {
    const news = db.prepare('SELECT * FROM news ORDER BY publishedAt DESC').all();
    res.json(news);
  });

  app.get('/api/matches', (req, res) => {
    const matches = db.prepare('SELECT * FROM matches ORDER BY startTime DESC').all();
    res.json(matches);
  });

  app.get('/api/players', (req, res) => {
    const players = db.prepare('SELECT * FROM players').all();
    res.json(players);
  });

  app.get('/api/categories', (req, res) => {
    const categories = db.prepare('SELECT * FROM categories').all();
    res.json(categories);
  });

  // Admin Routes (Simplified for demo)
  app.post('/api/admin/news', (req, res) => {
    const { title, content, category, image, author } = req.body;
    const info = db.prepare('INSERT INTO news (title, content, category, image, author) VALUES (?, ?, ?, ?, ?)').run(title, content, category, image, author);
    res.json({ id: info.lastInsertRowid });
  });

  // Vite integration
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.join(__dirname, 'dist', 'index.html'));
    });
  }

  const PORT = 3000;
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

startServer();
