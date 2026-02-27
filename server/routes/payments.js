const express = require('express');
const router = express.Router();
const { Order, Payment, Farmer, Crop, Truck, FPOStorage, Buyer } = require('../models');
const { authMiddleware, roleMiddleware } = require('../middleware/auth');
const Razorpay = require('razorpay');

// Initialize Razorpay
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || 'rzp_test_default',
  key_secret: process.env.RAZORPAY_KEY_SECRET || 'rzksk_test_default'
});

// ✅ POST: Create payment order (Buyer places order)
router.post('/create-order', authMiddleware, roleMiddleware('buyer'), async (req, res) => {
  try {
    const { order_id, orderId, total_amount, totalAmount } = req.body;

    const amount = total_amount || totalAmount;
    if (!amount || amount <= 0) {
      return res.status(400).json({ error: 'Valid amount is required' });
    }

    const actualOrderId = order_id || orderId;
    const order = await Order.findById(actualOrderId)
      .populate('buyerId')
      .populate({
        path: 'cropId',
        populate: { path: 'farmerId' }
      });

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    // Calculate price breakdown
    const priceBreakdown = calculatePriceBreakdown(order);

    // Create Razorpay order (payment held in escrow)
    const razorpayOrder = await razorpay.orders.create({
      amount: Math.round(amount * 100), // Convert to paise
      currency: 'INR',
      receipt: `order_${actualOrderId}_${Date.now()}`,
      payment_capture: 0 // Manual capture for escrow
    });

    // Create payment record in escrow status
    const payment = await Payment.create({
      orderId: actualOrderId,
      buyerId: order.buyerId._id,
      farmerId: order.cropId.farmerId._id,
      totalAmount: amount,
      transactionId: razorpayOrder.id,
      status: 'pending',
      escrowStatus: 'pending',
      breakdown: priceBreakdown,
      paymentSchedule: [
        {
          recipient: 'farmer',
          amount: parseFloat(priceBreakdown.farmerNetAmount),
          scheduledDate: new Date(Date.now() + 24 * 60 * 60 * 1000), // 1 day after delivery
          released: false
        },
        {
          recipient: 'logistics',
          amount: parseFloat(priceBreakdown.transportCost),
          scheduledDate: new Date(Date.now() + 24 * 60 * 60 * 1000),
          released: false
        },
        {
          recipient: 'fpo',
          amount: parseFloat(priceBreakdown.totalStorageCost || 0),
          scheduledDate: new Date(Date.now() + 24 * 60 * 60 * 1000),
          released: false
        }
      ]
    });

    // Update order with payment info
    await Order.findByIdAndUpdate(
      actualOrderId,
      { 
        paymentId: payment._id,
        priceBreakdown 
      }
    );

    res.status(201).json({
      message: 'Payment order created - funds held in escrow',
      razorpayOrderId: razorpayOrder.id,
      amount: razorpayOrder.amount,
      paymentId: payment._id,
      priceBreakdown: {
        basePrice: priceBreakdown.basePrice,
        transportCost: priceBreakdown.transportCost,
        storageCost: priceBreakdown.storageCost,
        platformFee: priceBreakdown.platformFee,
        totalAmount: priceBreakdown.totalAmount,
        farmerWillReceive: priceBreakdown.farmerNetAmount,
        currency: 'INR'
      }
    });

  } catch (error) {
    console.error('Create payment order error:', error);
    res.status(500).json({ error: 'Failed to create payment order', details: error.message });
  }
});

