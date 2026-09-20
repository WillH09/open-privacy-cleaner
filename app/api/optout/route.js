const express = require('express');
const router = express.Router();

router.post('/', (req, res) => {
    const { firstName, lastName, city, state, email, brokerId } = req.body;
    // Here you would typically interact with the broker's API to opt out
    // For now, we'll simulate a response
    const requires_manual_action = Math.random() > 0.5;
    res.json({ requires_manual_action });
});

module.exports = router;
