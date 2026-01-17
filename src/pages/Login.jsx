import React, { useRef, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';

export default function Login() {
  const emailRef = useRef();
  const passwordRef = useRef();
  const { login } = useAuth();
  
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      setError('');
      setLoading(true);
      await login(emailRef.current.value, passwordRef.current.value);
      navigate('/');
    } catch (err) {
      setError('Failed to log in. Check your email and password.');
    }
    setLoading(false);
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-black">
      <div className="w-full max-w-md bg-zinc-900/50 p-8 rounded-3xl border border-zinc-800">
        <h2 className="text-3xl font-bold text-white mb-2">Welcome Back</h2>
        <p className="text-gray-400 mb-8">Login to manage your expenses.</p>
        
        {error && <div className="bg-red-500/10 border border-red-500 text-red-500 p-3 rounded-xl mb-4 text-sm">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-400 text-xs uppercase mb-2">Email</label>
            <input 
              type="email" 
              ref={emailRef} 
              required 
              className="w-full bg-black border border-zinc-800 text-white p-4 rounded-xl focus:border-white outline-none transition-colors" 
              placeholder="name@example.com" 
            />
          </div>

          {/* Password Input with Eye Icon */}
          <div>
            <label className="block text-gray-400 text-xs uppercase mb-2">Password</label>
            <div className="relative">
              <input 
                type={showPassword ? "text" : "password"} 
                ref={passwordRef} 
                required 
                className="w-full bg-black border border-zinc-800 text-white p-4 rounded-xl focus:border-white outline-none transition-colors pr-12" 
                placeholder="••••••" 
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <div className="flex justify-end">
            <Link to="/forgot-password" className="text-xs text-gray-500 hover:text-white">Forgot Password?</Link>
          </div>

          <button disabled={loading} className="w-full bg-white text-black font-bold py-4 rounded-xl mt-2 hover:bg-gray-200 transition-colors">
            Log In
          </button>
        </form>

        <div className="mt-6 text-center text-gray-500 text-sm">
          Need an account? <Link to="/signup" className="text-white underline">Sign Up</Link>
        </div>
      </div>
    </div>
  );
}