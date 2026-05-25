const mongoose = require('mongoose');

const complaintSchema = new mongoose.Schema({
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  issue: { type: String, required: true },
  category: { type: String, enum: ['maintenance', 'food', 'security', 'other'], default: 'other' },
  status: { type: String, enum: ['pending', 'in-progress', 'resolved'], default: 'pending' },
  adminReply: { type: String, default: '' },
}, { timestamps: true });

module.exports = mongoose.model('Complaint', complaintSchema);
