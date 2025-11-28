import React from 'react';
import { Loader2, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

// --- Button ---
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  isLoading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  isLoading, 
  className = '', 
  disabled,
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center rounded-xl font-bold tracking-wide uppercase transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none transform active:scale-95";
  const sizes = "h-12 px-6 py-3 text-sm";
  
  const variants = {
    primary: "bg-gradient-to-r from-primary to-indigo-600 hover:from-primaryDark hover:to-indigo-700 text-white shadow-lg shadow-primary/30",
    secondary: "bg-white text-slate-700 border-2 border-slate-100 hover:border-primary/30 hover:bg-slate-50 focus:ring-slate-200",
    danger: "bg-gradient-to-r from-red-500 to-rose-600 text-white hover:from-red-600 hover:to-rose-700 shadow-lg shadow-red-500/30",
    ghost: "bg-transparent text-slate-500 hover:text-primary hover:bg-primary/5",
  };

  return (
    <button 
      className={`${baseStyles} ${sizes} ${variants[variant]} ${className}`}
      disabled={isLoading || disabled}
      {...props}
    >
      {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
      {children}
    </button>
  );
};

// --- Input ---
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export const Input: React.FC<InputProps> = ({ label, error, className = '', ...props }) => {
  return (
    <div className="w-full group">
      <label className="block text-sm font-bold text-slate-600 mb-1.5 uppercase tracking-wider text-[11px]">
        {label}
      </label>
      <input
        className={`w-full h-12 px-4 rounded-xl border-2 bg-slate-50 text-slate-900 font-medium placeholder:text-slate-400 focus:outline-none focus:ring-0 focus:border-primary focus:bg-white transition-all ${
          error ? 'border-red-500' : 'border-slate-100 group-hover:border-slate-200'
        } ${className}`}
        {...props}
      />
      {error && <p className="mt-1 text-sm text-red-500 font-medium">{error}</p>}
    </div>
  );
};

// --- Textarea ---
interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
}

export const Textarea: React.FC<TextareaProps> = ({ label, error, className = '', ...props }) => {
  return (
    <div className="w-full group">
      <label className="block text-sm font-bold text-slate-600 mb-1.5 uppercase tracking-wider text-[11px]">
        {label}
      </label>
      <textarea
        className={`w-full p-4 rounded-xl border-2 bg-slate-50 text-slate-900 font-medium placeholder:text-slate-400 focus:outline-none focus:ring-0 focus:border-primary focus:bg-white transition-all ${
          error ? 'border-red-500' : 'border-slate-100 group-hover:border-slate-200'
        } ${className}`}
        {...props}
      />
      {error && <p className="mt-1 text-sm text-red-500 font-medium">{error}</p>}
    </div>
  );
};

// --- Card ---
export const Card: React.FC<{ children: React.ReactNode; className?: string; onClick?: () => void }> = ({ children, className = '', onClick }) => (
  <div onClick={onClick} className={`bg-white rounded-2xl border border-slate-100 shadow-sm p-6 ${onClick ? 'cursor-pointer hover:shadow-xl hover:shadow-primary/5 hover:border-primary/20 hover:-translate-y-0.5 transition-all duration-300' : ''} ${className}`}>
    {children}
  </div>
);

// --- Layout ---
export const Layout: React.FC<{ children: React.ReactNode; title?: string; showBack?: boolean }> = ({ children, title, showBack }) => {
  const { logout } = useAuth();
  
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col max-w-md mx-auto shadow-2xl shadow-slate-200/50 relative overflow-hidden">
      {/* Decorative background blob */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl -z-10 pointer-events-none" />
      
      <header className="bg-white/80 backdrop-blur-md border-b border-slate-100 px-6 py-4 sticky top-0 z-20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {showBack && (
            <Link to={-1 as any} className="p-2 -ml-2 rounded-full text-slate-400 hover:text-primary hover:bg-primary/5 transition-colors">
              <ArrowLeft className="w-6 h-6" />
            </Link>
          )}
          <h1 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-indigo-600 tracking-tight">
            {title || 'FitTrack'}
          </h1>
        </div>
        {!showBack && (
           <button onClick={logout} className="text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-primary transition-colors">
             Sign Out
           </button>
        )}
      </header>
      <main className="flex-1 p-6 overflow-y-auto z-10">
        {children}
      </main>
    </div>
  );
};