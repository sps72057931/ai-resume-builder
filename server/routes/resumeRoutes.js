const express = require('express');
const {
  getResumes,
  createResume,
  getResumeById,
  updateResume,
  deleteResume,
} = require('../controllers/resumeController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// All resume routes require authentication
router.use(protect);

router.route('/').get(getResumes).post(createResume);
router.route('/:id').get(getResumeById).put(updateResume).delete(deleteResume);

module.exports = router;
