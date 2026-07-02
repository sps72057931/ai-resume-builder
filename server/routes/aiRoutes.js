const express = require('express');
const { generateSummary, generateBullets } = require('../controllers/aiController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// AI routes require authentication (keeps API key safe on backend)
router.use(protect);

router.post('/summary', generateSummary);
router.post('/bullets', generateBullets);

module.exports = router;
