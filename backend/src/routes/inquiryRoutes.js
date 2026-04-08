const express = require('express');
const { createInquiry, getInquiries, updateInquiryStatus } = require('../controllers/inquiryController');
const { authenticate, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', authenticate, getInquiries);
router.post('/', authenticate, createInquiry);
router.patch('/:id/status', authenticate, authorize('ADMIN'), updateInquiryStatus);

module.exports = router;