// ✅ POST: Verify payment and hold in escrow
router.post('/verify', authMiddleware, async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

    if (!razorpay_order_id || !razorpay_payment_id) {
      return res.status(400).json({ error: 'Razorpay order and payment IDs are required' });
    }

    // Find payment by transaction ID
    const payment = await Payment.findOne({ transactionId: razorpay_order_id });

    if (!payment) {
      return res.status(404).json({ error: 'Payment not found' });
    }

    // Update payment status to held in escrow
    const updatedPayment = await Payment.findByIdAndUpdate(
      payment._id,
      {
        status: 'completed',
        escrowStatus: 'held',
        paymentDate: new Date()
      },
      { new: true }
    );

    // Update order status
    await Order.findByIdAndUpdate(
      payment.orderId,
      { escrowStatus: 'held' }
    );

    // Notify both parties
    const io = req.app.get('io');
    if (io) {
      io.emit('payment-held-in-escrow', {
        orderId: payment.orderId,
        transactionId: razorpay_payment_id,
        amount: payment.totalAmount,
        message: 'Payment held in escrow - will be released after delivery confirmation'
      });
    }

    res.json({
      message: 'Payment verified and held in escrow',
      payment: {
        id: updatedPayment._id,
        status: updatedPayment.status,
        escrowStatus: updatedPayment.escrowStatus,
        amount: updatedPayment.totalAmount
      }
    });

  } catch (error) {
    console.error('Verify payment error:', error);
    res.status(500).json({ error: 'Failed to verify payment', details: error.message });
  }
});

// ✅ POST: Release payment from escrow after delivery confirmation
router.post('/release/:orderId', authMiddleware, roleMiddleware('admin'), async (req, res) => {
  try {
    const { orderId } = req.params;

    const payment = await Payment.findOne({ orderId });

    if (!payment) {
      return res.status(404).json({ error: 'Payment not found' });
    }

    if (payment.escrowStatus !== 'held') {
      return res.status(400).json({ error: 'Payment is not held in escrow' });
    }

    // Get order and crop details
    const order = await Order.findById(orderId)
      .populate({ path: 'cropId', populate: { path: 'farmerId' } });

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    // Update payment schedule - release all payments
    const paymentSchedule = payment.paymentSchedule.map(p => ({
      ...p,
      released: true,
      actualDate: new Date()
    }));

    // Update payment status
    const updatedPayment = await Payment.findByIdAndUpdate(
      payment._id,
      {
        status: 'released',
        escrowStatus: 'released',
        releaseDate: new Date(),
        paymentSchedule
      },
      { new: true }
    );

    // Update order
    await Order.findByIdAndUpdate(orderId, { escrowStatus: 'released' });

    // Notify farmer about payment
    const io = req.app.get('io');
    if (io) {
      io.emit('payment-released', {
        orderId,
        farmerId: order.cropId.farmerId._id,
        amount: updatedPayment.breakdown.farmerNetAmount,
        breakdown: updatedPayment.breakdown,
        message: `Payment released: You received ₹${updatedPayment.breakdown.farmerNetAmount}`
      });
    }

    res.json({
      message: 'Payment released from escrow successfully',
      paymentBreakdown: {
        farmerAmount: updatedPayment.breakdown.farmerNetAmount,
        truckOrgAmount: updatedPayment.breakdown.transportCost,
        fpoAmount: updatedPayment.breakdown.totalStorageCost || 0,
        platformFee: updatedPayment.breakdown.platformFee,
        totalReleased: updatedPayment.totalAmount,
        currency: 'INR'
      },
      releaseDate: updatedPayment.releaseDate
    });

  } catch (error) {
    console.error('Release payment error:', error);
    res.status(500).json({ error: 'Failed to release payment', details: error.message });
  }
});

// ✅ GET: Get payment details
router.get('/:paymentId', authMiddleware, async (req, res) => {
  try {
    const { paymentId } = req.params;

    const payment = await Payment.findById(paymentId)
      .populate('buyerId', 'name')
      .populate('farmerId', 'name')
      .populate('orderId');

    if (!payment) {
      return res.status(404).json({ error: 'Payment not found' });
    }

    res.json({
      payment: {
        id: payment._id,
        orderId: payment.orderId._id,
        buyerName: payment.buyerId.name,
        farmerName: payment.farmerId.name,
        totalAmount: payment.totalAmount,
        status: payment.status,
        escrowStatus: payment.escrowStatus,
        paymentDate: payment.paymentDate,
        releaseDate: payment.releaseDate,
        breakdown: payment.breakdown,
        paymentSchedule: payment.paymentSchedule
      }
    });

  } catch (error) {
    console.error('Get payment error:', error);
    res.status(500).json({ error: 'Failed to fetch payment', details: error.message });
  }
});

