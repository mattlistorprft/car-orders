const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Database file path
const dbPath = path.join(__dirname, 'orders.json');

// Initialize database if it doesn't exist
if (!fs.existsSync(dbPath)) {
  const initialData = { orders: [] };
  fs.writeFileSync(dbPath, JSON.stringify(initialData, null, 2));
}

// Helper function to read orders from file
const readOrders = () => {
  try {
    const data = fs.readFileSync(dbPath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    return { orders: [] };
  }
};

// Helper function to write orders to file
const writeOrders = (data) => {
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
};

// Routes
app.get('/api/orders', (req, res) => {
  const data = readOrders();
  res.json(data.orders);
});

app.get('/api/orders/:id', (req, res) => {
  const data = readOrders();
  const order = data.orders.find(o => o.id === parseInt(req.params.id));
  if (!order) {
    return res.status(404).json({ error: 'Order not found' });
  }
  res.json(order);
});

app.post('/api/orders', (req, res) => {
  const data = readOrders();
  const newOrder = {
    id: data.orders.length > 0 ? Math.max(...data.orders.map(o => o.id)) + 1 : 1,
    ...req.body,
    orderDate: new Date().toISOString()
  };
  data.orders.push(newOrder);
  writeOrders(data);
  res.status(201).json(newOrder);
});

app.put('/api/orders/:id', (req, res) => {
  const data = readOrders();
  const orderIndex = data.orders.findIndex(o => o.id === parseInt(req.params.id));
  if (orderIndex === -1) {
    return res.status(404).json({ error: 'Order not found' });
  }
  data.orders[orderIndex] = { ...data.orders[orderIndex], ...req.body };
  writeOrders(data);
  res.json(data.orders[orderIndex]);
});

app.delete('/api/orders/:id', (req, res) => {
  const data = readOrders();
  const orderIndex = data.orders.findIndex(o => o.id === parseInt(req.params.id));
  if (orderIndex === -1) {
    return res.status(404).json({ error: 'Order not found' });
  }
  data.orders.splice(orderIndex, 1);
  writeOrders(data);
  res.json({ message: 'Order deleted successfully' });
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Honda Orders API is running' });
});

app.listen(PORT, () => {
  console.log(`Honda Orders API server running on port ${PORT}`);
});
