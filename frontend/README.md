# E-commerce Web App with Stripe Checkout

A full-stack e-commerce application built with React frontend and Node.js backend, featuring Stripe payment integration, cart management, and order tracking.

##  Features

- **Product Catalog**: Display products with images, prices, and descriptions
- **Shopping Cart**: Add/remove items with real-time cart counter
- **Secure Checkout**: Stripe-powered payment processing
- **Order Management**: Track successful and failed payments
- **Responsive Design**: Mobile-friendly interface
- **Webhook Integration**: Automatic order status updates via Stripe webhooks

##  Project Structure

```
ecommerce-stripe-app/
├── frontend/                 # React frontend application
│   ├── public/
│   ├── src/
│   │   ├── components/       # Reusable React components
│   │   │   ├── Cart/
│   │   │   ├── Checkout/
│   │   │   ├── Products/
│   │   │   └── Layout/
│   │   ├── pages/           # Main application pages
│   │   ├── context/         # React context for state management
│   │   ├── services/        # API service functions
│   │   └── utils/           # Utility functions
│   ├── package.json
│   └── .env
├── backend/                  # Node.js backend server
│   ├── src/
│   │   ├── controllers/     # Route controllers
│   │   ├── models/          # Database models
│   │   ├── routes/          # API routes
│   │   ├── middleware/      # Custom middleware
│   │   ├── config/          # Database and Stripe configuration
│   │   └── utils/           # Backend utilities
│   ├── package.json
│   └── .env
├── README.md
└── demo-video.mp4
```

##  Tech Stack

### Frontend
- **React 18** - Modern React with hooks
- **React Router** - Client-side routing
- **Context API** - State management
- **CSS Modules** - Scoped styling
- **Axios** - HTTP client

### Backend
- **Node.js** - Server runtime
- **Express.js** - Web framework
- **MongoDB** - Database (with Mongoose ODM)
- **Stripe API** - Payment processing
- **dotenv** - Environment variables
- **cors** - Cross-origin requests

##  Prerequisites

Before running this application, make sure you have:

- **Node.js** (v16 or higher)
- **npm** or **yarn**
- **MongoDB** (local installation or MongoDB Atlas)
- **Stripe Account** (for API keys)

##  Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/ecommerce-stripe-app.git
cd ecommerce-stripe-app
```

### 2. Backend Setup

Navigate to the backend directory and install dependencies:

```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/ecommerce-stripe
# OR for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ecommerce-stripe

# Stripe Configuration
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key_here
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret_here

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:3000
```

### 3. Frontend Setup

Navigate to the frontend directory and install dependencies:

```bash
cd ../frontend
npm install
```

Create a `.env` file in the frontend directory:

```env
# API Configuration
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key_here
```

### 4. Stripe Configuration

1. **Create a Stripe Account**: Sign up at [stripe.com](https://stripe.com)
2. **Get API Keys**: 
   - Go to Dashboard → Developers → API Keys
   - Copy the Publishable Key and Secret Key
3. **Set Up Webhooks**:
   - Go to Dashboard → Developers → Webhooks
   - Add endpoint: `http://localhost:5000/api/webhooks/stripe`
   - Select events: `checkout.session.completed`, `checkout.session.async_payment_failed`
   - Copy the webhook signing secret

### 5. Database Setup

If using local MongoDB:
```bash
# Start MongoDB service
mongod
```

