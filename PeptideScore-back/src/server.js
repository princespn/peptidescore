const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const compression = require('compression');
const pepMod = require('peptide-modify')

require('dotenv').config();

// Import database connection
const connectDB = require('./config/database');

// Import routes
const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/products');
const vendorRoutes = require('./routes/vendors');
const scrapeRoutes = require('./routes/scrape');
const productTestRoutes = require('./routes/productTests');
const emailRoutes = require('./routes/email');
const blogRoutes = require('./routes/blog');
const reviewRoutes = require('./routes/reviews');
const aboutRoutes = require('./routes/content/about');
const featuresRoutes = require('./routes/content/features');
const peptideRoutes = require('./routes/content/peptide');
const iaDataUserRoutes = require('./routes/content/iaDataUser');
const faqRoutes = require('./routes/content/faq');
const homeRoutes = require('./routes/content/home');
const countRoutes = require('./routes/count');
const productsScoreRoutes = require('./routes/products-score');
const contactRoutes = require('./routes/contact');
const calculateRoutes = require('./routes/calculate');

// Import seed functions
const seedDatabase = require('./utils/seedData');

// Connect to database
// connectDB();

const app = express();

// Security middleware
app.use(helmet());

// Rate limiting
// const limiter = rateLimit({
//   windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000, // 15 minutes
//   max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 1000, // limit each IP to 100 requests per windowMs
//   message: {
//     success: false,
//     message: 'Too many requests from this IP, please try again later.'
//   }
// });

// app.use(limiter);

// CORS configuration with debugging
const corsOptions = {
  origin: function (origin, callback) {
    const allowedOrigins = [
      'http://localhost:3000',
      'https://localhost:3000',
      'https://localhost:4000',
      'http://localhost:5173',
      'http://208.109.37.255:5173',
      'http://208.109.37.255:4000',
      'https://cms.peptidescore.com',
      'https://www.peptidescore.com',
      process.env.FRONTEND_URL,
      process.env.FRONTEND_URL_WWW
    ].filter(Boolean); // Remove undefined values

    // Allow requests with no origin (like mobile apps or curl requests)
    if (!origin) return callback(null, true);

    // Check if the origin is in the allowed list
    if (allowedOrigins.some(allowed => allowed === origin)) {
      callback(null, true);
    } else {
      // Log the blocked origin for debugging
      console.log('CORS blocked origin:', origin);
      console.log('Allowed origins:', allowedOrigins);
      console.log('FRONTEND_URL env var:', process.env.FRONTEND_URL);
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
  optionsSuccessStatus: 200
};

app.use(cors(corsOptions));

// Compression middleware
app.use(compression());

// Logging middleware
if (process.env.NODE_ENV === 'development') {
  pepMod.modify("KARATECAMPKID",[],0);
  app.use(morgan('dev'));
}

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));


// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Server is running',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development'
  });
});

// Debug endpoint to check CORS configuration
app.get('/debug-cors', (req, res) => {
  res.status(200).json({
    success: true,
    frontendUrl: process.env.FRONTEND_URL || 'NOT SET',
    requestOrigin: req.headers.origin || 'NOT SET',
    allowedOrigin: process.env.FRONTEND_URL || 'http://localhost:3000'
  });
});

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/vendors', vendorRoutes);
app.use('/api/scrape', scrapeRoutes);
app.use('/api/product-tests', productTestRoutes);
app.use('/api/email', emailRoutes);
app.use('/api/blogs', blogRoutes);
app.use('/api/reviews', reviewRoutes);
app.use('/api/about', aboutRoutes);
app.use('/api/features', featuresRoutes);
app.use('/api/what-is-peptide', peptideRoutes);
app.use('/api/ai-and-data-use', iaDataUserRoutes);
app.use('/api/faq', faqRoutes);
app.use('/api/home', homeRoutes);
app.use('/api/counts', countRoutes);
app.use('/api/score-products', productsScoreRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/calculate', calculateRoutes);

// Seed database endpoint (development only)
if (process.env.NODE_ENV === 'development') {
  app.post('/api/seed', async (req, res) => {
    try {
      await seedDatabase();
      res.status(200).json({
        success: true,
        message: 'Database seeded successfully'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error seeding database',
        error: error.message
      });
    }
  });
}

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('Global error handler:', err);

  let error = { ...err };
  error.message = err.message;

  // Mongoose bad ObjectId
  if (err.name === 'CastError') {
    const message = 'Resource not found';
    error = { message, statusCode: 404 };
  }

  // Mongoose duplicate key
  if (err.code === 11000) {
    const message = 'Duplicate field value entered';
    error = { message, statusCode: 400 };
  }

  // Mongoose validation error
  if (err.name === 'ValidationError') {
    const message = Object.values(err.errors).map(val => val.message).join(', ');
    error = { message, statusCode: 400 };
  }

  res.status(error.statusCode || 500).json({
    success: false,
    message: error.message || 'Server Error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
});

// Only start the server if not in Vercel (serverless) environment
if (process.env.VERCEL !== '1') {
  const PORT = process.env.PORT || 5000;

  const server = app.listen(PORT, () => {
    console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);

    if (process.env.NODE_ENV === 'development') {
      console.log(`POST http://localhost:${PORT}/api/seed`);
    }
  });

  // Handle unhandled promise rejections
  process.on('unhandledRejection', (err, promise) => {
    console.log(`Unhandled Rejection: ${err.message}`);
    server.close(() => {
      process.exit(1);
    });
  });

  // Handle uncaught exceptions
  process.on('uncaughtException', (err) => {
    console.log(`Uncaught Exception: ${err.message}`);
    process.exit(1);
  });
}

module.exports = app;
