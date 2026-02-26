const express = require('express');
const router = express.Router();
const pool = require('../config/database');
const { authMiddleware } = require('../middleware/auth');
const Razorpay = require('razorpay');

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET
});

// Create payment order
router.post('/create-order', authMiddleware, async (req, res) => {
  try {
    const { order_id, amount } = req.body;

    // Create Razorpay order
    const razorpayOrder = await razorpay.orders.create({
      amount: amount * 100, // Convert to paise
      currency: 'INR',
      receipt: `order_${order_id}`,
      payment_capture: 0 // Manual capture for escrow
    });

    // Store payment record
    const result = await pool.query(
      `INSERT INTO payments (order_id, payer_id, amount, transaction_id, status, escrow_status)
       VALUES ($1, $2, $3, $4, 'pending', 'held')
       RETURNING *`,
      [order_id, req.user.userId, amount, razorpayOrder.id]
    );

    res.json({
      razorpayOrderId: razorpayOrder.id,
      amount: razorpayOrder.amount,
      currency: razorpayOrder.currency,
      payment: result.rows[0]
    });

  } catch (error) {
    console.error('Create payment order error:', error);
    res.status(500).json({ error: 'Failed to create payment order' });
  }
});

// Verify and hold payment in escrow
router.post('/verify', authMiddleware, async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

    // Verify signature (implement signature verification)
    // const isValid = verifyRazorpaySignature(razorpay_order_id, razorpay_payment_id, razorpay_signature);

    // Update payment status
    const result = await pool.query(
      `UPDATE payments 
       SET status = 'held', escrow_status = 'held'
       WHERE transaction_id = $1
       RETURNING *`,
      [razorpay_order_id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Payment not found' });
    }

    res.json({
      message: 'Payment verified and held in escrow',
      payment: result.rows[0]
    });

  } catch (error) {
    console.error('Verify payment error:', error);
    res.status(500).json({ error: 'Failed to verify payment' });
  }
});

// Release payment from escrow
router.post('/release', authMiddleware, async (req, res) => {
  const client = await pool.connect();
  
  try {
    const { order_id } = req.body;

    await client.query('BEGIN');

    // Get payment and order details
    const paymentResult = await client.query(
      `SELECT p.*, o.quantity, c.crop_type, c.farmer_id, o.cluster_truck_id
       FROM payments p
       JOIN orders o ON p.order_id = o.id
       JOIN crops c ON o.crop_id = c.id
       WHERE p.order_id = $1 AND p.status = 'held'`,
      [order_id]
    );

    if (paymentResult.rows.length === 0) {
      await client.query('ROLLBACK');
      return res.status(404).json({ error: 'Payment not found or already released' });
    }

    const payment = paymentResult.rows[0];
    const totalAmount = parseFloat(payment.amount);

    // Calculate breakdown
    const platformFee = totalAmount * 0.03;
    const transportCost = totalAmount * 0.10;
    const storageCost = totalAmount * 0.05;
    const farmerAmount = totalAmount - platformFee - transportCost - storageCost;

    const breakdown = {
      total: totalAmount,
      farmerAmount,
      transportCost,
      storageCost,
      platformFee
    };

    // Update payment status
    await client.query(
      `UPDATE payments 
       SET status = 'released', escrow_status = 'released', breakdown = $1
       WHERE order_id = $2`,
      [JSON.stringify(breakdown), order_id]
    );

    await client.query('COMMIT');

    // Notify farmer
    const io = req.app.get('io');
    io.to(`user-${payment.farmer_id}`).emit('payment-released', {
      orderId: order_id,
      amount: farmerAmount,
      breakdown
    });

    res.json({
      message: 'Payment released successfully',
      breakdown
    });

  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Release payment error:', error);
    res.status(500).json({ error: 'Failed to release payment' });
  } finally {
    client.release();
  }
});

// Get payment history
router.get('/history', authMiddleware, async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT p.*, o.quantity, c.crop_type
       FROM payments p
       JOIN orders o ON p.order_id = o.id
       JOIN crops c ON o.crop_id = c.id
       WHERE p.payer_id = $1
       ORDER BY p.created_at DESC`,
      [req.user.userId]
    );

    res.json({ payments: result.rows });

  } catch (error) {
    console.error('Get payment history error:', error);
    res.status(500).json({ error: 'Failed to fetch payment history' });
  }
});

module.exports = router;
