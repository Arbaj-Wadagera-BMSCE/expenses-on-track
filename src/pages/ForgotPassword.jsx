import React, { useRef, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

export default function ForgotPassword() {
  const emailRef = useRef();
  const { resetPassword } = useAuth();
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      setMessage('');
      setError('');
      setLoading(true);
      await resetPassword(emailRef.current.value);
      setMessage('Check your inbox for password reset instructions');
    } catch {
      setError('Failed to reset password');
    }
    setLoading(false);
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-black">
      <div className="w-full max-w-md bg-zinc-900/50 p-8 rounded-3xl border border-zinc-800">
        <h2 className="text-2xl font-bold text-white mb-2">Reset Password</h2>
        <p className="text-gray-400 mb-6">Enter your email to get a reset link.</p>
        
        {error && <div className="bg-red-500/10 border border-red-500 text-red-500 p-3 rounded-xl mb-4 text-sm">{error}</div>}
        {message && <div className="bg-green-500/10 border border-green-500 text-green-500 p-3 rounded-xl mb-4 text-sm">{message}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-400 text-xs uppercase mb-2">Email</label>
            <input type="email" ref={emailRef} required className="w-full bg-black border border-zinc-800 text-white p-4 rounded-xl outline-none" placeholder="name@example.com" />
          </div>

          <button disabled={loading} className="w-full bg-zinc-700 text-white font-bold py-4 rounded-xl mt-4 hover:bg-zinc-600 transition-colors">
            Reset Password
          </button>
        </form>

        <div className="mt-6 text-center text-gray-500 text-sm">
          <Link to="/login" className="text-white underline">Back to Login</Link>
        </div>
      </div>
    </div>
  );
}