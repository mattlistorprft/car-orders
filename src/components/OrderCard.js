import React from 'react';
import './OrderCard.css';

const OrderCard = ({ order }) => {
  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'pending':
        return '#f59e0b';
      case 'confirmed':
        return '#3b82f6';
      case 'delivered':
        return '#10b981';
      default:
        return '#6b7280';
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price);
  };

  return (
    <div className="order-card">
      <div className="card-header">
        <div className="order-id">Order #{order.id}</div>
        <div 
          className="status-badge"
          style={{ backgroundColor: getStatusColor(order.status) }}
        >
          {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
        </div>
      </div>

      <div className="vehicle-info">
        <h3 className="vehicle-model">{order.vehicleModel}</h3>
        <div className="vehicle-details">
          <span className="vehicle-year">{order.vehicleYear}</span>
          <span className="vehicle-color">{order.vehicleColor}</span>
        </div>
      </div>

      <div className="customer-info">
        <div className="customer-name">
          <strong>{order.customerName}</strong>
        </div>
        <div className="customer-email">{order.customerEmail}</div>
      </div>

      <div className="order-details">
        <div className="detail-row">
          <span className="detail-label">Order Date:</span>
          <span className="detail-value">{formatDate(order.orderDate)}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Delivery Date:</span>
          <span className="detail-value">{formatDate(order.deliveryDate)}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">VIN:</span>
          <span className="detail-value vin">{order.vin}</span>
        </div>
      </div>

      <div className="card-footer">
        <div className="price">{formatPrice(order.price)}</div>
        <button className="view-details-btn">View Details</button>
      </div>
    </div>
  );
};

export default OrderCard;
