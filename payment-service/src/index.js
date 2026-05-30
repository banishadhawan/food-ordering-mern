const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();
const PORT = process.env.PORT || 5003;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/devopsdb';

// Connect to MongoDB
mongoose.connect(MONGO_URI)
  .then(() => console.log(`Connected to MongoDB at ${MONGO_URI}`))
  .catch((err) => console.error('MongoDB connection error:', err));

// Payment Schema
const paymentSchema = new mongoose.Schema({
  orderId: { type: String, required: true },
  customerName: { type: String, required: true },
  amount: { type: Number, required: true },
  transactionId: { type: String, required: true },
  status: { type: String, required: true },
  items: [
    {
      id: String,
      name: String,
      category: String,
      price: Number,
      quantity: Number,
    }
  ],
  processedAt: { type: Date, default: Date.now },
});

const Payment = mongoose.model('Payment', paymentSchema);

app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'payment-service' });
});

app.get('/payment', (req, res) => {
  res.json({ status: 'mock-ready', message: 'Payment service is ready for mock integration.' });
});

app.post('/payment/mimic', async (req, res) => {
  const { orderId, amount, customerName, items = [] } = req.body || {};

  if (!orderId) {
    return res.status(400).json({ error: 'orderId is required.' });
  }

  const transactionId = `PAY-${Date.now()}`;
  const processedAt = new Date().toISOString();
  const status = 'success';

  try {
    const newPayment = new Payment({
      orderId,
      customerName: customerName || 'Guest',
      amount,
      transactionId,
      status,
      items,
      processedAt,
    });

    await newPayment.save();

    res.json({
      status,
      message: `Mock payment completed for ${customerName || 'customer'}.`,
      transactionId,
      orderId,
      amount,
      processedAt,
    });
  } catch (error) {
    console.error('Error saving payment:', error);
    res.status(500).json({ error: 'Failed to process and record payment.' });
  }
});

app.listen(PORT, () => console.log(`Payment Service running on ${PORT}`));