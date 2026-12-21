import mongoose from 'mongoose';

// Fail immediately when MongoDB is down instead of queuing queries
mongoose.set('bufferCommands', false);

mongoose.connection.on('error', (error) => {
  console.error('MongoDB error:', error.message);
});

const RETRY_DELAY_MS = 5000;

export async function connectDB(shouldRetry = true) {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error('MONGODB_URI is missing in .env');
    return false;
  }

  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
    console.log('MongoDB connected');

    if (shouldRetry) {
      mongoose.connection.once('disconnected', () => {
        console.warn('MongoDB disconnected. Retrying in 5s...');
        setTimeout(() => connectDB(true), RETRY_DELAY_MS);
      });
    }

    return true;
  } catch (error) {
    console.error('MongoDB connection failed:', error.message);

    if (shouldRetry) {
      setTimeout(() => connectDB(true), RETRY_DELAY_MS);
    }

    return false;
  }
}

export function isDbConnected() {
  return mongoose.connection.readyState === 1;
}
