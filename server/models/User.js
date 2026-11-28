import mongoose from 'mongoose';

const schema = new mongoose.Schema({
  name: { type: String, trim: true, required: true, maxlength: 80 },
  email: { type: String, trim: true, lowercase: true, required: true, unique: true },
  password: { type: String, required: true, select: false }
});
export default mongoose.model('User', schema);
