import { useState } from 'react';
import API from '../api/axios';

const emptyEducation = { school: '', degree: '', field: '', startDate: '', endDate: '' };
const emptyExperience = { company: '', role: '', startDate: '', endDate: '', bullets: [''] };
const emptyProject = { name: '', description: '', techStack: '', bullets: [''] };
const emptyCertification = { name: '', issuer: '', date: '' };

const ResumeForm = ({ resume, setResume, onSave, saving }) => {
  const [aiLoading, setAiLoading] = useState({ summary: false, bullets: null });

  // Update a top-level field
  const updateField = (field, value) => {
    setResume((prev) => ({ ...prev, [field]: value }));
  };

  // Update personal info field
  const updatePersonalInfo = (field, value) => {
    setResume((prev) => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, [field]: value },
    }));
  };

  // Update item in array section (education, experience, etc.)
  const updateArrayItem = (section, index, field, value) => {
    setResume((prev) => {
      const updated = [...prev[section]];
      updated[index] = { ...updated[index], [field]: value };
      return { ...prev, [section]: updated };
    });
  };

  // Add new item to array section
  const addArrayItem = (section, emptyItem) => {
    setResume((prev) => ({
      ...prev,
      [section]: [...prev[section], { ...emptyItem }],
    }));
  };

  // Remove item from array section
  const removeArrayItem = (section, index) => {
    setResume((prev) => ({
      ...prev,
      [section]: prev[section].filter((_, i) => i !== index),
    }));
  };

  // Update bullet point in experience or project
  const updateBullet = (section, itemIndex, bulletIndex, value) => {
    setResume((prev) => {
      const updated = [...prev[section]];
      const bullets = [...updated[itemIndex].bullets];
      bullets[bulletIndex] = value;
      updated[itemIndex] = { ...updated[itemIndex], bullets };
      return { ...prev, [section]: updated };
    });
  };

  // Add bullet point
  const addBullet = (section, itemIndex) => {
    setResume((prev) => {
      const updated = [...prev[section]];
      updated[itemIndex] = {
        ...updated[itemIndex],
        bullets: [...updated[itemIndex].bullets, ''],
      };
      return { ...prev, [section]: updated };
    });
  };

  // Generate AI summary
  const generateSummary = async () => {
    setAiLoading((prev) => ({ ...prev, summary: true }));
    try {
      const { data } = await API.post('/ai/summary', {
        role: resume.personalInfo.targetRole,
        skills: resume.skills.filter(Boolean).join(', '),
        experience: resume.experience.length > 0 ? 'some experience' : 'beginner',
      });
      updateField('summary', data.summary);
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to generate summary');
    } finally {
      setAiLoading((prev) => ({ ...prev, summary: false }));
    }
  };

  // Generate AI bullet points for experience or project
  const generateBullets = async (section, index) => {
    const key = `${section}-${index}`;
    setAiLoading((prev) => ({ ...prev, bullets: key }));
    try {
      const item = resume[section][index];
      const details =
        section === 'experience'
          ? `${item.role} at ${item.company}`
          : `${item.name}: ${item.description}. Tech: ${item.techStack}`;

      const { data } = await API.post('/ai/bullets', {
        details,
        type: section === 'experience' ? 'work experience' : 'project',
      });

      setResume((prev) => {
        const updated = [...prev[section]];
        updated[index] = { ...updated[index], bullets: data.bullets };
        return { ...prev, [section]: updated };
      });
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to generate bullet points');
    } finally {
      setAiLoading((prev) => ({ ...prev, bullets: null }));
    }
  };

  // Handle skills as comma-separated input
  const handleSkillsChange = (value) => {
    const skillsArray = value.split(',').map((s) => s.trim());
    updateField('skills', skillsArray);
  };

  const inputClass =
    'w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-gray-500 focus:outline-none';
  const labelClass = 'mb-1 block text-sm font-medium text-gray-700';
  const sectionClass = 'rounded-lg border border-gray-200 p-4';
  const btnClass =
    'rounded-md bg-gray-900 px-4 py-2 text-sm text-white hover:bg-gray-800 disabled:opacity-50';
  const btnOutline =
    'rounded-md border border-gray-300 px-3 py-1.5 text-sm hover:bg-gray-50 disabled:opacity-50';

  return (
    <div className="space-y-6">
      {/* Resume Title */}
      <div className={sectionClass}>
        <label className={labelClass}>Resume Title</label>
        <input
          type="text"
          className={inputClass}
          value={resume.title}
          onChange={(e) => updateField('title', e.target.value)}
          placeholder="e.g. Software Developer Resume"
        />
      </div>

      {/* Personal Details */}
      <div className={sectionClass}>
        <h3 className="mb-3 text-base font-semibold">Personal Details</h3>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Full Name</label>
            <input
              type="text"
              className={inputClass}
              value={resume.personalInfo.fullName}
              onChange={(e) => updatePersonalInfo('fullName', e.target.value)}
            />
          </div>
          <div>
            <label className={labelClass}>Target Role</label>
            <input
              type="text"
              className={inputClass}
              value={resume.personalInfo.targetRole}
              onChange={(e) => updatePersonalInfo('targetRole', e.target.value)}
              placeholder="e.g. Full Stack Developer"
            />
          </div>
          <div>
            <label className={labelClass}>Email</label>
            <input
              type="email"
              className={inputClass}
              value={resume.personalInfo.email}
              onChange={(e) => updatePersonalInfo('email', e.target.value)}
            />
          </div>
          <div>
            <label className={labelClass}>Phone</label>
            <input
              type="text"
              className={inputClass}
              value={resume.personalInfo.phone}
              onChange={(e) => updatePersonalInfo('phone', e.target.value)}
            />
          </div>
          <div>
            <label className={labelClass}>Location</label>
            <input
              type="text"
              className={inputClass}
              value={resume.personalInfo.location}
              onChange={(e) => updatePersonalInfo('location', e.target.value)}
            />
          </div>
          <div>
            <label className={labelClass}>LinkedIn URL</label>
            <input
              type="url"
              className={inputClass}
              value={resume.personalInfo.linkedin}
              onChange={(e) => updatePersonalInfo('linkedin', e.target.value)}
            />
          </div>
          <div className="sm:col-span-2">
            <label className={labelClass}>GitHub URL</label>
            <input
              type="url"
              className={inputClass}
              value={resume.personalInfo.github}
              onChange={(e) => updatePersonalInfo('github', e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Professional Summary with AI */}
      <div className={sectionClass}>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-base font-semibold">Professional Summary</h3>
          <button
            type="button"
            onClick={generateSummary}
            disabled={aiLoading.summary}
            className={btnOutline}
          >
            {aiLoading.summary ? 'Generating...' : '✨ Generate with AI'}
          </button>
        </div>
        <textarea
          className={`${inputClass} min-h-[100px]`}
          value={resume.summary}
          onChange={(e) => updateField('summary', e.target.value)}
          placeholder="Write a brief professional summary or use AI to generate one..."
        />
      </div>

      {/* Skills */}
      <div className={sectionClass}>
        <h3 className="mb-3 text-base font-semibold">Skills</h3>
        <input
          type="text"
          className={inputClass}
          value={resume.skills.join(', ')}
          onChange={(e) => handleSkillsChange(e.target.value)}
          placeholder="JavaScript, React, Node.js, MongoDB (comma separated)"
        />
      </div>

      {/* Experience */}
      <div className={sectionClass}>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-base font-semibold">Experience</h3>
          <button
            type="button"
            onClick={() => addArrayItem('experience', emptyExperience)}
            className={btnOutline}
          >
            + Add Experience
          </button>
        </div>
        {resume.experience.map((exp, index) => (
          <div key={index} className="mb-4 rounded-md border border-gray-100 p-3">
            <div className="mb-2 flex justify-end">
              <button
                type="button"
                onClick={() => removeArrayItem('experience', index)}
                className="text-xs text-red-500 hover:text-red-700"
              >
                Remove
              </button>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className={labelClass}>Company</label>
                <input
                  type="text"
                  className={inputClass}
                  value={exp.company}
                  onChange={(e) => updateArrayItem('experience', index, 'company', e.target.value)}
                />
              </div>
              <div>
                <label className={labelClass}>Role</label>
                <input
                  type="text"
                  className={inputClass}
                  value={exp.role}
                  onChange={(e) => updateArrayItem('experience', index, 'role', e.target.value)}
                />
              </div>
              <div>
                <label className={labelClass}>Start Date</label>
                <input
                  type="text"
                  className={inputClass}
                  value={exp.startDate}
                  onChange={(e) => updateArrayItem('experience', index, 'startDate', e.target.value)}
                  placeholder="Jan 2023"
                />
              </div>
              <div>
                <label className={labelClass}>End Date</label>
                <input
                  type="text"
                  className={inputClass}
                  value={exp.endDate}
                  onChange={(e) => updateArrayItem('experience', index, 'endDate', e.target.value)}
                  placeholder="Present"
                />
              </div>
            </div>
            <div className="mt-3">
              <div className="mb-2 flex items-center justify-between">
                <label className={labelClass}>Bullet Points</label>
                <button
                  type="button"
                  onClick={() => generateBullets('experience', index)}
                  disabled={aiLoading.bullets === `experience-${index}`}
                  className={btnOutline}
                >
                  {aiLoading.bullets === `experience-${index}` ? 'Generating...' : '✨ AI Bullets'}
                </button>
              </div>
              {exp.bullets.map((bullet, bIndex) => (
                <input
                  key={bIndex}
                  type="text"
                  className={`${inputClass} mb-2`}
                  value={bullet}
                  onChange={(e) => updateBullet('experience', index, bIndex, e.target.value)}
                  placeholder={`Bullet point ${bIndex + 1}`}
                />
              ))}
              <button
                type="button"
                onClick={() => addBullet('experience', index)}
                className="text-xs text-gray-600 hover:text-gray-900"
              >
                + Add bullet
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Projects */}
      <div className={sectionClass}>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-base font-semibold">Projects</h3>
          <button
            type="button"
            onClick={() => addArrayItem('projects', emptyProject)}
            className={btnOutline}
          >
            + Add Project
          </button>
        </div>
        {resume.projects.map((project, index) => (
          <div key={index} className="mb-4 rounded-md border border-gray-100 p-3">
            <div className="mb-2 flex justify-end">
              <button
                type="button"
                onClick={() => removeArrayItem('projects', index)}
                className="text-xs text-red-500 hover:text-red-700"
              >
                Remove
              </button>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className={labelClass}>Project Name</label>
                <input
                  type="text"
                  className={inputClass}
                  value={project.name}
                  onChange={(e) => updateArrayItem('projects', index, 'name', e.target.value)}
                />
              </div>
              <div>
                <label className={labelClass}>Tech Stack</label>
                <input
                  type="text"
                  className={inputClass}
                  value={project.techStack}
                  onChange={(e) => updateArrayItem('projects', index, 'techStack', e.target.value)}
                />
              </div>
              <div className="sm:col-span-2">
                <label className={labelClass}>Description</label>
                <textarea
                  className={inputClass}
                  value={project.description}
                  onChange={(e) => updateArrayItem('projects', index, 'description', e.target.value)}
                  rows={2}
                />
              </div>
            </div>
            <div className="mt-3">
              <div className="mb-2 flex items-center justify-between">
                <label className={labelClass}>Bullet Points</label>
                <button
                  type="button"
                  onClick={() => generateBullets('projects', index)}
                  disabled={aiLoading.bullets === `projects-${index}`}
                  className={btnOutline}
                >
                  {aiLoading.bullets === `projects-${index}` ? 'Generating...' : '✨ AI Bullets'}
                </button>
              </div>
              {project.bullets.map((bullet, bIndex) => (
                <input
                  key={bIndex}
                  type="text"
                  className={`${inputClass} mb-2`}
                  value={bullet}
                  onChange={(e) => updateBullet('projects', index, bIndex, e.target.value)}
                  placeholder={`Bullet point ${bIndex + 1}`}
                />
              ))}
              <button
                type="button"
                onClick={() => addBullet('projects', index)}
                className="text-xs text-gray-600 hover:text-gray-900"
              >
                + Add bullet
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Education */}
      <div className={sectionClass}>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-base font-semibold">Education</h3>
          <button
            type="button"
            onClick={() => addArrayItem('education', emptyEducation)}
            className={btnOutline}
          >
            + Add Education
          </button>
        </div>
        {resume.education.map((edu, index) => (
          <div key={index} className="mb-4 rounded-md border border-gray-100 p-3">
            <div className="mb-2 flex justify-end">
              <button
                type="button"
                onClick={() => removeArrayItem('education', index)}
                className="text-xs text-red-500 hover:text-red-700"
              >
                Remove
              </button>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className={labelClass}>School</label>
                <input
                  type="text"
                  className={inputClass}
                  value={edu.school}
                  onChange={(e) => updateArrayItem('education', index, 'school', e.target.value)}
                />
              </div>
              <div>
                <label className={labelClass}>Degree</label>
                <input
                  type="text"
                  className={inputClass}
                  value={edu.degree}
                  onChange={(e) => updateArrayItem('education', index, 'degree', e.target.value)}
                />
              </div>
              <div>
                <label className={labelClass}>Field of Study</label>
                <input
                  type="text"
                  className={inputClass}
                  value={edu.field}
                  onChange={(e) => updateArrayItem('education', index, 'field', e.target.value)}
                />
              </div>
              <div>
                <label className={labelClass}>Start Date</label>
                <input
                  type="text"
                  className={inputClass}
                  value={edu.startDate}
                  onChange={(e) => updateArrayItem('education', index, 'startDate', e.target.value)}
                />
              </div>
              <div>
                <label className={labelClass}>End Date</label>
                <input
                  type="text"
                  className={inputClass}
                  value={edu.endDate}
                  onChange={(e) => updateArrayItem('education', index, 'endDate', e.target.value)}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Certifications */}
      <div className={sectionClass}>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-base font-semibold">Certifications</h3>
          <button
            type="button"
            onClick={() => addArrayItem('certifications', emptyCertification)}
            className={btnOutline}
          >
            + Add Certification
          </button>
        </div>
        {resume.certifications.map((cert, index) => (
          <div key={index} className="mb-4 rounded-md border border-gray-100 p-3">
            <div className="mb-2 flex justify-end">
              <button
                type="button"
                onClick={() => removeArrayItem('certifications', index)}
                className="text-xs text-red-500 hover:text-red-700"
              >
                Remove
              </button>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              <div>
                <label className={labelClass}>Name</label>
                <input
                  type="text"
                  className={inputClass}
                  value={cert.name}
                  onChange={(e) => updateArrayItem('certifications', index, 'name', e.target.value)}
                />
              </div>
              <div>
                <label className={labelClass}>Issuer</label>
                <input
                  type="text"
                  className={inputClass}
                  value={cert.issuer}
                  onChange={(e) => updateArrayItem('certifications', index, 'issuer', e.target.value)}
                />
              </div>
              <div>
                <label className={labelClass}>Date</label>
                <input
                  type="text"
                  className={inputClass}
                  value={cert.date}
                  onChange={(e) => updateArrayItem('certifications', index, 'date', e.target.value)}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Save Button */}
      <button type="button" onClick={onSave} disabled={saving} className={`${btnClass} w-full`}>
        {saving ? 'Saving...' : 'Save Resume'}
      </button>
    </div>
  );
};

export default ResumeForm;
