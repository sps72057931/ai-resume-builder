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
        <p className="text-gray-400">Loading resumes...</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-100">My Resumes</h1>
          <p className="mt-1 text-sm text-gray-400">Create and manage your resumes</p>
        </div>
        <button
          onClick={handleCreate}
          disabled={creating}
          className="rounded-md bg-gray-100 px-4 py-2 text-sm text-gray-900 hover:bg-white disabled:opacity-50"
        >
          {creating ? 'Creating...' : '+ New Resume'}
        </button>
      </div>

      {resumes.length === 0 ? (
        <div className="rounded-lg border border-dashed border-gray-700 bg-gray-900 p-12 text-center">
          <p className="text-gray-400">No resumes yet. Create your first one!</p>
          <button
            onClick={handleCreate}
            disabled={creating}
            className="mt-4 rounded-md bg-gray-100 px-4 py-2 text-sm text-gray-900 hover:bg-white"
          >
            Create Resume
          </button>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {resumes.map((resume) => (
            <div
              key={resume._id}
              className="rounded-lg border border-gray-800 bg-gray-900 p-4 transition hover:shadow-md hover:shadow-black/30"
            >
              <h3 className="font-semibold text-gray-100">{resume.title}</h3>
              <p className="mt-1 text-xs text-gray-400">
                Updated {new Date(resume.updatedAt).toLocaleDateString()}
              </p>
              <div className="mt-4 flex gap-2">
                <Link
                  to={`/resume/${resume._id}`}
                  className="flex-1 rounded-md bg-gray-100 py-1.5 text-center text-sm text-gray-900 hover:bg-white"
                >
                  Edit
                </Link>
                <button
                  onClick={() => handleDelete(resume._id)}
                  className="rounded-md border border-red-900 px-3 py-1.5 text-sm text-red-400 hover:bg-red-950"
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
