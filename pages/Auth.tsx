import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { storageService } from '../services/storage';
import { Button, Input } from '../components/Shared';
import { Dumbbell, ArrowLeft } from 'lucide-react';

const Auth: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { login } = useAuth();
  
  const initialMode = searchParams.get('mode') === 'signup' ? 'signup' : 'login';
  const [mode, setMode] = useState<'login' | 'signup' | 'forgot'>(initialMode);
  
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  // Reset form when mode changes
  useEffect(() => {
    setError('');
    setPassword('');
  }, [mode]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      if (mode === 'signup') {
        if (!name) throw new Error('Name is required');
        const user = await storageService.signUp(name, email, password);
        login(user);
        navigate('/dashboard');
      } else if (mode === 'login') {
        const user = await storageService.login(email, password);
        login(user);
        navigate('/dashboard');
      } else {
        // Forgot password simulation
        await new Promise(r => setTimeout(r, 1000));
        alert('Password reset link sent (simulated)');
        setMode('login');
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col relative">
       {/* Top gradient banner */}
       <div className="h-64 bg-gradient-to-br from-primary to-indigo-800 absolute top-0 left-0 right-0 z-0">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
       </div>

       <div className="flex-1 flex flex-col justify-center px-6 py-12 lg:px-8 max-w-md mx-auto w-full relative z-10">
        <div className="bg-white px-8 py-10 rounded-3xl shadow-2xl shadow-indigo-900/10">
          <div className="sm:mx-auto sm:w-full sm:max-w-sm mb-8 text-center">
            <Link to="/" className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary to-indigo-600 rounded-2xl mb-6 shadow-lg shadow-primary/30 transform hover:scale-110 transition-transform">
               <Dumbbell className="h-8 w-8 text-white" />
            </Link>
            <h2 className="text-3xl font-black tracking-tight text-slate-900">
              {mode === 'login' && 'Welcome Back'}
              {mode === 'signup' && 'Join the Club'}
              {mode === 'forgot' && 'Reset Password'}
            </h2>
            <p className="mt-2 text-sm font-medium text-slate-500">
              {mode === 'login' && 'Let\'s crush today\'s workout.'}
              {mode === 'signup' && 'Your fitness journey starts here.'}
              {mode === 'forgot' && 'Don\'t sweat it, we got you.'}
            </p>
          </div>

          <form className="space-y-5" onSubmit={handleSubmit}>
            {mode === 'signup' && (
              <Input
                label="Full Name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="John Doe"
              />
            )}

            <Input
              label="Email address"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
            />

            {mode !== 'forgot' && (
               <div className="space-y-1">
                  <Input
                    label="Password"
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                  />
                  {mode === 'login' && (
                    <div className="flex justify-end pt-1">
                      <button
                        type="button"
                        onClick={() => setMode('forgot')}
                        className="text-xs font-bold uppercase tracking-wide text-primary hover:text-indigo-600"
                      >
                        Forgot password?
                      </button>
                    </div>
                  )}
               </div>
            )}

            {error && (
              <div className="p-4 rounded-xl bg-red-50 text-red-600 text-sm font-bold border border-red-100 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-red-500"></span>
                {error}
              </div>
            )}

            <Button type="submit" className="w-full mt-2" isLoading={isLoading}>
              {mode === 'login' && 'Sign In'}
              {mode === 'signup' && 'Create Account'}
              {mode === 'forgot' && 'Send Reset Link'}
            </Button>
          </form>

          <div className="mt-8 pt-6 border-t border-slate-100 text-center">
             <p className="text-sm text-slate-500 font-medium">
               {mode === 'login' ? "New here? " : "Already have an account? "}
               <button
                 onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}
                 className="font-bold text-primary hover:text-indigo-600 ml-1"
               >
                 {mode === 'login' ? 'Create Account' : 'Sign In'}
               </button>
             </p>
             
             {mode === 'forgot' && (
                <p className="mt-4 text-center">
                 <button onClick={() => setMode('login')} className="text-sm font-bold text-slate-400 hover:text-slate-600">
                   ← Back to Login
                 </button>
                </p>
             )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;