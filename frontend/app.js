const { useState, useEffect } = React;

// Static data - Honda car orders (20 entries)
const SAMPLE_ORDERS = [
    {
        "id": 1,
        "customerName": "John Smith",
        "email": "john.smith@email.com",
        "phone": "(555) 123-4567",
        "model": "Honda Civic",
        "trim": "Sport",
        "year": 2024,
        "color": "Rallye Red",
        "price": 26500,
        "status": "Confirmed",
        "orderDate": "2024-01-15T10:30:00.000Z",
        "estimatedDelivery": "2024-03-15",
        "dealership": "Honda Downtown"
    },
    {
        "id": 2,
        "customerName": "Sarah Johnson",
        "email": "sarah.j@email.com",
        "phone": "(555) 234-5678",
        "model": "Honda Accord",
        "trim": "EX-L",
        "year": 2024,
        "color": "Platinum White Pearl",
        "price": 34200,
        "status": "In Production",
        "orderDate": "2024-01-20T14:15:00.000Z",
        "estimatedDelivery": "2024-04-10",
        "dealership": "Honda West Side"
    },
    {
        "id": 3,
        "customerName": "Michael Brown",
        "email": "m.brown@email.com",
        "phone": "(555) 345-6789",
        "model": "Honda CR-V",
        "trim": "Touring",
        "year": 2024,
        "color": "Crystal Black Pearl",
        "price": 38900,
        "status": "Delivered",
        "orderDate": "2023-12-05T09:45:00.000Z",
        "estimatedDelivery": "2024-02-28",
        "dealership": "Honda North"
    },
    {
        "id": 4,
        "customerName": "Emily Davis",
        "email": "emily.davis@email.com",
        "phone": "(555) 456-7890",
        "model": "Honda Pilot",
        "trim": "Elite",
        "year": 2024,
        "color": "Modern Steel Metallic",
        "price": 49500,
        "status": "Confirmed",
        "orderDate": "2024-02-01T11:20:00.000Z",
        "estimatedDelivery": "2024-05-20",
        "dealership": "Honda East"
    },
    {
        "id": 5,
        "customerName": "David Wilson",
        "email": "d.wilson@email.com",
        "phone": "(555) 567-8901",
        "model": "Honda HR-V",
        "trim": "Sport",
        "year": 2024,
        "color": "Aegean Blue Metallic",
        "price": 28400,
        "status": "In Transit",
        "orderDate": "2024-01-10T16:30:00.000Z",
        "estimatedDelivery": "2024-03-25",
        "dealership": "Honda South"
    },
    {
        "id": 6,
        "customerName": "Lisa Martinez",
        "email": "lisa.m@email.com",
        "phone": "(555) 678-9012",
        "model": "Honda Passport",
        "trim": "TrailSport",
        "year": 2024,
        "color": "Radiant Red Metallic",
        "price": 44200,
        "status": "In Production",
        "orderDate": "2024-01-25T13:45:00.000Z",
        "estimatedDelivery": "2024-04-30",
        "dealership": "Honda Downtown"
    },
    {
        "id": 7,
        "customerName": "Robert Taylor",
        "email": "rob.taylor@email.com",
        "phone": "(555) 789-0123",
        "model": "Honda Ridgeline",
        "trim": "RTL-E",
        "year": 2024,
        "color": "Obsidian Blue Pearl",
        "price": 43900,
        "status": "Confirmed",
        "orderDate": "2024-02-10T08:15:00.000Z",
        "estimatedDelivery": "2024-05-15",
        "dealership": "Honda West Side"
    },
    {
        "id": 8,
        "customerName": "Jennifer White",
        "email": "jennifer.white@email.com",
        "phone": "(555) 890-1234",
        "model": "Honda Civic",
        "trim": "Type R",
        "year": 2024,
        "color": "Championship White",
        "price": 42900,
        "status": "Delivered",
        "orderDate": "2023-11-20T12:00:00.000Z",
        "estimatedDelivery": "2024-01-30",
        "dealership": "Honda Performance"
    },
    {
        "id": 9,
        "customerName": "Christopher Lee",
        "email": "chris.lee@email.com",
        "phone": "(555) 901-2345",
        "model": "Honda Accord",
        "trim": "Sport",
        "year": 2024,
        "color": "Still Night Pearl",
        "price": 32100,
        "status": "In Transit",
        "orderDate": "2024-01-08T15:30:00.000Z",
        "estimatedDelivery": "2024-03-18",
        "dealership": "Honda North"
    },
    {
        "id": 10,
        "customerName": "Amanda Garcia",
        "email": "amanda.garcia@email.com",
        "phone": "(555) 012-3456",
        "model": "Honda CR-V",
        "trim": "EX",
        "year": 2024,
        "color": "Meteorite Gray Metallic",
        "price": 33800,
        "status": "Confirmed",
        "orderDate": "2024-02-05T10:45:00.000Z",
        "estimatedDelivery": "2024-04-22",
        "dealership": "Honda East"
    },
    {
        "id": 11,
        "customerName": "Thomas Anderson",
        "email": "t.anderson@email.com",
        "phone": "(555) 123-5678",
        "model": "Honda Pilot",
        "trim": "Touring",
        "year": 2024,
        "color": "Forest Mist Metallic",
        "price": 46800,
        "status": "In Production",
        "orderDate": "2024-01-30T14:20:00.000Z",
        "estimatedDelivery": "2024-05-10",
        "dealership": "Honda South"
    },
    {
        "id": 12,
        "customerName": "Michelle Thompson",
        "email": "michelle.t@email.com",
        "phone": "(555) 234-6789",
        "model": "Honda HR-V",
        "trim": "EX-L",
        "year": 2024,
        "color": "Urban Gray Pearl",
        "price": 30200,
        "status": "Delivered",
        "orderDate": "2023-12-15T11:30:00.000Z",
        "estimatedDelivery": "2024-02-20",
        "dealership": "Honda Downtown"
    },
    {
        "id": 13,
        "customerName": "James Rodriguez",
        "email": "james.rodriguez@email.com",
        "phone": "(555) 345-7890",
        "model": "Honda Passport",
        "trim": "EX-L",
        "year": 2024,
        "color": "Lunar Silver Metallic",
        "price": 40900,
        "status": "In Transit",
        "orderDate": "2024-01-18T09:15:00.000Z",
        "estimatedDelivery": "2024-04-05",
        "dealership": "Honda West Side"
    },
    {
        "id": 14,
        "customerName": "Patricia Miller",
        "email": "patricia.miller@email.com",
        "phone": "(555) 456-8901",
        "model": "Honda Ridgeline",
        "trim": "Sport",
        "year": 2024,
        "color": "White Diamond Pearl",
        "price": 40200,
        "status": "Confirmed",
        "orderDate": "2024-02-12T16:45:00.000Z",
        "estimatedDelivery": "2024-05-25",
        "dealership": "Honda Performance"
    },
    {
        "id": 15,
        "customerName": "Mark Johnson",
        "email": "mark.johnson@email.com",
        "phone": "(555) 567-9012",
        "model": "Honda Civic",
        "trim": "Touring",
        "year": 2024,
        "color": "Sonic Gray Pearl",
        "price": 30800,
        "status": "In Production",
        "orderDate": "2024-01-28T13:00:00.000Z",
        "estimatedDelivery": "2024-04-15",
        "dealership": "Honda North"
    },
    {
        "id": 16,
        "customerName": "Rebecca Clark",
        "email": "rebecca.clark@email.com",
        "phone": "(555) 678-0123",
        "model": "Honda Accord",
        "trim": "Hybrid Touring",
        "year": 2024,
        "color": "Radiant Red Metallic",
        "price": 38500,
        "status": "Delivered",
        "orderDate": "2023-12-28T10:30:00.000Z",
        "estimatedDelivery": "2024-03-05",
        "dealership": "Honda East"
    },
    {
        "id": 17,
        "customerName": "Daniel Lewis",
        "email": "daniel.lewis@email.com",
        "phone": "(555) 789-1234",
        "model": "Honda CR-V",
        "trim": "Sport",
        "year": 2024,
        "color": "Molten Lava Pearl",
        "price": 35600,
        "status": "In Transit",
        "orderDate": "2024-02-02T15:15:00.000Z",
        "estimatedDelivery": "2024-04-18",
        "dealership": "Honda South"
    },
    {
        "id": 18,
        "customerName": "Karen Walker",
        "email": "karen.walker@email.com",
        "phone": "(555) 890-2345",
        "model": "Honda Pilot",
        "trim": "Special Edition",
        "year": 2024,
        "color": "Pacific Pewter Metallic",
        "price": 48200,
        "status": "Confirmed",
        "orderDate": "2024-02-08T12:45:00.000Z",
        "estimatedDelivery": "2024-05-30",
        "dealership": "Honda Downtown"
    },
    {
        "id": 19,
        "customerName": "Steven Hall",
        "email": "steven.hall@email.com",
        "phone": "(555) 901-3456",
        "model": "Honda HR-V",
        "trim": "LX",
        "year": 2024,
        "color": "Midnight Blue Beam Metallic",
        "price": 25800,
        "status": "In Production",
        "orderDate": "2024-02-14T11:20:00.000Z",
        "estimatedDelivery": "2024-04-28",
        "dealership": "Honda West Side"
    },
    {
        "id": 20,
        "customerName": "Nancy Young",
        "email": "nancy.young@email.com",
        "phone": "(555) 012-4567",
        "model": "Honda Passport",
        "trim": "Sport",
        "year": 2024,
        "color": "Deep Scarlet Pearl",
        "price": 38700,
        "status": "Delivered",
        "orderDate": "2023-12-10T14:30:00.000Z",
        "estimatedDelivery": "2024-02-15",
        "dealership": "Honda Performance"
    }
];

