const User = require('../models/User');
const Room = require('../models/Room');

exports.getAllStudents = async (req, res) => {
  try {
    const students = await User.find({ role: 'student' }).select('-password').populate('roomId');
    res.json(students);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getStudent = async (req, res) => {
  try {
    const student = await User.findById(req.params.id).select('-password').populate('roomId');
    if (!student) return res.status(404).json({ message: 'Student not found' });
    res.json(student);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateStudent = async (req, res) => {
  try {
    const { name, email, phone, course, feesStatus } = req.body;
    const student = await User.findByIdAndUpdate(
      req.params.id,
      { name, email, phone, course, feesStatus },
      { new: true }
    ).select('-password');
    res.json(student);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteStudent = async (req, res) => {
  try {
    const student = await User.findById(req.params.id);
    if (!student) return res.status(404).json({ message: 'Student not found' });

    // Remove from room if assigned
    if (student.roomId) {
      await Room.findByIdAndUpdate(student.roomId, { $pull: { occupants: student._id } });
    }
    await student.deleteOne();
    res.json({ message: 'Student deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.allocateRoom = async (req, res) => {
  try {
    const { roomId } = req.body;
    const student = await User.findById(req.params.id);
    if (!student) return res.status(404).json({ message: 'Student not found' });

    const room = await Room.findById(roomId);
    if (!room) return res.status(404).json({ message: 'Room not found' });
    if (room.occupants.length >= room.capacity) return res.status(400).json({ message: 'Room is full' });

    // Remove from old room
    if (student.roomId) {
      await Room.findByIdAndUpdate(student.roomId, { $pull: { occupants: student._id } });
    }

    room.occupants.push(student._id);
    await room.save();
    student.roomId = roomId;
    await student.save();

    res.json({ message: 'Room allocated successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateFeeStatus = async (req, res) => {
  try {
    const { feesStatus } = req.body;
    const student = await User.findByIdAndUpdate(req.params.id, { feesStatus }, { new: true }).select('-password');
    res.json(student);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getDashboardStats = async (req, res) => {
  try {
    const totalStudents = await User.countDocuments({ role: 'student' });
    const unpaidFees = await User.countDocuments({ role: 'student', feesStatus: 'unpaid' });
    const totalRooms = await Room.countDocuments();
    const rooms = await Room.find();
    const occupiedRooms = rooms.filter(r => r.occupants.length > 0).length;

    res.json({ totalStudents, unpaidFees, totalRooms, occupiedRooms });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
