

import awsServerlessExpress from 'aws-serverless-express';
import { APIGatewayProxyEvent, Context } from 'aws-lambda';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import app from './app';

dotenv.config();

let isConnected = false;

const connectToDatabase = async () => {
  if (isConnected) {
    console.log('MongoDB: Using existing connection');
    return;
  }

  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/crud';
    await mongoose.connect(mongoUri);
    isConnected = true;
    console.log('MongoDB: Connected successfully');
  } catch (error) {
    console.error('MongoDB: Connection failed', error);
    throw error;
  }
};

// Create server once for warm starts
const server = awsServerlessExpress.createServer(app);

export const handler = async (event: APIGatewayProxyEvent, context: Context) => {
  await connectToDatabase();
  return awsServerlessExpress.proxy(server, event, context, 'PROMISE').promise;
};
