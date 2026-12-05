import { useState, useContext, useEffect } from 'react';
import { assets } from '../assets/assets.js';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext.jsx';
import { toast } from 'react-toastify';

const Login = () => {
  const navigate = useNavigate();
  const { api, isLoggedIn, setIsLoggedIn, getUserData } = useContext(AppContext);

  const [state, setState] = useState('Sign Up');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isLoggedIn) {
      navigate('/');
    }
  }, [isLoggedIn, navigate]);

  const handleToggleMode = () => {
    setState((prev) => (prev === 'Sign Up' ? 'Login' : 'Sign Up'));
    setName('');
    setPassword('');
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    if (loading) return;

    setLoading(true);
    try {
      const endpoint = state === 'Sign Up' ? '/api/auth/register' : '/api/auth/login';
      const payload =
        state === 'Sign Up' ? { name, email, password } : { email, password };

      const { data } = await api.post(endpoint, payload);

      if (data.success) {
        setIsLoggedIn(true);
        await getUserData();
        toast.success(
          state === 'Sign Up' ? 'Account created successfully' : 'Login successful'
        );
        navigate('/');
      } else {
        toast.error(data.message);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen px-6 sm:px-0 bg-linear-to-br from-blue-200 to-green-400 relative">
      <img
        src={assets.logo}
        alt="App Logo"
        onClick={() => navigate('/')}
        className="absolute left-5 sm:left-20 top-5 w-28 sm:w-32 cursor-pointer"
      />

      <div className="bg-slate-900 p-10 rounded-lg shadow-lg w-full sm:w-96 text-indigo-300 text-sm">
        <h2 className="text-3xl font-semibold text-white text-center mb-3">
          {state === 'Sign Up' ? 'Create Account' : 'Login'}
        </h2>

        <form onSubmit={onSubmitHandler}>
          {state === 'Sign Up' && (
            <input
              className="mb-4 w-full px-5 py-2.5 rounded-full bg-[#333A5C] text-white placeholder-indigo-300/70 outline-none focus:ring-2 focus:ring-indigo-500"
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          )}

          <input
            className="mb-4 w-full px-5 py-2.5 rounded-full bg-[#333A5C] text-white placeholder-indigo-300/70 outline-none focus:ring-2 focus:ring-indigo-500"
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            className="mb-4 w-full px-5 py-2.5 rounded-full bg-[#333A5C] text-white placeholder-indigo-300/70 outline-none focus:ring-2 focus:ring-indigo-500"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 rounded-full bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold transition"
          >
            {loading ? 'Please wait...' : state}
          </button>
        </form>

        <p
          onClick={() => navigate('/reset-password')}
          className="text-center mt-3 cursor-pointer text-indigo-400 hover:underline"
        >
          Forgot Password?
        </p>

        <p className="text-center mt-4">
          {state === 'Sign Up'
            ? 'Already have an account?'
            : "Don't have an account?"}
          <span
            className="text-blue-500 hover:underline cursor-pointer ml-1"
            onClick={handleToggleMode}
          >
            {state === 'Sign Up' ? 'Login here' : 'Sign up'}
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;