import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import morgan from 'morgan';
import taskRoutes from './routes/tasks.js';
import { setServers } from 'node:dns';
// Fix MongoDB Atlas DNS resolution
setServers(['8.8.8.8', '1.1.1.1']);

dotenv.config();
const app = express();
app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173' }));
app.use(express.json({ limit: '20kb' }));
app.use(morgan('dev'));
app.get('/api/health', (_req, res) => res.json({ status: 'ok', service: 'Campus Task Manager API' }));
app.use('/api/tasks', taskRoutes);
app.use((req, res) => res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` }));
app.use((error, _req, res, _next) => {
  console.error(error);
  if (error.name === 'ValidationError') return res.status(400).json({ message: 'Database validation failed', errors: Object.values(error.errors).map(e => e.message) });
  if (error.name === 'CastError') return res.status(400).json({ message: 'Invalid resource identifier' });
  res.status(500).json({ message: 'Internal server error' });
});

const port = process.env.PORT || 5000;
try {
  await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/campus_task_manager');
  console.log('Connected to MongoDB');
  app.listen(port, () => console.log(`API listening on http://localhost:${port}`));
} catch (error) {
  console.error('MongoDB connection failed:', error.message);
  process.exit(1);
}
