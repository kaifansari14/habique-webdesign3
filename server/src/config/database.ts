import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
import { ENV } from './env.js';

let mongod: MongoMemoryServer | null = null;

export const connectDatabase = async (): Promise<void> => {
  try {
    let uri = ENV.MONGO_URI;

    if (!uri || uri.trim() === '') {
      console.log('📦 No remote MONGO_URI provided. Initializing local embedded MongoDB engine for development...');
      mongod = await MongoMemoryServer.create({
        instance: {
          dbName: 'habique',
        },
      });
      uri = mongod.getUri();
      console.log(`✨ In-memory MongoDB running at: ${uri}`);
    }

    mongoose.set('strictQuery', true);

    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000,
    });

    console.log(`🌿 Connected to MongoDB successfully [Database: ${mongoose.connection.name}]`);

    mongoose.connection.on('error', (err) => {
      console.error('MongoDB connection error:', err);
    });

    mongoose.connection.on('disconnected', () => {
      console.warn('MongoDB disconnected. Reconnecting...');
    });
  } catch (error) {
    console.error('Failed to connect to MongoDB with primary URI:', error);

    // Graceful fallback to memory server if primary URI failed in development
    if (ENV.NODE_ENV === 'development' && !mongod) {
      console.log('🔄 Attempting fallback to in-memory MongoDB instance...');
      try {
        mongod = await MongoMemoryServer.create({
          instance: { dbName: 'habique' },
        });
        const memoryUri = mongod.getUri();
        await mongoose.connect(memoryUri);
        console.log(`✨ Fallback in-memory MongoDB connected at: ${memoryUri}`);
        return;
      } catch (fallbackError) {
        console.error('Failed to initialize in-memory MongoDB fallback:', fallbackError);
      }
    }
    process.exit(1);
  }
};

export const closeDatabase = async (): Promise<void> => {
  try {
    await mongoose.connection.close();
    if (mongod) {
      await mongod.stop();
    }
  } catch (error) {
    console.error('Error closing database:', error);
  }
};
