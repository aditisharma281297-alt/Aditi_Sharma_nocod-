import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Dumbbell, Activity, TrendingUp, ChevronRight } from 'lucide-react';
import { Button } from '../components/Shared';

const Landing: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-900 relative overflow-hidden flex flex-col">
      {/* Background Gradients */}
      <div className="absolute top-[-20%] left-[-20%] w-[80%] h-[60%] bg-primary/30 rounded-full blur-[100px]" />
      <div className="absolute bottom-[-20%] right-[-20%] w-[80%] h-[60%] bg-secondary/20 rounded-full blur-[100px]" />

      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center max-w-md mx-auto w-full relative z-10">
        <div className="w-24 h-24 bg-gradient-to-br from-primary to-indigo-600 rounded-3xl shadow-2xl shadow-primary/40 flex items-center justify-center mb-10 transform -rotate-6 hover:rotate-0 transition-transform duration-500">
          <Dumbbell className="w-12 h-12 text-white" />
        </div>
        
        <h1 className="text-5xl font-black text-white mb-6 tracking-tight leading-tight">
          Level Up <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-purple-400 to-secondary">Your Fitness</span>
        </h1>
        <p className="text-lg text-slate-300 mb-12 leading-relaxed font-light">
          Track workouts, crush goals, and get AI insights. <br/>Simple, powerful, and built for you.
        </p>

        <div className="grid grid-cols-3 gap-4 w-full mb-12">
           <div className="flex flex-col items-center gap-3 p-4 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10">
              <Activity className="w-6 h-6 text-secondary" />
              <span className="text-xs font-bold text-slate-300 uppercase tracking-wide">Log</span>
           </div>
           <div className="flex flex-col items-center gap-3 p-4 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10">
              <TrendingUp className="w-6 h-6 text-primary" />
              <span className="text-xs font-bold text-slate-300 uppercase tracking-wide">Track</span>
           </div>
           <div className="flex flex-col items-center gap-3 p-4 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10">
              <Dumbbell className="w-6 h-6 text-pink-500" />
              <span className="text-xs font-bold text-slate-300 uppercase tracking-wide">Grow</span>
           </div>
        </div>

        <div className="flex flex-col gap-4 w-full">
          <button 
            onClick={() => navigate('/auth?mode=signup')} 
            className="w-full h-14 bg-white text-slate-900 rounded-xl font-black uppercase tracking-wide text-lg hover:bg-slate-100 hover:scale-[1.02] transition-all shadow-xl shadow-white/10 flex items-center justify-center gap-2 group"
          >
            Get Started
            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <button 
            onClick={() => navigate('/auth?mode=login')} 
            className="w-full h-14 bg-transparent border-2 border-white/20 text-white rounded-xl font-bold uppercase tracking-wide text-sm hover:bg-white/10 transition-colors"
          >
            I already have an account
          </button>
        </div>
      </div>
      
      <footer className="p-6 text-center text-slate-500 text-xs font-medium uppercase tracking-widest relative z-10">
        © 2024 FitTrack App
      </footer>
    </div>
  );
};

export default Landing;