If using MongoDB Atlas:
1. Create a cluster at [mongodb.com](https://cloud.mongodb.com)
2. Get connection string and update `MONGODB_URI` in backend `.env`

## 🚦 Running the Application

### Start Backend Server

```bash
cd backend
npm run dev
```

The backend server will start on `http://localhost:5000`

### Start Frontend Development Server

```bash
cd frontend
npm start
```

The frontend will start on `http://localhost:3000`

## 🔧 API Endpoints

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product

### Cart & Checkout
- `POST /api/checkout/create-session` - Create Stripe checkout session
- `GET /api/checkout/success` - Handle successful payment
- `GET /api/checkout/cancel` - Handle cancelled payment

### Orders
- `GET /api/orders` - Get all orders
- `GET /api/orders/:id` - Get single order
- `POST /api/orders` - Create new order

### Webhooks
- `POST /api/webhooks/stripe` - Stripe webhook handler

##  Database Schema

### Orders Collection
```javascript
{
  _id: ObjectId,
  stripeSessionId: String,
  customerEmail: String,
  items: [{
    productId: String,
    name: String,
    price: Number,
    quantity: Number
  }],
  totalAmount: Number,
  currency: String,
  paymentStatus: String, // 'pending', 'completed', 'failed'
  stripePaymentIntentId: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Products Collection (Mock Data)
```javascript
{
  _id: ObjectId,
  name: String,
  description: String,
  price: Number,
  image: String,
  category: String,
  stock: Number,
  createdAt: Date
}
```
##  Usage Flow

1. **Browse Products**: Users view the product catalog
2. **Add to Cart**: Items are added to cart with quantity
3. **View Cart**: Cart page shows selected items and totals
4. **Checkout**: Enter email and payment details
5. **Payment**: Redirected to Stripe Checkout
6. **Confirmation**: Success/failure page based on payment result
7. **Order Tracking**: Orders stored in database with status updates

##  Security Features
- **Environment Variables**: Sensitive data stored in `.env` files
- **CORS Protection**: Configured for specific frontend origin
- **Webhook Verification**: Stripe webhook signatures verified
- **Input Validation**: Server-side validation for all inputs
- **Error Handling**: Comprehensive error handling and logging

##  Testing

### Backend Testing
```bash
cd backend
npm test
```

### Frontend Testing
```bash
cd frontend
npm test
```

### Manual Testing Checklist
- [ ] Products load correctly
- [ ] Cart updates with item count
- [ ] Checkout form validation works
- [ ] Stripe payment flow completes
- [ ] Success/failure pages display
- [ ] Orders saved to database
- [ ] Webhooks update order status

##  Demo Video

The `demo-video.mp4` file includes:
- Complete application walkthrough
- Code structure explanation
- Payment flow demonstration
- Database integration overview
- Webhook functionality test

##  Troubleshooting

### Common Issues

**MongoDB Connection Error**
```bash
Error: MongoNetworkError: failed to connect to server
```
Solution: Ensure MongoDB is running locally or check Atlas connection string

**Stripe Webhook Error**
```bash
Error: No signatures found matching the expected signature
```
Solution: Verify webhook secret in `.env` matches Stripe dashboard

**CORS Error**
```bash
Access to fetch blocked by CORS policy
```
Solution: Check `FRONTEND_URL` in backend `.env` matches frontend URL

**Payment Not Processing**
- Verify Stripe keys are correct (test vs live)
- Check webhook endpoint is accessible
- Ensure checkout session creation is successful

##  Environment Variables Reference

### Backend (.env)
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/ecommerce-stripe
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
FRONTEND_URL=http://localhost:3000
```

### Frontend (.env)
```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_STRIPE_PUBLISHABLE_KEY=pk_test_...
```

##  Deployment

### Backend Deployment (Heroku Example)
```bash
# Install Heroku CLI and login
heroku create your-app-backend
heroku config:set NODE_ENV=production
heroku config:set MONGODB_URI=your_production_mongodb_uri
heroku config:set STRIPE_SECRET_KEY=your_production_stripe_secret
heroku config:set STRIPE_WEBHOOK_SECRET=your_production_webhook_secret
heroku config:set FRONTEND_URL=https://your-frontend-domain.com
git subtree push --prefix backend heroku main
```

### Frontend Deployment (Netlify Example)
```bash
# Build the frontend
npm run build

# Deploy to Netlify (or drag & drop build folder)
# Update environment variables in Netlify dashboard
```

##  Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature-name`
3. Commit your changes: `git commit -m 'Add some feature'`
4. Push to the branch: `git push origin feature/your-feature-name`
5. Submit a pull request

##  License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

##  Support

For support, email support@yourcompany.com or create an issue in the GitHub repository.

##  Version History

- **v1.0.0** - Initial release with basic e-commerce functionality
- **v1.1.0** - Added webhook integration and order status updates
- **v1.2.0** - Enhanced error handling and validation

---

**Built with  using React, Node.js, and Stripe**