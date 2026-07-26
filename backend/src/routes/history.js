const express = require('express');
const router = express.Router();
const pool = require('../db/pool');

// POST /api/history - log a new search
router.post('/', async (req, res) => {
  const { city, country, temperature } = req.body;

  if (!city) {
    return res.status(400).json({ error: 'City is required' });
  }

  try {
    const result = await pool.query(
      `INSERT INTO search_history (city, country, temperature)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [city, country || null, temperature || null]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'Failed to save search history' });
  }
});

// GET /api/history - last 10 unique cities (most recent search per city)
router.get('/', async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT DISTINCT ON (city) *
       FROM search_history
       ORDER BY city, searched_at DESC`
    );
    // DISTINCT ON groups by city, but we still want overall recency order
    const sorted = result.rows.sort(
      (a, b) => new Date(b.searched_at) - new Date(a.searched_at)
    );
    res.json(sorted.slice(0, 10));
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'Failed to fetch search history' });
  }
});
    

module.exports = router;