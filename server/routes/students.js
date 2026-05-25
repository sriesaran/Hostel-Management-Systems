const router = require('express').Router();
const { protect, adminOnly } = require('../middleware/auth');
const {
  getAllStudents, getStudent, updateStudent, deleteStudent,
  allocateRoom, updateFeeStatus, getDashboardStats
} = require('../controllers/studentController');

router.get('/stats', protect, adminOnly, getDashboardStats);
router.get('/', protect, adminOnly, getAllStudents);
router.get('/:id', protect, getStudent);
router.put('/:id', protect, adminOnly, updateStudent);
router.delete('/:id', protect, adminOnly, deleteStudent);
router.post('/:id/allocate-room', protect, adminOnly, allocateRoom);
router.patch('/:id/fees', protect, adminOnly, updateFeeStatus);

module.exports = router;
