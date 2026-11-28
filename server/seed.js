import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { connectDatabase } from './config/database.js';
import User from './models/User.js';
import Workspace from './models/Workspace.js';

const demos = [
  { name: 'Shayan', email: 'shayan@gmail.com', password: 'shayan789', project: 'Mobile App', title: 'Build Mobile App For Restaurant' },
  { name: 'Zain', email: 'zain@gmail.com', password: 'zain456123', project: 'Ecommerce App', title: 'Build Ecommerce App' }
];

try {
  await connectDatabase();
  for (const demo of demos) {
    const password = await bcrypt.hash(demo.password, 12);
    const user = await User.findOneAndUpdate({ email: demo.email },
      { $setOnInsert: { name: demo.name, email: demo.email, password } }, { new: true, upsert: true });
    const project = { _id: new mongoose.Types.ObjectId(), name: demo.project };
    await Workspace.updateOne({ owner: user._id }, { $setOnInsert: {
      owner: user._id, projects: [project], tasks: [{ title: demo.title, description: 'Prepare for the next meeting.',
        priority: 'medium', status: 'pending', owner: user._id, project: project._id }]
    } }, { upsert: true, runValidators: true });
  }
  console.log('Demo users and workspaces are ready.');
} finally {
  await mongoose.disconnect();
}
