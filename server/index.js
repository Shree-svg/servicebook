const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const cookieParser = require('cookie-parser');
const connectDB = require('./config/db');
const { errorHandler, notFound } = require('./middleware/errorMiddleware');
const { apiLimiter } = require('./middleware/rateLimiter');

// Route imports
const authRoutes = require('./routes/authRoutes');
const serviceRoutes = require('./routes/serviceRoutes');
const bookingRoutes = require('./routes/bookingRoutes');
const adminRoutes = require('./routes/adminRoutes');
const reviewRoutes = require('./routes/reviewRoutes');
const categoryRoutes = require('./routes/categoryRoutes');

const compression = require('compression');

// Load env vars
dotenv.config();

// Connect to database
connectDB();

// Seed database with sample data only on explicit opt-in. Seeding wipes
// all collections and recreates known-password demo accounts, so SEED_DB
// alone is not enough: SEED_DEMO_ACCOUNTS=true is also required, and in
// production SEED_DEMO_IN_PRODUCTION=true on top of that (see
// utils/demoSeed.js, which re-checks before any wipe).
if (process.env.SEED_DB === 'true') {
  const { demoSeedingAllowed } = require('./utils/demoSeed');
  if (demoSeedingAllowed()) {
    require('./seed/seedData');
  } else {
    console.warn('SEED_DB=true ignored: demo seeding not enabled (see above).');
  }
}

const app = express();

// Behind Vercel's proxy, so req.ip (rate limiting) is the real client IP.
app.set('trust proxy', 1);

// Middleware
app.use(compression());
app.use(express.json({ limit: '100kb' }));

const clientUrl = process.env.CLIENT_URL;
app.use(cors({
  origin: function (origin, callback) {
    if (!origin) return callback(null, true);
    const allowed = [
      'http://localhost:4112',
      'http://localhost:5173',
      'http://localhost:5001',
      'https://servicebook-sigma.vercel.app'
    ];
    if (clientUrl) {
      allowed.push(clientUrl);
    }
    // Exact allowlist only: wildcard suffixes (*.vercel.app, any localhost
    // port) would let unrelated sites make credentialed requests.
    const isAllowed = allowed.includes(origin);
    if (isAllowed) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true
}));
app.use(helmet());
app.use(morgan('dev'));
app.use(cookieParser());
app.use('/api/auth', apiLimiter);

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/services', serviceRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/categories', categoryRoutes);

app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.get('/', (req, res) => {
  res.send('API is running...');
});

// Error handling middleware
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});
