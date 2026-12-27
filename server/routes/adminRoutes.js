const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/authMiddleware');

// Placeholder for admin routes (admin-only, even though it returns no data yet)
router.get('/', protect, authorize('admin'), (req, res) => res.send('Admin routes'));

module.exports = router;
