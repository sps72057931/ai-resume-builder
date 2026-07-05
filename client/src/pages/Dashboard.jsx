import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API from '../api/axios';

const Dashboard = () => {
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const navigate = useNavigate();

  // Fetch all resumes for logged-in user
  useEffect(() => {
    const fetchResumes = async () => {
      try {
        const { data } = await API.get('/resumes');
        setResumes(data);
      } catch (error) {
        console.error('Failed to fetch resumes:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchResumes();
  }, []);

  // Create a new blank resume
  const handleCreate = async () => {
    setCreating(true);
    try {
      const { data } = await API.post('/resumes', { title: 'Untitled Resume' });
      navigate(`/resume/${data._id}`);
    } catch (error) {
      alert('Failed to create resume');
    } finally {
      setCreating(false);
    }
  };

  // Delete a resume
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this resume?')) return;

    try {
      await API.delete(`/resumes/${id}`);
      setResumes((prev) => prev.filter((r) => r._id !== id));
    } catch (error) {
      alert('Failed to delete resume');
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-gray-500 dark:text-slate-500">Loading resumes...</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">My Resumes</h1>
          <p className="mt-1 text-sm text-gray-600 dark:text-slate-400">Create and manage your resumes</p>
        </div>
        <button
          onClick={handleCreate}
          disabled={creating}
          className="rounded-md bg-gray-900 px-4 py-2 text-sm text-white hover:bg-gray-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200 disabled:opacity-50"
        >
          {creating ? 'Creating...' : '+ New Resume'}
        </button>
      </div>

      {resumes.length === 0 ? (
        <div className="rounded-lg border border-dashed border-gray-300 dark:border-slate-700 bg-white p-12 text-center dark:border-slate-700 dark:bg-slate-900/50">
          <p className="text-gray-500 dark:text-slate-500">No resumes yet. Create your first one!</p>
          <button
            onClick={handleCreate}
            disabled={creating}
            className="mt-4 rounded-md bg-gray-900 px-4 py-2 text-sm text-white hover:bg-gray-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
          >
            Create Resume
          </button>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {resumes.map((resume) => (
            <div
              key={resume._id}
              className="rounded-lg border border-gray-200 dark:border-slate-800 bg-white p-4 transition hover:shadow-md dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-slate-700"
            >
              <h3 className="font-semibold text-gray-900 dark:text-white">{resume.title}</h3>
              <p className="mt-1 text-xs text-gray-500 dark:text-slate-500">
                Updated {new Date(resume.updatedAt).toLocaleDateString()}
              </p>
              <div className="mt-4 flex gap-2">
                <Link
                  to={`/resume/${resume._id}`}
                  className="flex-1 rounded-md bg-gray-900 py-1.5 text-center text-sm text-white hover:bg-gray-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
                >
                  Edit
                </Link>
                <button
                  onClick={() => handleDelete(resume._id)}
                  className="rounded-md border border-red-200 dark:border-red-900/60 px-3 py-1.5 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 dark:bg-red-950/40"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
