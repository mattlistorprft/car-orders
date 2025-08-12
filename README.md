# Honda Car Orders Dashboard

A full-stack React application for managing and showcasing Honda car orders with a backend API and database.

## Features

- **Dashboard Overview**: View statistics including total orders, confirmed orders, orders in production, delivered orders, and total value
- **Order Management**: Browse all Honda car orders with detailed information
- **Search & Filter**: Search by customer name, model, email, or dealership, and filter by order status
- **Order Details**: Click on any order to view complete details in a modal
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Real-time Data**: Backend API with JSON database containing 20 sample orders

## Technology Stack

- **Frontend**: React 18 (via CDN), HTML5, CSS3, JavaScript ES6+
- **Backend**: Node.js, Express.js
- **Database**: JSON file storage
- **Styling**: Modern CSS with responsive design and Honda brand colors

## Project Structure

```
honda-orders-app/
├── backend/
│   ├── server.js          # Express server with API endpoints
│   └── orders.json        # JSON database with 20 Honda orders
├── frontend/
│   ├── index.html         # Main HTML file
│   ├── app.js            # React application
│   └── styles.css        # CSS styles and responsive design
├── package.json          # Project dependencies and scripts
└── README.md            # This file
```

## Sample Data

The database includes 20 diverse Honda car orders featuring:
- **Models**: Civic, Accord, CR-V, Pilot, HR-V, Passport, Ridgeline
- **Trims**: Sport, Touring, EX-L, Elite, Type R, TrailSport, RTL-E, etc.
- **Colors**: Various Honda colors like Rallye Red, Crystal Black Pearl, Championship White
- **Status**: Confirmed, In Production, In Transit, Delivered
- **Price Range**: $25,800 - $49,500
- **Dealerships**: Multiple Honda dealership locations

## Installation & Setup

### Prerequisites

- Node.js (version 14 or higher)
- npm (Node Package Manager)

### Installation Steps

1. **Navigate to the project directory**:
   ```bash
   cd honda-orders-app
   ```

2. **Install dependencies**:
   ```bash
   npm install express cors body-parser
   ```

3. **Start the backend server**:
   ```bash
   npm run server
   ```
   The API will be available at http://localhost:5000

4. **Start the frontend** (in a new terminal):
   ```bash
   cd frontend
   python -m http.server 3000
   ```
   Or use any local web server to serve the frontend files.

5. **Open the application**:
   Navigate to http://localhost:3000 in your web browser

### Alternative: Run Both Simultaneously

If you have `concurrently` installed:
```bash
npm install concurrently --save-dev
npm run dev
```

## API Endpoints

The backend provides the following REST API endpoints:

- `GET /api/orders` - Get all orders
- `GET /api/orders/:id` - Get a specific order by ID
- `POST /api/orders` - Create a new order
- `PUT /api/orders/:id` - Update an existing order
- `DELETE /api/orders/:id` - Delete an order
- `GET /api/health` - Health check endpoint

## Usage

1. **View Dashboard**: The main page shows order statistics and a complete list of all Honda orders
2. **Search Orders**: Use the search bar to find orders by customer name, vehicle model, email, or dealership
3. **Filter by Status**: Use the dropdown to filter orders by their current status
4. **View Order Details**: Click on any order row to see complete details in a popup modal
5. **Responsive Design**: The application adapts to different screen sizes for optimal viewing

## Customization

### Adding New Orders
You can add new orders through the API or by directly editing the `backend/orders.json` file.

### Styling
Modify `frontend/styles.css` to customize the appearance. The design uses Honda's signature red color (#cc0000) and modern UI patterns.

### Adding Features
The modular component structure makes it easy to add new features like:
- Order creation forms
- Order status updates
- Export functionality
- Advanced filtering options

## Browser Compatibility

- Chrome/Chromium (recommended)
- Firefox
- Safari
- Edge

## Development Notes

- The application uses modern JavaScript features (ES6+)
- React is loaded via CDN for simplicity
- Babel is used for JSX transformation in the browser
- The backend uses Express.js with CORS enabled for cross-origin requests
- Data persistence is handled through JSON file storage

## Future Enhancements

- Add order creation and editing capabilities
- Implement user authentication
- Add data export features (PDF, Excel)
- Include order tracking with status updates
- Add email notifications
- Implement database migration to PostgreSQL or MongoDB
- Add unit tests and integration tests

## License

This project is for demonstration purposes.
