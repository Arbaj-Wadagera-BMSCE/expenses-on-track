import React, { useRef, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Eye, EyeOff } from 'lucide-react';

export default function Signup() {
  const emailRef = useRef();
  const passwordRef = useRef();
  const nameRef = useRef();
  const { signup } = useAuth();
  
  // State for error handling, loading, and password visibility
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      setError('');
      setLoading(true);
      await signup(emailRef.current.value, passwordRef.current.value, nameRef.current.value);
      navigate('/'); 
    } catch (err) {
      setError('Failed to create an account: ' + err.message);
    }
    setLoading(false);
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-black">
      <div className="w-full max-w-md bg-zinc-900/50 p-8 rounded-3xl border border-zinc-800">
        <h2 className="text-3xl font-bold text-white mb-2">Create Account</h2>
        <p className="text-gray-400 mb-8">Start tracking your expenses today.</p>
        
        {error && <div className="bg-red-500/10 border border-red-500 text-red-500 p-3 rounded-xl mb-4 text-sm">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Full Name Input - FIXED */}
          <div>
            <label className="block text-gray-400 text-xs uppercase mb-2">Full Name</label>
            <input 
              type="text" 
              ref={nameRef} 
              required 
              className="w-full bg-black border border-zinc-800 text-white p-4 rounded-xl focus:border-green-500 outline-none transition-colors" 
              placeholder="Enter your full name" 
            />
          </div>

          {/* Email Input */}
          <div>
            <label className="block text-gray-400 text-xs uppercase mb-2">Email</label>
            <input 
              type="email" 
              ref={emailRef} 
              required 
              className="w-full bg-black border border-zinc-800 text-white p-4 rounded-xl focus:border-green-500 outline-none transition-colors" 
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
                className="w-full bg-black border border-zinc-800 text-white p-4 rounded-xl focus:border-green-500 outline-none transition-colors pr-12" 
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

          <button disabled={loading} className="w-full bg-green-500 text-black font-bold py-4 rounded-xl mt-4 hover:bg-green-400 transition-colors flex items-center justify-center gap-2">
            Sign Up <ArrowRight size={20} />
          </button>
        </form>

        <div className="mt-6 text-center text-gray-500 text-sm">
          Already have an account? <Link to="/login" className="text-white underline">Log In</Link>
        </div>
      </div>
    </div>
  );
}