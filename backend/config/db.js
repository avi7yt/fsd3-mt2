const mongoose = require('mongoose');

const DB_NAME = 'CampusLostFoundDB';

async function connectDB() {
  const mongoUri = process.env.MONGODB_URI;

  if (!mongoUri) {
    throw new Error(
      'MONGODB_URI is not set. Please copy backend/.env.example to backend/.env and add your MongoDB connection string.'
    );
  }

  mongoose.set('strictQuery', true);

  const conn = await mongoose.connect(mongoUri, {
    dbName: DB_NAME,
  });

  console.log(
    `MongoDB connected: ${conn.connection.host} (database: ${conn.connection.name})`
  );
  return conn;
}

module.exports = connectDB;
