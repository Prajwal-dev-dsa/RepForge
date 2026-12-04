import mongoose from 'mongoose';
import env from './env.js';

export async function connectDatabase() {
  if (!env.mongodbUri) {
    throw new Error('MONGODB_URI is not configured.');
  }

  mongoose.set('strictQuery', true);

  const connection = await mongoose.connect(env.mongodbUri, {
    autoIndex: !env.isProduction,
    serverSelectionTimeoutMS: 10000,
  });

  console.log(`[db] Connected to MongoDB: ${connection.connection.host}`);
  return connection;
}

export async function disconnectDatabase() {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.connection.close();
    console.log('[db] MongoDB connection closed.');
  }
}
