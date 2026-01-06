import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import pool from './config/db.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static files
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use(express.static(path.join(__dirname, 'public')));

// Routes
import postRoutes from './routes/postRoutes.js';
app.use('/api/posts', postRoutes);

// Health check / UI
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Test DB Connection
// pool.getConnection()
//     .then(connection => {
//         console.log('Connected to MySQL via RDS/Local successfully!');
//         connection.release();
//     })
//     .catch(err => {
//         console.error('Error connecting to MySQL:', err);
//     });

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
