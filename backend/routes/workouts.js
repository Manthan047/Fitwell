const express = require('express');
const router = express.Router();

// Simple test endpoint
router.get('/', (req, res) => {
    res.json({ msg: 'Workouts route working' });
});

module.exports = router; 