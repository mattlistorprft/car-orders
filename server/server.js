const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Mock data for Honda vehicle orders
const orders = [
  {
    id: 1,
    customerName: "John Smith",
    customerEmail: "john.smith@email.com",
    vehicleModel: "Honda Civic",
    vehicleYear: 2024,
    vehicleColor: "Pearl White",
    orderDate: "2024-01-15",
    deliveryDate: "2024-02-15",
    status: "confirmed",
    price: 28500,
    vin: "1HGBH41JXMN109186"
  },
  {
    id: 2,
    customerName: "Sarah Johnson",
    customerEmail: "sarah.j@email.com",
    vehicleModel: "Honda Accord",
    vehicleYear: 2024,
    vehicleColor: "Metallic Blue",
    orderDate: "2024-01-20",
    deliveryDate: "2024-03-01",
    status: "pending",
    price: 32000,
    vin: "1HGCV1F30NA000001"
  },
  {
    id: 3,
    customerName: "Mike Davis",
    customerEmail: "mike.davis@email.com",
    vehicleModel: "Honda CR-V",
    vehicleYear: 2024,
    vehicleColor: "Crystal Black",
    orderDate: "2024-01-10",
    deliveryDate: "2024-01-25",
    status: "delivered",
    price: 35500,
    vin: "7FARW2H5XGE000001"
  },
  {
    id: 4,
    customerName: "Emily Wilson",
    customerEmail: "emily.wilson@email.com",
    vehicleModel: "Honda Pilot",
    vehicleYear: 2024,
    vehicleColor: "Modern Steel",
    orderDate: "2024-02-01",
    deliveryDate: "2024-03-15",
    status: "confirmed",
    price: 42000,
    vin: "5FNYF6H91GB000001"
  },
  {
    id: 5,
    customerName: "David Brown",
    customerEmail: "david.brown@email.com",
    vehicleModel: "Honda Ridgeline",
    vehicleYear: 2024,
    vehicleColor: "Radiant Red",
    orderDate: "2024-01-25",
    deliveryDate: "2024-02-28",
    status: "pending",
    price: 38500,
    vin: "5FPYK3F69GB000001"
  },
  {
    id: 6,
    customerName: "Lisa Anderson",
    customerEmail: "lisa.anderson@email.com",
    vehicleModel: "Honda Passport",
    vehicleYear: 2024,
    vehicleColor: "Lunar Silver",
    orderDate: "2024-02-05",
    deliveryDate: "2024-03-20",
    status: "confirmed",
    price: 39000,
    vin: "5FNYF7H40GB000001"
  },
  {
    id: 7,
    customerName: "Robert Taylor",
    customerEmail: "robert.taylor@email.com",
    vehicleModel: "Honda Odyssey",
    vehicleYear: 2024,
    vehicleColor: "Obsidian Blue",
    orderDate: "2024-02-10",
    deliveryDate: "2024-03-25",
    status: "pending",
    price: 36500,
    vin: "5FNRL6H73GB000001"
  },
  {
    id: 8,
    customerName: "Jennifer Martinez",
    customerEmail: "jennifer.martinez@email.com",
    vehicleModel: "Honda HR-V",
    vehicleYear: 2024,
    vehicleColor: "Platinum White",
    orderDate: "2024-01-30",
    deliveryDate: "2024-02-20",
    status: "delivered",
    price: 26500,
    vin: "3CZRU6H33GM000001"
  }
];

// Routes
app.get('/api/orders', (req, res) => {
  res.json(orders);
});

app.get('/api/orders/:id', (req, res) => {
  const orderId = parseInt(req.params.id);
  const order = orders.find(o => o.id === orderId);
  
  if (!order) {
    return res.status(404).json({ error: 'Order not found' });
  }
  
  res.json(order);
});

app.get('/api/orders/status/:status', (req, res) => {
  const status = req.params.status.toLowerCase();
  const filteredOrders = orders.filter(order => order.status.toLowerCase() === status);
  res.json(filteredOrders);
});

app.get('/api/stats', (req, res) => {
  const stats = {
    totalOrders: orders.length,
    pending: orders.filter(o => o.status === 'pending').length,
    confirmed: orders.filter(o => o.status === 'confirmed').length,
    delivered: orders.filter(o => o.status === 'delivered').length,
    totalValue: orders.reduce((sum, order) => sum + order.price, 0)
  };
  res.json(stats);
});

app.listen(PORT, () => {
  console.log(`Honda Orders API server running on http://localhost:${PORT}`);
  console.log('Available endpoints:');
  console.log('- GET /api/orders - Get all orders');
  console.log('- GET /api/orders/:id - Get order by ID');
  console.log('- GET /api/orders/status/:status - Get orders by status');
  console.log('- GET /api/stats - Get order statistics');
});
