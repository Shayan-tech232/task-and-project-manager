import mongoose from 'mongoose';

const ref = mongoose.Schema.Types.ObjectId;
export default new mongoose.Schema({
  owner: { type: ref, ref: 'User', required: true, immutable: true },
  project: { type: ref, required: true },
  title: { type: String, trim: true, required: true, minlength: 3, maxlength: 150 },
  description: { type: String, maxlength: 2000, default: '' },
  priority: { type: String, enum: ['low', 'medium', 'high'], default: 'medium' },
  status: { type: String, enum: ['pending', 'done'], default: 'pending' }
});
