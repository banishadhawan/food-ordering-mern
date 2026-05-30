const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();
const PORT = process.env.PORT || 5002;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/devopsdb';

// Connect to MongoDB
mongoose.connect(MONGO_URI)
  .then(() => console.log(`Connected to MongoDB at ${MONGO_URI}`))
  .catch((err) => console.error('MongoDB connection error:', err));

// Order Schema
const orderSchema = new mongoose.Schema({
  orderId: { type: String, required: true, unique: true },
  customerName: { type: String, required: true },
  deliveryMode: { type: String, required: true },
  note: { type: String, default: '' },
  total: { type: Number, required: true },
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
  createdAt: { type: Date, default: Date.now },
});

const Order = mongoose.model('Order', orderSchema);

app.use(cors());
app.use(express.json());

function calculateTotal(items) {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'order-service' });
});

app.get('/orders', async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 }).limit(10);
    res.json({ orders });
  } catch (error) {
    console.error('Error fetching orders:', error);
    res.status(500).json({ error: 'Failed to fetch recent orders.' });
  }
});

app.post('/order', async (req, res) => {
  const {
    customerName = 'Guest',
    deliveryMode = 'pickup',
    note = '',
    items = [],
  } = req.body || {};

  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: 'At least one item is required.' });
  }

  const normalizedItems = items.map((item) => ({
    id: item.id,
    name: item.name,
    category: item.category || 'Custom',
    price: Number(item.price) || 0,
    quantity: Math.max(1, Number(item.quantity) || 1),
  }));

  const total = Number(calculateTotal(normalizedItems).toFixed(2));
  const orderId = `ORD-${Date.now()}`;

  try {
    const order = new Order({
      orderId,
      customerName,
      deliveryMode,
      note,
      total,
      status: 'confirmed',
      items: normalizedItems,
    });

    await order.save();

    res.status(201).json({
      message: 'Order confirmed',
      order,
    });
  } catch (error) {
    console.error('Error saving order:', error);
    res.status(500).json({ error: 'Failed to process and save order.' });
  }
});

app.listen(PORT, () => console.log(`Order Service running on ${PORT}`));