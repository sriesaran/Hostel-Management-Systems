const router = require('express').Router();
const { protect, adminOnly } = require('../middleware/auth');
const { getAllNotices, createNotice, updateNotice, deleteNotice } = require('../controllers/noticeController');

router.get('/', protect, getAllNotices);
router.post('/', protect, adminOnly, createNotice);
router.put('/:id', protect, adminOnly, updateNotice);
router.delete('/:id', protect, adminOnly, deleteNotice);

module.exports = router;
