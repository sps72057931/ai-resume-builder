import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="border-b border-gray-800 bg-gray-900/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
        <Link to={user ? '/dashboard' : '/login'} className="text-xl font-semibold text-gray-100">
          AI Resume Builder
        </Link>

        <div className="flex items-center gap-3">
          {user ? (
            <>
              <span className="hidden text-sm text-gray-400 sm:block">Hi, {user.name}</span>
              <Link
                to="/dashboard"
                className="rounded-md border border-gray-700 px-3 py-1.5 text-sm text-gray-100 hover:bg-gray-800"
              >
                Dashboard
              </Link>
              <button
                onClick={handleLogout}
                className="rounded-md bg-gray-100 px-3 py-1.5 text-sm text-gray-900 hover:bg-white"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-sm text-gray-400 hover:text-gray-100">
                Login
              </Link>
              <Link
                to="/register"
                className="rounded-md bg-gray-100 px-3 py-1.5 text-sm text-gray-900 hover:bg-white"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
