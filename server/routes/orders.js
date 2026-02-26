const express = require('express');
const router = express.Router();
const pool = require('../config/database');
const { authMiddleware, roleMiddleware } = require('../middleware/auth');

// Create order (Buyer)
router.post('/', authMiddleware, roleMiddleware('buyer'), async (req, res) => {
  const client = await pool.connect();
  
  try {
    const { crop_id, quantity, price_offered, delivery_date, delivery_type } = req.body;

    await client.query('BEGIN');

    // Get buyer_id
    const buyerResult = await client.query(
      'SELECT id FROM buyers WHERE user_id = $1',
      [req.user.userId]
    );

    if (buyerResult.rows.length === 0) {
      await client.query('ROLLBACK');
      return res.status(404).json({ error: 'Buyer profile not found' });
    }

    const buyer_id = buyerResult.rows[0].id;

    // Check crop availability
    const cropResult = await client.query(
      'SELECT * FROM crops WHERE id = $1 AND status = $2',
      [crop_id, 'available']
    );

    if (cropResult.rows.length === 0) {
      await client.query('ROLLBACK');
      return res.status(404).json({ error: 'Crop not available' });
    }

    const crop = cropResult.rows[0];

    if (crop.quantity < quantity) {
      await client.query('ROLLBACK');
      return res.status(400).json({ error: 'Insufficient quantity available' });
    }

    // Create order
    const orderResult = await client.query(
      `INSERT INTO orders (buyer_id, crop_id, quantity, price_offered, delivery_date, delivery_type, status)
       VALUES ($1, $2, $3, $4, $5, $6, 'pending')
       RETURNING *`,
      [buyer_id, crop_id, quantity, price_offered, delivery_date, delivery_type]
    );

    const order = orderResult.rows[0];

    // Update crop quantity or status
    if (crop.quantity === quantity) {
      await client.query(
        'UPDATE crops SET status = $1 WHERE id = $2',
        ['assigned', crop_id]
      );
    } else {
      await client.query(
        'UPDATE crops SET quantity = quantity - $1 WHERE id = $2',
        [quantity, crop_id]
      );
    }

    await client.query('COMMIT');

    // Notify farmer
    const io = req.app.get('io');
    io.to(`user-${crop.farmer_id}`).emit('new-order', order);

    res.status(201).json({
      message: 'Order created successfully',
      order
    });

  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Create order error:', error);
    res.status(500).json({ error: 'Failed to create order' });
  } finally {
    client.release();
  }
});

// Accept order (Farmer)
router.put('/:id/accept', authMiddleware, roleMiddleware('farmer'), async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `UPDATE orders SET status = 'accepted' WHERE id = $1 RETURNING *`,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Order not found' });
    }

    // Trigger cluster assignment
    const io = req.app.get('io');
    io.emit('order-accepted', result.rows[0]);

    res.json({
      message: 'Order accepted',
      order: result.rows[0]
    });

  } catch (error) {
    console.error('Accept order error:', error);
    res.status(500).json({ error: 'Failed to accept order' });
  }
});

// Confirm delivery (Buyer)
router.put('/:id/confirm-delivery', authMiddleware, roleMiddleware('buyer'), async (req, res) => {
  const client = await pool.connect();
  
  try {
    const { id } = req.params;

    await client.query('BEGIN');

    // Update order status
    const orderResult = await client.query(
      `UPDATE orders SET status = 'delivered' WHERE id = $1 RETURNING *`,
      [id]
    );

    if (orderResult.rows.length === 0) {
      await client.query('ROLLBACK');
      return res.status(404).json({ error: 'Order not found' });
    }

    // Release payment from escrow
    await client.query(
      `UPDATE payments SET status = 'released', escrow_status = 'released' 
       WHERE order_id = $1 AND status = 'held'`,
      [id]
    );

    await client.query('COMMIT');

    // Notify farmer
    const io = req.app.get('io');
    io.emit('delivery-confirmed', orderResult.rows[0]);

    res.json({
      message: 'Delivery confirmed and payment released',
      order: orderResult.rows[0]
    });

  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Confirm delivery error:', error);
    res.status(500).json({ error: 'Failed to confirm delivery' });
  } finally {
    client.release();
  }
});

// Get order details
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `SELECT o.*, c.crop_type, c.quantity as crop_quantity,
              f.name as farmer_name, f.village as farmer_village, f.rating_score as farmer_rating,
              b.name as buyer_name, b.buyer_type, b.rating_score as buyer_rating,
              p.amount as payment_amount, p.status as payment_status
       FROM orders o
       JOIN crops c ON o.crop_id = c.id
       JOIN farmers f ON c.farmer_id = f.id
       JOIN buyers b ON o.buyer_id = b.id
       LEFT JOIN payments p ON o.id = p.order_id
       WHERE o.id = $1`,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Order not found' });
    }

    res.json({ order: result.rows[0] });

  } catch (error) {
    console.error('Get order error:', error);
    res.status(500).json({ error: 'Failed to fetch order' });
  }
});

module.exports = router;