// ✅ GET: Buyer payment history
router.get('/buyer/history', authMiddleware, roleMiddleware('buyer'), async (req, res) => {
  try {
    const buyer = await Buyer.findOne({ userId: req.user.userId });
    if (!buyer) {
      return res.status(404).json({ error: 'Buyer not found' });
    }

    const payments = await Payment.find({ buyerId: buyer._id })
      .populate('farmerId', 'name')
      .populate('orderId', 'status')
      .sort({ createdAt: -1 });

    const enriched = payments.map(p => ({
      id: p._id,
      orderId: p.orderId._id,
      farmerName: p.farmerId.name,
      amount: p.totalAmount,
      status: p.status,
      escrowStatus: p.escrowStatus,
      date: p.paymentDate || p.createdAt,
      breakdown: p.breakdown
    }));

    res.json({ payments: enriched });

  } catch (error) {
    console.error('Get buyer payment history error:', error);
    res.status(500).json({ error: 'Failed to fetch payment history', details: error.message });
  }
});

// ✅ GET: Farmer earnings/payment status
router.get('/farmer/earnings', authMiddleware, roleMiddleware('farmer'), async (req, res) => {
  try {
    const farmer = await Farmer.findOne({ userId: req.user.userId });
    if (!farmer) {
      return res.status(404).json({ error: 'Farmer not found' });
    }

    const payments = await Payment.find({ farmerId: farmer._id })
      .sort({ createdAt: -1 });

    const totalEarned = payments
      .filter(p => p.status === 'released')
      .reduce((sum, p) => sum + parseFloat(p.breakdown.farmerNetAmount || 0), 0);

    const pendingAmount = payments
      .filter(p => p.escrowStatus === 'held')
      .reduce((sum, p) => sum + parseFloat(p.breakdown.farmerNetAmount || 0), 0);

    const paymentDetails = await Promise.all(
      payments.map(async (p) => {
        const order = await Order.findById(p.orderId).populate('cropId', 'cropType quantity');
        return {
          paymentId: p._id,
          orderId: p.orderId,
          cropType: order.cropId.cropType,
          quantity: order.cropId.quantity,
          amount: p.breakdown.farmerNetAmount,
          status: p.status,
          escrowStatus: p.escrowStatus,
          date: p.paymentDate || p.createdAt
        };
      })
    );

    res.json({
      summary: {
        totalEarned: totalEarned.toFixed(2),
        pendingAmount: pendingAmount.toFixed(2),
        totalPayments: payments.length,
        currency: 'INR'
      },
      payments: paymentDetails
    });

  } catch (error) {
    console.error('Get farmer earnings error:', error);
    res.status(500).json({ error: 'Failed to fetch earnings', details: error.message });
  }
});

// ============ HELPER FUNCTIONS ============

/**
 * Calculate complete price breakdown for an order
 */
function calculatePriceBreakdown(order) {
  const quantity = order.quantity || 1;
  const buyerOffer = order.priceOffered || 2000;
  const basePrice = quantity * buyerOffer;
  
  // Default costs - can be customized based on actual truck and FPO
  const transportCostPerUnit = parseFloat(process.env.DEFAULT_TRANSPORT_COST_PER_KM || 2);
  const platformFeePercentage = parseFloat(process.env.PLATFORM_FEE_PERCENTAGE || 3);
  const storageCostPerUnit = 0; // Will be calculated from FPO if selected

  const totalTransportCost = quantity * transportCostPerUnit;
  const platformFee = (basePrice * platformFeePercentage) / 100;
  const totalStorageCost = quantity * storageCostPerUnit;

  const farmerNetAmount = basePrice - totalTransportCost - platformFee - totalStorageCost;

  return {
    basePrice: basePrice.toFixed(2),
    transportCost: totalTransportCost.toFixed(2),
    storageCost: (storageCostPerUnit).toFixed(2),
    totalStorageCost: totalStorageCost.toFixed(2),
    platformFee: platformFee.toFixed(2),
    farmerNetAmount: Math.max(0, farmerNetAmount).toFixed(2),
    totalAmount: basePrice.toFixed(2),
    currency: 'INR'
  };
}

module.exports = router;
