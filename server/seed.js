const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const User = require('./models/User');
const Room = require('./models/Room');
const Complaint = require('./models/Complaint');
const Notice = require('./models/Notice');

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected to MongoDB');

  // Clear existing data
  await User.deleteMany();
  await Room.deleteMany();
  await Complaint.deleteMany();
  await Notice.deleteMany();

  // Create admin
  const adminPass = await bcrypt.hash('admin123', 10);
  const admin = await User.create({
    name: 'Admin User', email: 'admin@hostelhub.com',
    password: adminPass, role: 'admin', feesStatus: 'paid'
  });

  // Create rooms
  const rooms = await Room.insertMany([
    { roomNumber: '101', capacity: 2, type: 'double', floor: 1 },
    { roomNumber: '102', capacity: 2, type: 'double', floor: 1 },
    { roomNumber: '201', capacity: 1, type: 'single', floor: 2 },
    { roomNumber: '202', capacity: 3, type: 'triple', floor: 2 },
    { roomNumber: '301', capacity: 2, type: 'double', floor: 3 },
  ]);

  // Create students
  const pass = await bcrypt.hash('student123', 10);
  const students = await User.insertMany([
    { name: 'Alice Johnson', email: 'alice@student.com', password: pass, role: 'student', phone: '9876543210', course: 'B.Tech CSE', feesStatus: 'paid', roomId: rooms[0]._id },
    { name: 'Bob Smith', email: 'bob@student.com', password: pass, role: 'student', phone: '9876543211', course: 'B.Tech ECE', feesStatus: 'unpaid', roomId: rooms[0]._id },
    { name: 'Carol White', email: 'carol@student.com', password: pass, role: 'student', phone: '9876543212', course: 'MBA', feesStatus: 'paid', roomId: rooms[1]._id },
    { name: 'David Brown', email: 'david@student.com', password: pass, role: 'student', phone: '9876543213', course: 'B.Sc Physics', feesStatus: 'unpaid' },
  ]);

  // Update room occupants
  await Room.findByIdAndUpdate(rooms[0]._id, { occupants: [students[0]._id, students[1]._id] });
  await Room.findByIdAndUpdate(rooms[1]._id, { occupants: [students[2]._id] });

  // Create complaints
  await Complaint.insertMany([
    { studentId: students[0]._id, issue: 'Water leakage in bathroom', category: 'maintenance', status: 'pending' },
    { studentId: students[1]._id, issue: 'WiFi not working in room 101', category: 'maintenance', status: 'in-progress', adminReply: 'Technician has been assigned' },
    { studentId: students[2]._id, issue: 'Food quality is poor', category: 'food', status: 'resolved', adminReply: 'Menu has been updated' },
  ]);

  // Create notices
  await Notice.insertMany([
    { title: 'Hostel Fee Due Date', content: 'All students must pay their hostel fees by 15th of this month to avoid late charges.', postedBy: admin._id },
    { title: 'Maintenance Schedule', content: 'Plumbing maintenance will be carried out on Saturday from 10 AM to 2 PM. Water supply will be interrupted.', postedBy: admin._id },
    { title: 'Welcome to HostelHub', content: 'Welcome to the new digital hostel management system. You can now track your fees, raise complaints, and view notices online.', postedBy: admin._id },
  ]);

  console.log('Seed data inserted successfully!');
  console.log('Admin login: admin@hostelhub.com / admin123');
  console.log('Student login: alice@student.com / student123');
  process.exit(0);
}

seed().catch(err => { console.error(err); process.exit(1); });