// Main App Component
function App() {
    const [orders, setOrders] = useState([]);
    const [filteredOrders, setFilteredOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [selectedOrder, setSelectedOrder] = useState(null);

    // Load static data
    useEffect(() => {
        setTimeout(() => {
            setOrders(SAMPLE_ORDERS);
            setFilteredOrders(SAMPLE_ORDERS);
            setLoading(false);
        }, 500);
    }, []);

    // Filter orders based on search term and status
    useEffect(() => {
        let filtered = orders;

        if (searchTerm) {
            filtered = filtered.filter(order =>
                order.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                order.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
                order.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                order.dealership.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        if (statusFilter !== 'all') {
            filtered = filtered.filter(order => 
                order.status.toLowerCase().replace(/\s+/g, '-') === statusFilter
            );
        }

        setFilteredOrders(filtered);
    }, [orders, searchTerm, statusFilter]);

    // Calculate statistics
    const stats = {
        total: orders.length,
        confirmed: orders.filter(o => o.status === 'Confirmed').length,
        inProduction: orders.filter(o => o.status === 'In Production').length,
        delivered: orders.filter(o => o.status === 'Delivered').length,
        totalValue: orders.reduce((sum, order) => sum + order.price, 0)
    };

    return React.createElement('div', { className: 'container' },
        React.createElement(Header),
        React.createElement(DashboardStats, { stats }),
        React.createElement(Controls, { 
            searchTerm, 
            setSearchTerm, 
            statusFilter, 
            setStatusFilter 
        }),
        loading ? 
            React.createElement('div', { className: 'loading' }, 'Loading Honda orders...') :
            React.createElement(OrdersTable, { 
                orders: filteredOrders, 
                onOrderClick: setSelectedOrder 
            }),
        selectedOrder && React.createElement(OrderDetailsModal, { 
            order: selectedOrder, 
            onClose: () => setSelectedOrder(null) 
        })
    );
}

// Header Component
function Header() {
    return React.createElement('header', { className: 'header' },
        React.createElement('h1', null, 'Honda Car Orders Dashboard'),
        React.createElement('p', null, 'Manage and track your Honda vehicle orders')
    );
}

// Dashboard Statistics Component
function DashboardStats({ stats }) {
    return React.createElement('div', { className: 'dashboard-stats' },
        React.createElement('div', { className: 'stat-card' },
            React.createElement('h3', null, stats.total),
            React.createElement('p', null, 'Total Orders')
        ),
        React.createElement('div', { className: 'stat-card' },
            React.createElement('h3', null, stats.confirmed),
            React.createElement('p', null, 'Confirmed')
        ),
        React.createElement('div', { className: 'stat-card' },
            React.createElement('h3', null, stats.inProduction),
            React.createElement('p', null, 'In Production')
        ),
        React.createElement('div', { className: 'stat-card' },
            React.createElement('h3', null, stats.delivered),
            React.createElement('p', null, 'Delivered')
        ),
        React.createElement('div', { className: 'stat-card' },
            React.createElement('h3', null, '$' + stats.totalValue.toLocaleString()),
            React.createElement('p', null, 'Total Value')
        )
    );
}

// Controls Component
function Controls({ searchTerm, setSearchTerm, statusFilter, setStatusFilter }) {
    return React.createElement('div', { className: 'controls' },
        React.createElement('div', { className: 'search-filter' },
            React.createElement('input', {
                type: 'text',
                placeholder: 'Search by customer name, model, email, or dealership...',
                value: searchTerm,
                onChange: (e) => setSearchTerm(e.target.value),
                className: 'search-input'
            }),
            React.createElement('select', {
                value: statusFilter,
                onChange: (e) => setStatusFilter(e.target.value),
                className: 'filter-select'
            },
                React.createElement('option', { value: 'all' }, 'All Status'),
                React.createElement('option', { value: 'confirmed' }, 'Confirmed'),
                React.createElement('option', { value: 'in-production' }, 'In Production'),
                React.createElement('option', { value: 'in-transit' }, 'In Transit'),
                React.createElement('option', { value: 'delivered' }, 'Delivered')
            )
        )
    );
}

// Orders Table Component
function OrdersTable({ orders, onOrderClick }) {
    if (orders.length === 0) {
        return React.createElement('div', { className: 'no-orders' },
            'No orders found matching your criteria.'
        );
    }

    return React.createElement('div', { className: 'orders-table' },
        React.createElement('table', null,
            React.createElement('thead', null,
                React.createElement('tr', null,
                    React.createElement('th', null, 'Order ID'),
                    React.createElement('th', null, 'Customer'),
                    React.createElement('th', null, 'Vehicle'),
                    React.createElement('th', null, 'Color'),
                    React.createElement('th', null, 'Price'),
                    React.createElement('th', null, 'Status'),
                    React.createElement('th', null, 'Order Date'),
                    React.createElement('th', null, 'Delivery'),
                    React.createElement('th', null, 'Dealership')
                )
            ),
            React.createElement('tbody', null,
                orders.map(order => 
                    React.createElement(OrderRow, { 
                        key: order.id, 
                        order, 
                        onClick: () => onOrderClick(order) 
                    })
                )
            )
        )
    );
}

// Order Row Component
function OrderRow({ order, onClick }) {
    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString();
    };

    const getStatusClass = (status) => {
        return `status-badge status-${status.toLowerCase().replace(/\s+/g, '-')}`;
    };

    return React.createElement('tr', { onClick, style: { cursor: 'pointer' } },
        React.createElement('td', null, '#' + order.id),
        React.createElement('td', null, order.customerName),
        React.createElement('td', null, `${order.year} ${order.model} ${order.trim}`),
        React.createElement('td', null, order.color),
        React.createElement('td', { className: 'price' }, '$' + order.price.toLocaleString()),
        React.createElement('td', null,
            React.createElement('span', { className: getStatusClass(order.status) }, order.status)
        ),
        React.createElement('td', null, formatDate(order.orderDate)),
        React.createElement('td', null, order.estimatedDelivery),
        React.createElement('td', null, order.dealership)
    );
}

// Order Details Modal Component
function OrderDetailsModal({ order, onClose }) {
    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const getStatusClass = (status) => {
        return `status-badge status-${status.toLowerCase().replace(/\s+/g, '-')}`;
    };

    return React.createElement('div', { className: 'order-details', onClick: onClose },
        React.createElement('div', { 
            className: 'modal-content', 
            onClick: (e) => e.stopPropagation() 
        },
            React.createElement('button', { className: 'close-btn', onClick: onClose }, '×'),
            React.createElement('h2', null, `Order Details - #${order.id}`),
            React.createElement('div', { className: 'detail-grid' },
                React.createElement('div', { className: 'detail-item' },
                    React.createElement('label', null, 'Customer Name'),
                    React.createElement('span', null, order.customerName)
                ),
                React.createElement('div', { className: 'detail-item' },
                    React.createElement('label', null, 'Email'),
                    React.createElement('span', null, order.email)
                ),
                React.createElement('div', { className: 'detail-item' },
                    React.createElement('label', null, 'Phone'),
                    React.createElement('span', null, order.phone)
                ),
                React.createElement('div', { className: 'detail-item' },
                    React.createElement('label', null, 'Vehicle'),
                    React.createElement('span', null, `${order.year} ${order.model}`)
                ),
                React.createElement('div', { className: 'detail-item' },
                    React.createElement('label', null, 'Trim Level'),
                    React.createElement('span', null, order.trim)
                ),
                React.createElement('div', { className: 'detail-item' },
                    React.createElement('label', null, 'Color'),
                    React.createElement('span', null, order.color)
                ),
                React.createElement('div', { className: 'detail-item' },
                    React.createElement('label', null, 'Price'),
                    React.createElement('span', { className: 'price' }, '$' + order.price.toLocaleString())
                ),
                React.createElement('div', { className: 'detail-item' },
                    React.createElement('label', null, 'Status'),
                    React.createElement('span', { className: getStatusClass(order.status) }, order.status)
                ),
                React.createElement('div', { className: 'detail-item' },
                    React.createElement('label', null, 'Order Date'),
                    React.createElement('span', null, formatDate(order.orderDate))
                ),
                React.createElement('div', { className: 'detail-item' },
                    React.createElement('label', null, 'Estimated Delivery'),
                    React.createElement('span', null, order.estimatedDelivery)
                ),
                React.createElement('div', { className: 'detail-item' },
                    React.createElement('label', null, 'Dealership'),
                    React.createElement('span', null, order.dealership)
                )
            )
        )
    );
}

// Render the App
ReactDOM.render(React.createElement(App), document.getElementById('root'));
