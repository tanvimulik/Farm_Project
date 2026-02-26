const express = require('express');
const router = express.Router();
const pool = require('../config/database');
const { authMiddleware } = require('../middleware/auth');

// Submit rating
router.post('/', authMiddleware, async (req, res) => {
  const client = await pool.connect();
  
  try {
    const { to_user_id, order_id, rating, review, role_context } = req.body;

    if (rating < 1 || rating > 5) {
      return res.status(400).json({ error: 'Rating must be between 1 and 5' });
    }

    await client.query('BEGIN');

    // Insert rating
    const ratingResult = await client.query(
      `INSERT INTO ratings (from_user_id, to_user_id, order_id, rating, review, role_context)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [req.user.userId, to_user_id, order_id, rating, review, role_context]
    );

    // Update user's rating score
    if (role_context === 'farmer') {
      await client.query(
        `UPDATE farmers 
         SET rating_score = (
           SELECT AVG(rating) FROM ratings 
           JOIN users u ON ratings.to_user_id = u.id
           JOIN farmers f ON u.id = f.user_id
           WHERE f.user_id = $1
         ),
         total_ratings = total_ratings + 1
         WHERE user_id = $1`,
        [to_user_id]
      );
    } else if (role_context === 'buyer') {
      await client.query(
        `UPDATE buyers 
         SET rating_score = (
           SELECT AVG(rating) FROM ratings 
           JOIN users u ON ratings.to_user_id = u.id
           JOIN buyers b ON u.id = b.user_id
           WHERE b.user_id = $1
         ),
         total_ratings = total_ratings + 1
         WHERE user_id = $1`,
        [to_user_id]
      );
    }

    await client.query('COMMIT');

    res.status(201).json({
      message: 'Rating submitted successfully',
      rating: ratingResult.rows[0]
    });

  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Submit rating error:', error);
    res.status(500).json({ error: 'Failed to submit rating' });
  } finally {
    client.release();
  }
});

// Get ratings for a user
router.get('/user/:userId', authMiddleware, async (req, res) => {
  try {
    const { userId } = req.params;

    const result = await pool.query(
      `SELECT r.*, u.phone as from_user_phone
       FROM ratings r
       JOIN users u ON r.from_user_id = u.id
       WHERE r.to_user_id = $1
       ORDER BY r.created_at DESC`,
      [userId]
    );

    res.json({ ratings: result.rows });

  } catch (error) {
    console.error('Get ratings error:', error);
    res.status(500).json({ error: 'Failed to fetch ratings' });
  }
});

module.exports = router;
