const express = require('express');
const router = express.Router();
const pool = require('../db');
const jwt = require('jsonwebtoken');

const SECRET = 'supersecret123';

// Middleware prüfung JWT
function authMiddleware(req, res, next) {
    const auth = req.headers['authorization'];
    if (!auth) return res.status(401).json({ error: 'No token' });

    const token = auth.split(' ')[1];
    try {
        const payload = jwt.verify(token, SECRET);
        req.user = payload;
        next();
    } catch {
        res.status(401).json({ error: 'Invalid token' });
    }
}

// GET /robots — alle robote
router.get('/', authMiddleware, async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM robots ORDER BY id');
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Failed to fetch robots' });
    }
});

// POST /robots — new robot
router.post('/', authMiddleware, async (req, res) => {
    const { name, lat, lon } = req.body;
    try {
        const result = await pool.query(
            'INSERT INTO robots (name, lat, lon) VALUES ($1, $2, $3) RETURNING *',
            [name, lat, lon]
        );
        res.json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Failed to add robot' });
    }
});

// POST /robots/:id/move — random
router.post('/:id/move', authMiddleware, async (req, res) => {
    const id = req.params.id;
    const lat = Math.random() * 180 - 90;
    const lon = Math.random() * 360 - 180;

    try {
        await pool.query(
            'UPDATE robots SET lat=$1, lon=$2, updated_at=NOW() WHERE id=$3',
            [lat, lon, id]
        );
        const robot = await pool.query('SELECT * FROM robots WHERE id=$1', [id]);
        res.json(robot.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Failed to move robot' });
    }
});

module.exports = router;
