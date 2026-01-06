import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const run = async () => {
    let connection;
    try {
        // Connect without database first to create it
        connection = await mysql.createConnection({
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            multipleStatements: true
        });

        console.log('Connected to Database Server...');

        const schemaPath = path.join(__dirname, '../../db/schema.sql');
        const schema = await fs.readFile(schemaPath, 'utf8');

        console.log('Running schema to create/init database and tables...');
        await connection.query(schema);
        console.log('Database initialized successfully!');

    } catch (error) {
        console.error('Error initializing database:', error);
    } finally {
        if (connection) await connection.end();
    }
};

run();
