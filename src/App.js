import React, { useState, useEffect } from 'react';
import './App.css';
import OrderCard from './components/OrderCard';
import Header from './components/Header';
import FilterBar from './components/FilterBar';

function App() {
  const [orders, setOrders] = useState([]);
  const [filteredOrders, setFilteredOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchOrders();
  }, []);

  useEffect(() => {
    filterOrders();
  }, [orders, filter]);

  const fetchOrders = async () => {
    try {
      const response = await fetch('http://localhost:3001/api/orders');
      const data = await response.json();
      setOrders(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching orders:', error);
      // Fallback to mock data if server is not running
      setOrders(getMockData());
      setLoading(false);
    }
  };

  const filterOrders = () => {
    if (filter === 'all') {
      setFilteredOrders(orders);
    } else {
      setFilteredOrders(orders.filter(order => order.status.toLowerCase() === filter));
    }
  };

  const getMockData = () => {
    return [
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
      }
    ];
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="loading-spinner"></div>
        <p>Loading Honda orders...</p>
      </div>
    );
  }

  return (
    <div className="App">
      <Header />
      <FilterBar filter={filter} setFilter={setFilter} orders={orders} />
      <div className="orders-container">
        {filteredOrders.length === 0 ? (
          <div className="no-orders">
            <p>No orders found for the selected filter.</p>
          </div>
        ) : (
          <div className="orders-grid">
            {filteredOrders.map(order => (
              <OrderCard key={order.id} order={order} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
