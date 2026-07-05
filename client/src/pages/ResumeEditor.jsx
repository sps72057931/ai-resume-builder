import { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import html2pdf from 'html2pdf.js';
import API from '../api/axios';
import ResumeForm from '../components/ResumeForm';
import ResumePreview from '../components/ResumePreview';

// Default empty resume structure
const emptyResume = {
  title: 'Untitled Resume',
  personalInfo: {
    fullName: '',
    email: '',
    phone: '',
    location: '',
    linkedin: '',
    github: '',
    portfolio: '',
    targetRole: '',
  },
  education: [],
  experience: [],
  projects: [],
  skills: [],
  skillCategories: { languages: '', development: '', coursework: '' },
  achievements: [],
};


const normalizeResume = (data = {}) => ({
  ...emptyResume,
  ...data,
  personalInfo: { ...emptyResume.personalInfo, ...(data.personalInfo || {}) },
  education: data.education || [],
  experience: data.experience || [],
  projects: data.projects || [],
  skills: data.skills || [],
  skillCategories: { ...emptyResume.skillCategories, ...(data.skillCategories || {}) },
  achievements: data.achievements || [],
});

const ResumeEditor = () => {
  const { id } = useParams();
  const [resume, setResume] = useState(emptyResume);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const previewRef = useRef(null);

  // Fetch resume data on load
  useEffect(() => {
    const fetchResume = async () => {
      try {
        const { data } = await API.get(`/resumes/${id}`);
        setResume(normalizeResume(data));
      } catch (error) {
        alert('Failed to load resume');
      } finally {
        setLoading(false);
      }
    };
    fetchResume();
  }, [id]);

  // Save resume to backend
  const handleSave = async () => {
    setSaving(true);
    try {
      const { data } = await API.put(`/resumes/${id}`, resume);
      setResume(normalizeResume(data));
      alert('Resume saved successfully!');
    } catch (error) {
      alert('Failed to save resume');
    } finally {
      setSaving(false);
    }
  };

  // Download resume as PDF using html2pdf.js
  const handleDownloadPDF = () => {
    const element = previewRef.current;
    if (!element) return;

    const options = {
      margin: 0,
      filename: `${resume.title || 'resume'}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
    };

    html2pdf().set(options).from(element).save();
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-gray-500 dark:text-slate-500">Loading resume...</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      {/* Top bar with actions */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link to="/dashboard" className="text-sm text-gray-600 dark:text-slate-400 hover:text-gray-900 dark:hover:text-white dark:text-white">
            ← Back to Dashboard
          </Link>
          <h1 className="mt-1 text-xl font-bold">{resume.title}</h1>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setShowPreview(!showPreview)}
            className="rounded-md border border-gray-300 dark:border-slate-700 px-3 py-1.5 text-sm hover:bg-gray-50 dark:bg-slate-900 dark:hover:bg-slate-800 lg:hidden"
          >
            {showPreview ? 'Show Form' : 'Show Preview'}
          </button>
          <button
            onClick={handleDownloadPDF}
            className="rounded-md border border-gray-300 dark:border-slate-700 px-3 py-1.5 text-sm hover:bg-gray-50 dark:bg-slate-900 dark:hover:bg-slate-800"
          >
            Download PDF
          </button>
        </div>
      </div>

      {/* Split layout: Form on left, Preview on right */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Form - hidden on mobile when preview is shown */}
        <div className={`${showPreview ? 'hidden lg:block' : 'block'}`}>
          <ResumeForm
            resume={resume}
            setResume={setResume}
            onSave={handleSave}
            saving={saving}
          />
        </div>

        {/* Live Preview - hidden on mobile when form is shown */}
        <div className={`${showPreview ? 'block' : 'hidden lg:block'}`}>
          <div className="sticky top-4">
            <p className="mb-2 text-sm font-medium text-gray-600 dark:text-slate-400">Live Preview</p>
            <div className="overflow-auto rounded-lg border border-gray-200 dark:border-slate-800 bg-gray-50 dark:bg-slate-900 p-2">
              <ResumePreview resume={resume} previewRef={previewRef} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumeEditor;
