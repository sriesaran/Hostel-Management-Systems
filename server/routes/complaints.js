const router = require('express').Router();
const { protect, adminOnly } = require('../middleware/auth');
const { createComplaint, getMyComplaints, getAllComplaints, updateComplaint, deleteComplaint } = require('../controllers/complaintController');

router.post('/', protect, createComplaint);
router.get('/my', protect, getMyComplaints);
router.get('/', protect, adminOnly, getAllComplaints);
router.put('/:id', protect, adminOnly, updateComplaint);
router.delete('/:id', protect, adminOnly, deleteComplaint);

module.exports = router;
