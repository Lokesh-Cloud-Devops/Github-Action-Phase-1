const express = require('express');
const router = express.Router();

const payments = [];

// POST /api/payments - Create a payment
router.post('/', (req, res) => {
  const { amount, currency, description } = req.body;

  if (!amount || !currency) {
    return res.status(400).json({ error: 'amount and currency are required' });
  }

  if (typeof amount !== 'number' || amount <= 0) {
    return res.status(400).json({ error: 'amount must be a positive number' });
  }

  const payment = {
    id: `pay_${Date.now()}`,
    amount,
    currency: currency.toUpperCase(),
    description: description || '',
    status: 'pending',
    createdAt: new Date().toISOString()
  };

  payments.push(payment);
  res.status(201).json(payment);
});

// GET /api/payments - List all payments
router.get('/', (req, res) => {
  res.status(200).json({ payments, total: payments.length });
});

// GET /api/payments/:id - Get payment by ID
router.get('/:id', (req, res) => {
  const payment = payments.find(p => p.id === req.params.id);
  if (!payment) {
    return res.status(404).json({ error: 'Payment not found' });
  }
  res.status(200).json(payment);
});

// PATCH /api/payments/:id/status - Update payment status
router.patch('/:id/status', (req, res) => {
  const { status } = req.body;
  const validStatuses = ['pending', 'completed', 'failed'];

  if (!validStatuses.includes(status)) {
    return res.status(400).json({ error: `status must be one of: ${validStatuses.join(', ')}` });
  }

  const payment = payments.find(p => p.id === req.params.id);
  if (!payment) {
    return res.status(404).json({ error: 'Payment not found' });
  }

  payment.status = status;
  res.status(200).json(payment);
});

module.exports = router;
