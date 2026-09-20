const express = require('express');
const fs = require('fs');
const path = require('path');
const router = express.Router();

router.get('/', (req, res) => {
    try {
        const brokersPath = path.join(__dirname, '../data/brokers.json');
        const brokers = JSON.parse(fs.readFileSync(brokersPath, 'utf8'));
        res.json(brokers);
    } catch (error) {
        res.status(500).json({ error: 'Failed to load brokers' });
    }
});

module.exports = router;
