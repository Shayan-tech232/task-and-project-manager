import mongoose from 'mongoose';
import projectSchema from './Project.js';
import taskSchema from './Task.js';

// A user's projects and tasks change together, including during a cascade delete.
const schema = new mongoose.Schema({
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  projects: [projectSchema],
  tasks: [taskSchema]
}, { optimisticConcurrency: true });
export default mongoose.model('Workspace', schema);
