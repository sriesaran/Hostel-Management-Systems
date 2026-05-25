const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['student', 'admin'], default: 'student' },
  roomId: { type: mongoose.Schema.Types.ObjectId, ref: 'Room', default: null },
  feesStatus: { type: String, enum: ['paid', 'unpaid'], default: 'unpaid' },
  phone: { type: String, default: '' },
  course: { type: String, default: '' },
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
