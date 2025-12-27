const express = require('express');
const router = express.Router();
const db = require('../database');

// GET /services - List all services
router.get('/services', (req, res) => {
    const sql = "SELECT * FROM services";
    db.all(sql, [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ services: rows });
    });
});

module.exports = router;
