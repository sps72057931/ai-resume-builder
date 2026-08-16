const Resume = require('../models/Resume');

// @desc    Get all resumes for logged-in user
// @route   GET /api/resumes
const getResumes = async (req, res) => {
  try {
    const resumes = await Resume.find({ user: req.user._id }).sort({ updatedAt: -1 });
    res.json(resumes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create new resume
// @route   POST /api/resumes
const createResume = async (req, res) => {
  try {
    const resume = await Resume.create({
      user: req.user._id,
      title: req.body.title || 'Untitled Resume',
      personalInfo: req.body.personalInfo || {},
      education: req.body.education || [],
      experience: req.body.experience || [],
      projects: req.body.projects || [],
      skills: req.body.skills || [],
      skillCategories: req.body.skillCategories || {},
      achievements: req.body.achievements || [],
    });
    res.status(201).json(resume);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single resume by ID
// @route   GET /api/resumes/:id
const getResumeById = async (req, res) => {
  try {
    const resume = await Resume.findById(req.params.id);

    if (!resume) {
      return res.status(404).json({ message: 'Resume not found' });
    }

    // Make sure user owns this resume
    if (resume.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    res.json(resume);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update resume
// @route   PUT /api/resumes/:id
const updateResume = async (req, res) => {
  try {
    const resume = await Resume.findById(req.params.id);

    if (!resume) {
      return res.status(404).json({ message: 'Resume not found' });
    }

    if (resume.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    // Only allow known, editable fields through - prevents mass assignment
    // (e.g. a malicious client sending "user" in the body to hijack ownership)
    const {
      title,
      personalInfo,
      education,
      experience,
      projects,
      skills,
      skillCategories,
      achievements,
      certifications,
      summary,
    } = req.body;

    const allowedUpdates = {
      ...(title !== undefined && { title }),
      ...(personalInfo !== undefined && { personalInfo }),
      ...(education !== undefined && { education }),
      ...(experience !== undefined && { experience }),
      ...(projects !== undefined && { projects }),
      ...(skills !== undefined && { skills }),
      ...(skillCategories !== undefined && { skillCategories }),
      ...(achievements !== undefined && { achievements }),
      ...(certifications !== undefined && { certifications }),
      ...(summary !== undefined && { summary }),
    };

    const updatedResume = await Resume.findByIdAndUpdate(
      req.params.id,
      allowedUpdates,
      { new: true, runValidators: true }
    );

    res.json(updatedResume);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete resume
// @route   DELETE /api/resumes/:id
const deleteResume = async (req, res) => {
  try {
    const resume = await Resume.findById(req.params.id);

    if (!resume) {
      return res.status(404).json({ message: 'Resume not found' });
    }

    if (resume.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    await Resume.findByIdAndDelete(req.params.id);
    res.json({ message: 'Resume deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getResumes,
  createResume,
  getResumeById,
  updateResume,
  deleteResume,
};
