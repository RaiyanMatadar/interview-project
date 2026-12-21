import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { connectDB, isDbConnected } from './config/db.js';
import User from './models/User.js';
import userRoutes from './routes/userRoutes.js';
import { createHttpError, errorHandler } from './middleware/errorHandler.js';

const PORT = process.env.PORT || 5000;
const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => {
  const connected = isDbConnected();
  const statusCode = connected ? 200 : 503;

  res.status(statusCode).json({
    status: connected ? 'ok' : 'degraded',
    database: connected ? 'connected' : 'disconnected',
  });
});

// Reject user API requests immediately if MongoDB is disconnected
function requireDatabase(_req, _res, next) {
  if (!isDbConnected()) {
    return next(createHttpError(503, 'Database unavailable. Please try again later.'));
  }
  next();
}

app.use('/api/users', requireDatabase, userRoutes);

app.use((_req, _res, next) => {
  next(createHttpError(404, 'Route not found'));
});

app.use(errorHandler);

async function initDatabase() {
  try {
    const connected = await connectDB();
    if (connected) {
      await User.syncIndexes();
    }
  } catch (error) {
    console.error('Database initialization error:', error.message);
  }
}

initDatabase();

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
