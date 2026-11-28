import 'dotenv/config';
import mongoose from 'mongoose';
import User from '../models/User.js';
import Workspace from '../models/Workspace.js';

export async function connectDatabase() {
  if (!process.env.MONGO_URI) throw new Error('Set MONGO_URI in .env first.');
  await mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 6000 });
  await Promise.all([User.init(), Workspace.init()]);
}
