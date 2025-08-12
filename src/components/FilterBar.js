import React from 'react';
import './FilterBar.css';

const FilterBar = ({ filter, setFilter, orders }) => {
  const getStatusCount = (status) => {
    if (status === 'all') return orders.length;
    return orders.filter(order => order.status.toLowerCase() === status).length;
  };

  const filterOptions = [
    { value: 'all', label: 'All Orders', count: getStatusCount('all') },
    { value: 'pending', label: 'Pending', count: getStatusCount('pending') },
    { value: 'confirmed', label: 'Confirmed', count: getStatusCount('confirmed') },
    { value: 'delivered', label: 'Delivered', count: getStatusCount('delivered') }
  ];

  return (
    <div className="filter-bar">
      <div className="filter-content">
        <h2>Filter Orders</h2>
        <div className="filter-buttons">
          {filterOptions.map(option => (
            <button
              key={option.value}
              className={`filter-btn ${filter === option.value ? 'active' : ''}`}
              onClick={() => setFilter(option.value)}
            >
              {option.label}
              <span className="count-badge">{option.count}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FilterBar;
