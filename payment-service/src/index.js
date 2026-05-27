const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5003;

app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'payment-service' });
});

app.get('/payment', (req, res) => {
  res.json({ status: 'mock-ready', message: 'Payment service is ready for mock integration.' });
});

app.post('/payment/mimic', (req, res) => {
  const { orderId, amount, customerName } = req.body || {};

  if (!orderId) {
    return res.status(400).json({ error: 'orderId is required.' });
  }

  res.json({
    status: 'success',
    message: `Mock payment completed for ${customerName || 'customer'}.`,
    transactionId: `PAY-${Date.now()}`,
    orderId,
    amount,
    processedAt: new Date().toISOString(),
  });
});

app.listen(PORT, () => console.log(`Payment Service running on ${PORT}`));