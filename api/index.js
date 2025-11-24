require('dotenv').config(); // .env грузим сразу

const express = require('express');
const cors = require('cors');
const http = require('http');
const WebSocket = require('ws');
const pool = require('./db'); // подключение к PostgreSQL

const app = express();
const server = http.createServer(app);

// CORS — разрешаем фронт
app.use(cors({
    origin: 'http://localhost:3001',
    credentials: true
}));

app.use(express.json());

// Роуты
app.use('/auth', require('./routes/auth'));
app.use('/robots', require('./routes/robots'));

// Test route
app.get('/', (req, res) => {
    res.send('API FUNCTIONIERT');
});

// ------------------------------
// WebSocket сервер
// ------------------------------
const wss = new WebSocket.Server({ server });

const clients = new Set();

wss.on('connection', (ws) => {
    console.log('Cunden conneckt WS');
    clients.add(ws);

    ws.on('close', () => {
        clients.delete(ws);
        console.log('Cunden schlost');
    });

    ws.on('error', (err) => {
        console.error('WS error:', err);
        clients.delete(ws);
    });
});

// ------------------------------
// coordinate für alle
// ------------------------------
async function broadcastRobots() {
    try {
        const result = await pool.query('SELECT * FROM robots');
        const data = JSON.stringify(result.rows);

        for (const client of clients) {
            if (client.readyState === WebSocket.OPEN) {
                try {
                    client.send(data);
                } catch (err) {
                    console.error('error senden WS:', err);
                }
            }
        }
    } catch (err) {
        console.error('error für senden robots:', err);
    }
}

// ------------------------------
// upgrade 2 second
// ------------------------------
setInterval(async () => {
    try {
        const { rows: robots } = await pool.query('SELECT id FROM robots');


        const updates = robots.map(robot => {
            const lat = Math.random() * 180 - 90;
            const lon = Math.random() * 360 - 180;
            return pool.query(
                'UPDATE robots SET lat=$1, lon=$2, updated_at=NOW() WHERE id=$3',
                [lat, lon, robot.id]
            );
        });

        await Promise.all(updates);

        await broadcastRobots();

    } catch (err) {
        console.error('error position ropots:', err);
    }
}, 2000);

// ------------------------------
// Запуск
// ------------------------------
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`API mit WebSocket läuft auf Port ${PORT}`));
