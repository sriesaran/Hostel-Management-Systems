const router = require('express').Router();
const { protect, adminOnly } = require('../middleware/auth');
const { getAllRooms, getRoom, createRoom, updateRoom, deleteRoom } = require('../controllers/roomController');

router.get('/', protect, getAllRooms);
router.get('/:id', protect, getRoom);
router.post('/', protect, adminOnly, createRoom);
router.put('/:id', protect, adminOnly, updateRoom);
router.delete('/:id', protect, adminOnly, deleteRoom);

module.exports = router;
