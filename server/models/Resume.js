const mongoose = require('mongoose');

// Sub-schemas for resume sections
const educationSchema = new mongoose.Schema({
  school: { type: String, default: '' },
  location: { type: String, default: '' },
  degree: { type: String, default: '' },
  field: { type: String, default: '' },
  cgpa: { type: String, default: '' },
  startDate: { type: String, default: '' },
  endDate: { type: String, default: '' },
});

const experienceSchema = new mongoose.Schema({
  company: { type: String, default: '' },
  role: { type: String, default: '' },
  location: { type: String, default: '' },
  techStack: { type: String, default: '' },
  startDate: { type: String, default: '' },
  endDate: { type: String, default: '' },
  bullets: [{ type: String }],
});

const projectSchema = new mongoose.Schema({
  name: { type: String, default: '' },
  techStack: { type: String, default: '' },
  github: { type: String, default: '' },
  live: { type: String, default: '' },
  date: { type: String, default: '' },
  bullets: [{ type: String }],
});

const certificationSchema = new mongoose.Schema({
  name: { type: String, default: '' },
  issuer: { type: String, default: '' },
  date: { type: String, default: '' },
});

const resumeSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    title: {
      type: String,
      default: 'Untitled Resume',
    },
    personalInfo: {
      fullName: { type: String, default: '' },
      email: { type: String, default: '' },
      phone: { type: String, default: '' },
      location: { type: String, default: '' },
      linkedin: { type: String, default: '' },
      github: { type: String, default: '' },
      portfolio: { type: String, default: '' },
      targetRole: { type: String, default: '' },
    },
    education: [educationSchema],
    experience: [experienceSchema],
    projects: [projectSchema],
    skills: [{ type: String }],
    skillCategories: {
      languages: { type: String, default: '' },
      development: { type: String, default: '' },
      coursework: { type: String, default: '' },
    },
    achievements: [{ type: String }],
    certifications: [certificationSchema],
    summary: { type: String, default: '' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Resume', resumeSchema);
