const mongoose = require('mongoose');

const roomSchema = new mongoose.Schema({
  roomNumber: { type: String, required: true, unique: true },
  capacity: { type: Number, required: true },
  occupants: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  type: { type: String, enum: ['single', 'double', 'triple'], default: 'double' },
  floor: { type: Number, default: 1 },
}, { timestamps: true });

module.exports = mongoose.model('Room', roomSchema);
