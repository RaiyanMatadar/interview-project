import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDB } from './src/config/db.js';
import User from './src/models/User.js';

const sampleUsers = [
  { name: 'Aarav Sharma', email: 'aarav.sharma@example.com', phone: '+91 98765-43210' },
  { name: 'Maya Lin', email: 'maya.lin@example.com', phone: '+1 (415) 555-0142' },
  { name: 'Liam OConnor', email: 'liam.oconnor@example.com', phone: '+44 20 7946 0958' },
  { name: 'Sofia Rodriguez', email: 'sofia.rodriguez@example.com', phone: '+34 612 345 678' },
  { name: 'Noah Kim', email: 'noah.kim@example.com', phone: '+82 10-2345-6789' },
  { name: 'Priya Patel', email: 'priya.patel@example.com', phone: '+91 98111 22334' },
  { name: 'Lucas Weber', email: 'lucas.weber@example.com', phone: '+49 170 1234567' },
  { name: 'Emma Johnson', email: 'emma.johnson@example.com', phone: '(312) 555-0199' },
  { name: 'Zain Malik', email: 'zain.malik@example.com', phone: '+971 50 123 4567' },
  { name: 'Chloe Martin', email: 'chloe.martin@example.com', phone: '+33 6 12 34 56 78' },
  { name: 'Ethan Brooks', email: 'ethan.brooks@example.com', phone: '+1 206-555-0175' },
  { name: 'Ananya Verma', email: 'ananya.verma@example.com', phone: '+91 99887 76655' },
];

async function seed() {
  const connected = await connectDB(false);
  if (!connected) {
    console.error('Could not connect to MongoDB. Seed aborted.');
    process.exit(1);
  }

  try {
    await User.syncIndexes();
    await User.deleteMany({});
    const baseTime = Date.now() - sampleUsers.length * 60_000;
    const docs = sampleUsers.map((user, index) => ({
      ...user,
      createdAt: new Date(baseTime + index * 60_000),
      updatedAt: new Date(baseTime + index * 60_000),
    }));
    const inserted = await User.insertMany(docs);
    console.log(`Seeded ${inserted.length} users successfully.`);
  } catch (err) {
    console.error('Seed failed:', err.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seed();
