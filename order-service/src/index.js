const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5002;

app.use(cors());
app.use(express.json());

const orders = [];

function calculateTotal(items) {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'order-service' });
});

app.get('/orders', (req, res) => {
  res.json({ orders });
});

app.post('/order', (req, res) => {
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
  const order = {
    orderId: `ORD-${Date.now()}`,
    customerName,
    deliveryMode,
    note,
    total,
    status: 'confirmed',
    items: normalizedItems,
    createdAt: new Date().toISOString(),
  };

  orders.unshift(order);
  orders.splice(10);

  res.status(201).json({
    message: 'Order confirmed',
    order,
  });
});

app.listen(PORT, () => console.log(`Order Service running on ${PORT}`));