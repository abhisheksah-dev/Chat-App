// config/db.js

import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    // Add your database name to the URI, e.g., 'chat-app'
    const conn = await mongoose.connect('mongodb+srv://prakashsha67890:abhishek@cluster0.xhblawh.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0');

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error('❌ DB connection error:', error.message);
    process.exit(1);
  }
};

export default connectDB;