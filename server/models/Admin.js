import { Schema, model } from 'mongoose';

const AdminSchema = new Schema({
  email: { type: String, required: true, unique: true, maxlength: 100 },
  password: { type: String, required: true }
}, { timestamps: true });

export default model('Admin', AdminSchema);
