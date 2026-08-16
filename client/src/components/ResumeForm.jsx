import { useState } from 'react';
import API from '../api/axios';

const emptyEducation = { school: '', location: '', degree: '', field: '', cgpa: '', startDate: '', endDate: '' };
const emptyExperience = { company: '', role: '', location: '', startDate: '', endDate: '', bullets: [''] };
const emptyProject = { name: '', techStack: '', github: '', live: '', date: '', bullets: [''] };

const ResumeForm = ({ resume, setResume, onSave, saving }) => {
  const [aiLoading, setAiLoading] = useState({ bullets: null });

  const updateField = (field, value) => {
    setResume((prev) => ({ ...prev, [field]: value }));
  };

  const updatePersonalInfo = (field, value) => {
    setResume((prev) => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, [field]: value },
    }));
  };

  const updateArrayItem = (section, index, field, value) => {
    setResume((prev) => {
      const updated = [...(prev[section] || [])];
      updated[index] = { ...updated[index], [field]: value };
      return { ...prev, [section]: updated };
    });
  };

  const addArrayItem = (section, emptyItem) => {
    setResume((prev) => ({
      ...prev,
      [section]: [...(prev[section] || []), { ...emptyItem }],
    }));
  };

  const removeArrayItem = (section, index) => {
    setResume((prev) => ({
      ...prev,
      [section]: (prev[section] || []).filter((_, i) => i !== index),
    }));
  };

  const updateBullet = (section, itemIndex, bulletIndex, value) => {
    setResume((prev) => {
      const updated = [...(prev[section] || [])];
      const bullets = [...(updated[itemIndex]?.bullets || [])];
      bullets[bulletIndex] = value;
      updated[itemIndex] = { ...updated[itemIndex], bullets };
      return { ...prev, [section]: updated };
    });
  };

  const addBullet = (section, itemIndex) => {
    setResume((prev) => {
      const updated = [...(prev[section] || [])];
      updated[itemIndex] = {
        ...updated[itemIndex],
        bullets: [...(updated[itemIndex]?.bullets || []), ''],
      };
      return { ...prev, [section]: updated };
    });
  };

  const updateAchievement = (index, value) => {
    setResume((prev) => {
      const updated = [...(prev.achievements || [])];
      updated[index] = value;
      return { ...prev, achievements: updated };
    });
  };

  const addAchievement = () => {
    setResume((prev) => ({ ...prev, achievements: [...(prev.achievements || []), ''] }));
  };

  const removeAchievement = (index) => {
    setResume((prev) => ({
      ...prev,
      achievements: (prev.achievements || []).filter((_, i) => i !== index),
    }));
  };

  const generateBullets = async (section, index) => {
    const item = resume[section][index];

    const requiredFields =
      section === 'experience'
        ? [item.role, item.company, item.location, item.techStack, item.startDate, item.endDate]
        : [item.name, item.techStack, item.github, item.live, item.date];

    if (requiredFields.some((field) => !field || !field.trim())) {
      alert('Please fill in all fields before generating AI bullet points.');
      return;
    }

    const key = `${section}-${index}`;
    setAiLoading((prev) => ({ ...prev, bullets: key }));

    try {
      const details =
        section === 'experience'
          ? `Role: ${item.role} | Company: ${item.company} | Location: ${item.location} | Tech Stack: ${item.techStack} | Start Date: ${item.startDate} | End Date: ${item.endDate}`
          : `Project Name: ${item.name} | Tech Stack: ${item.techStack} | GitHub URL: ${item.github} | Live Link: ${item.live} | Date: ${item.date}`;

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

  const handleSkillsChange = (value) => {
    updateField(
      'skills',
      value
        .split(',')
        .map((skill) => skill.trim())
        .filter(Boolean)
    );
  };

  const inputClass =
    'w-full rounded-md border border-gray-700 bg-gray-950 px-3 py-2 text-sm text-gray-100 focus:border-gray-400 focus:outline-none';
  const labelClass = 'mb-1 block text-sm font-medium text-gray-400';
  const sectionClass = 'rounded-lg border border-gray-800 bg-gray-900 p-4';
  const btnClass =
    'rounded-md bg-gray-100 px-4 py-2 text-sm text-gray-900 hover:bg-white disabled:opacity-50';
  const btnOutline =
    'rounded-md border border-gray-700 px-3 py-1.5 text-sm text-gray-100 hover:bg-gray-800 disabled:opacity-50';
  const dangerClass = 'text-xs text-red-400 hover:text-red-300';

  return (
    <div className="space-y-6">
      <div className={sectionClass}>
        <label className={labelClass}>Resume Title</label>
        <input
          type="text"
          className={inputClass}
          value={resume.title || ''}
          onChange={(e) => updateField('title', e.target.value)}
          placeholder="e.g. Software Developer Resume"
        />
      </div>

      <div className={sectionClass}>
        <h3 className="mb-3 text-base font-semibold">Personal Details</h3>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Full Name</label>
            <input type="text" className={inputClass} value={resume.personalInfo?.fullName || ''} onChange={(e) => updatePersonalInfo('fullName', e.target.value)} />
          </div>
          <div>
            <label className={labelClass}>Email</label>
            <input type="email" className={inputClass} value={resume.personalInfo?.email || ''} onChange={(e) => updatePersonalInfo('email', e.target.value)} />
          </div>
          <div>
            <label className={labelClass}>Phone</label>
            <input type="text" className={inputClass} value={resume.personalInfo?.phone || ''} onChange={(e) => updatePersonalInfo('phone', e.target.value)} />
          </div>
          <div>
            <label className={labelClass}>Location</label>
            <input type="text" className={inputClass} value={resume.personalInfo?.location || ''} onChange={(e) => updatePersonalInfo('location', e.target.value)} />
          </div>
          <div>
            <label className={labelClass}>LinkedIn URL</label>
            <input type="url" className={inputClass} value={resume.personalInfo?.linkedin || ''} onChange={(e) => updatePersonalInfo('linkedin', e.target.value)} />
          </div>
          <div>
            <label className={labelClass}>GitHub URL</label>
            <input type="url" className={inputClass} value={resume.personalInfo?.github || ''} onChange={(e) => updatePersonalInfo('github', e.target.value)} />
          </div>
          <div>
            <label className={labelClass}>Portfolio URL</label>
            <input type="url" className={inputClass} value={resume.personalInfo?.portfolio || ''} onChange={(e) => updatePersonalInfo('portfolio', e.target.value)} />
          </div>
        </div>
      </div>

      <div className={sectionClass}>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-base font-semibold">Education</h3>
          <button type="button" onClick={() => addArrayItem('education', emptyEducation)} className={btnOutline}>+ Add Education</button>
        </div>
        {(resume.education || []).map((edu, index) => (
          <div key={index} className="mb-4 rounded-md border border-gray-800 p-3">
            <div className="mb-2 flex justify-end">
              <button type="button" onClick={() => removeArrayItem('education', index)} className={dangerClass}>Remove</button>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div><label className={labelClass}>School / College</label><input type="text" className={inputClass} value={edu.school || ''} onChange={(e) => updateArrayItem('education', index, 'school', e.target.value)} /></div>
              <div><label className={labelClass}>Location</label><input type="text" className={inputClass} value={edu.location || ''} onChange={(e) => updateArrayItem('education', index, 'location', e.target.value)} placeholder="Sonepat, Haryana" /></div>
              <div><label className={labelClass}>Degree</label><input type="text" className={inputClass} value={edu.degree || ''} onChange={(e) => updateArrayItem('education', index, 'degree', e.target.value)} placeholder="B.Tech" /></div>
              <div><label className={labelClass}>Field of Study</label><input type="text" className={inputClass} value={edu.field || ''} onChange={(e) => updateArrayItem('education', index, 'field', e.target.value)} placeholder="Computer Science and Engineering" /></div>
              <div><label className={labelClass}>CGPA</label><input type="text" className={inputClass} value={edu.cgpa || ''} onChange={(e) => updateArrayItem('education', index, 'cgpa', e.target.value)} placeholder="8.5/10" /></div>
              <div><label className={labelClass}>Start Date</label><input type="text" className={inputClass} value={edu.startDate || ''} onChange={(e) => updateArrayItem('education', index, 'startDate', e.target.value)} placeholder="2023" /></div>
              <div><label className={labelClass}>End Date</label><input type="text" className={inputClass} value={edu.endDate || ''} onChange={(e) => updateArrayItem('education', index, 'endDate', e.target.value)} placeholder="2027" /></div>
            </div>
          </div>
        ))}
      </div>

      <div className={sectionClass}>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-base font-semibold">Experience</h3>
          <button type="button" onClick={() => addArrayItem('experience', emptyExperience)} className={btnOutline}>+ Add Experience</button>
        </div>
        {(resume.experience || []).map((exp, index) => (
          <div key={index} className="mb-4 rounded-md border border-gray-800 p-3">
            <div className="mb-2 flex justify-end">
              <button type="button" onClick={() => removeArrayItem('experience', index)} className={dangerClass}>Remove</button>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div><label className={labelClass}>Role</label><input type="text" className={inputClass} value={exp.role || ''} onChange={(e) => updateArrayItem('experience', index, 'role', e.target.value)} /></div>
              <div><label className={labelClass}>Company</label><input type="text" className={inputClass} value={exp.company || ''} onChange={(e) => updateArrayItem('experience', index, 'company', e.target.value)} /></div>
              <div><label className={labelClass}>Location</label><input type="text" className={inputClass} value={exp.location || ''} onChange={(e) => updateArrayItem('experience', index, 'location', e.target.value)} placeholder="Remote / City" /></div>
              <div><label className={labelClass}>Tech Stack</label><input type="text" className={inputClass} value={exp.techStack || ''} onChange={(e) => updateArrayItem('experience', index, 'techStack', e.target.value)} placeholder="React, Node.js, MongoDB" /></div>
              <div><label className={labelClass}>Start Date</label><input type="text" className={inputClass} value={exp.startDate || ''} onChange={(e) => updateArrayItem('experience', index, 'startDate', e.target.value)} placeholder="May 2026" /></div>
              <div><label className={labelClass}>End Date</label><input type="text" className={inputClass} value={exp.endDate || ''} onChange={(e) => updateArrayItem('experience', index, 'endDate', e.target.value)} placeholder="Present" /></div>
            </div>
            <div className="mt-3">
              <div className="mb-2 flex items-center justify-between">
                <label className={labelClass}>Bullet Points</label>
                <button type="button" onClick={() => generateBullets('experience', index)} disabled={aiLoading.bullets === `experience-${index}`} className={btnOutline}>
                  {aiLoading.bullets === `experience-${index}` ? 'Generating...' : '✨ AI Bullets'}
                </button>
              </div>
              {(exp.bullets || ['']).map((bullet, bIndex) => (
                <input key={bIndex} type="text" className={`${inputClass} mb-2`} value={bullet} onChange={(e) => updateBullet('experience', index, bIndex, e.target.value)} placeholder={`Bullet point ${bIndex + 1}`} />
              ))}
              <button type="button" onClick={() => addBullet('experience', index)} className="text-xs text-gray-400 hover:text-gray-100">+ Add bullet</button>
            </div>
          </div>
        ))}
      </div>

      <div className={sectionClass}>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-base font-semibold">Projects</h3>
          <button type="button" onClick={() => addArrayItem('projects', emptyProject)} className={btnOutline}>+ Add Project</button>
        </div>
        {(resume.projects || []).map((project, index) => (
          <div key={index} className="mb-4 rounded-md border border-gray-800 p-3">
            <div className="mb-2 flex justify-end">
              <button type="button" onClick={() => removeArrayItem('projects', index)} className={dangerClass}>Remove</button>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div><label className={labelClass}>Project Name</label><input type="text" className={inputClass} value={project.name || ''} onChange={(e) => updateArrayItem('projects', index, 'name', e.target.value)} /></div>
              <div><label className={labelClass}>Tech Stack</label><input type="text" className={inputClass} value={project.techStack || ''} onChange={(e) => updateArrayItem('projects', index, 'techStack', e.target.value)} placeholder="React, Node.js, Express, MongoDB" /></div>
              <div><label className={labelClass}>GitHub URL</label><input type="url" className={inputClass} value={project.github || ''} onChange={(e) => updateArrayItem('projects', index, 'github', e.target.value)} /></div>
              <div><label className={labelClass}>Live Link</label><input type="url" className={inputClass} value={project.live || ''} onChange={(e) => updateArrayItem('projects', index, 'live', e.target.value)} /></div>
              <div><label className={labelClass}>Date</label><input type="text" className={inputClass} value={project.date || ''} onChange={(e) => updateArrayItem('projects', index, 'date', e.target.value)} placeholder="Dec 2025" /></div>
            </div>
            <div className="mt-3">
              <div className="mb-2 flex items-center justify-between">
                <label className={labelClass}>Bullet Points</label>
                <button type="button" onClick={() => generateBullets('projects', index)} disabled={aiLoading.bullets === `projects-${index}`} className={btnOutline}>
                  {aiLoading.bullets === `projects-${index}` ? 'Generating...' : '✨ AI Bullets'}
                </button>
              </div>
              {(project.bullets || ['']).map((bullet, bIndex) => (
                <input key={bIndex} type="text" className={`${inputClass} mb-2`} value={bullet} onChange={(e) => updateBullet('projects', index, bIndex, e.target.value)} placeholder={`Bullet point ${bIndex + 1}`} />
              ))}
              <button type="button" onClick={() => addBullet('projects', index)} className="text-xs text-gray-400 hover:text-gray-100">+ Add bullet</button>
            </div>
          </div>
        ))}
      </div>

      <div className={sectionClass}>
        <h3 className="mb-3 text-base font-semibold">Skills</h3>
        <div className="space-y-3">
          <div>
            <label className={labelClass}>Languages</label>
            <input type="text" className={inputClass} value={resume.skillCategories?.languages || ''} onChange={(e) => updateField('skillCategories', { ...(resume.skillCategories || {}), languages: e.target.value })} placeholder="C++, JavaScript" />
          </div>
          <div>
            <label className={labelClass}>Development</label>
            <input
              type="text"
              className={inputClass}
              value={resume.skillCategories?.development ?? (resume.skills || []).join(', ')}
              onChange={(e) => {
                updateField('skillCategories', { ...(resume.skillCategories || {}), development: e.target.value });
                handleSkillsChange(e.target.value);
              }}
              placeholder="HTML, CSS, JavaScript, ReactJS, MongoDB, ExpressJS, NodeJS"
            />
          </div>
          <div>
            <label className={labelClass}>Coursework</label>
            <input type="text" className={inputClass} value={resume.skillCategories?.coursework || ''} onChange={(e) => updateField('skillCategories', { ...(resume.skillCategories || {}), coursework: e.target.value })} placeholder="OOPS, OS, CN, DBMS" />
          </div>
        </div>
      </div>

      <div className={sectionClass}>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-base font-semibold">Achievements</h3>
          <button type="button" onClick={addAchievement} className={btnOutline}>+ Add Achievement</button>
        </div>
        {(resume.achievements || []).map((achievement, index) => (
          <div key={index} className="mb-2 flex gap-2">
            <input type="text" className={inputClass} value={achievement || ''} onChange={(e) => updateAchievement(index, e.target.value)} placeholder="LeetCode Rating: 1484" />
            <button type="button" onClick={() => removeAchievement(index)} className={dangerClass}>Remove</button>
          </div>
        ))}
      </div>

      <button type="button" onClick={onSave} disabled={saving} className={`${btnClass} w-full`}>
        {saving ? 'Saving...' : 'Save Resume'}
      </button>
    </div>
  );
};

export default ResumeForm;
