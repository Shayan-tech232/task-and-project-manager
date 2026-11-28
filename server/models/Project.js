import mongoose from 'mongoose';

export default new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 100 }
});
