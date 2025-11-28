import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { storageService } from '../services/storage';
import { getWorkoutTip } from '../services/gemini';
import { Workout } from '../types';
import { Layout, Button, Card } from '../components/Shared';
import { Calendar, Trash2, Edit2, Sparkles, Activity } from 'lucide-react';

const WorkoutDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [workout, setWorkout] = useState<Workout | null>(null);
  const [loading, setLoading] = useState(true);
  const [aiTip, setAiTip] = useState<string | null>(null);
  const [loadingAi, setLoadingAi] = useState(false);

  useEffect(() => {
    if (id) {
      storageService.getWorkout(id).then(w => {
        setWorkout(w);
        setLoading(false);
      });
    }
  }, [id]);

  const handleDelete = async () => {
    if (!id || !window.confirm('Are you sure you want to delete this workout?')) return;
    await storageService.deleteWorkout(id);
    navigate('/dashboard');
  };

  const handleGetAiTip = async () => {
    if (!workout) return;
    setLoadingAi(true);
    const tip = await getWorkoutTip(workout);
    setAiTip(tip);
    setLoadingAi(false);
  };

  if (loading) return <Layout showBack title="Loading..."><div className="p-8 text-center text-slate-500 font-medium">Loading details...</div></Layout>;
  if (!workout) return <Layout showBack title="Error"><div className="p-8 text-center text-red-500 font-bold">Workout not found</div></Layout>;

  return (
    <Layout showBack title="Session Details">
      <div className="space-y-6">
        
        {/* Header Card */}
        <div className="bg-white rounded-3xl p-6 shadow-xl shadow-slate-200/50 border border-slate-100">
          <div className="flex justify-between items-start mb-6">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-bold uppercase tracking-wide mb-3">
                <Calendar className="w-3 h-3" />
                {new Date(workout.created_at).toLocaleString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}
              </div>
              <h2 className="text-3xl font-black text-slate-900 leading-tight">{workout.exercise}</h2>
            </div>
            <div className="p-3 bg-primary/10 rounded-2xl text-primary">
              <Activity className="w-6 h-6" />
            </div>
          </div>
          
          {/* Stats HUD */}
          <div className="grid grid-cols-3 gap-3">
            <div className="text-center p-4 bg-slate-50 rounded-2xl border border-slate-100 group hover:border-primary/30 transition-colors">
              <div className="text-3xl font-black text-slate-900 group-hover:text-primary transition-colors font-display">{workout.sets}</div>
              <div className="text-[10px] text-slate-400 uppercase font-bold tracking-widest mt-1">Sets</div>
            </div>
            <div className="text-center p-4 bg-slate-50 rounded-2xl border border-slate-100 group hover:border-primary/30 transition-colors">
              <div className="text-3xl font-black text-slate-900 group-hover:text-primary transition-colors font-display">{workout.reps}</div>
              <div className="text-[10px] text-slate-400 uppercase font-bold tracking-widest mt-1">Reps</div>
            </div>
            <div className="text-center p-4 bg-slate-50 rounded-2xl border border-slate-100 group hover:border-primary/30 transition-colors">
              <div className="text-3xl font-black text-slate-900 group-hover:text-primary transition-colors font-display">{workout.weight}</div>
              <div className="text-[10px] text-slate-400 uppercase font-bold tracking-widest mt-1">KG</div>
            </div>
          </div>
        </div>

        {/* Notes Section */}
        {workout.notes && (
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm relative overflow-hidden">
             <div className="absolute top-0 left-0 w-1 h-full bg-amber-400"></div>
            <h3 className="font-bold text-slate-900 mb-2 uppercase text-xs tracking-wider">Session Notes</h3>
            <p className="text-slate-600 italic font-medium">"{workout.notes}"</p>
          </div>
        )}

        {/* AI Coach Section */}
        <div className="bg-gradient-to-br from-indigo-600 to-violet-700 p-6 rounded-3xl text-white shadow-xl shadow-indigo-500/30 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-3xl -mr-10 -mt-10"></div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-4">
               <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                 <Sparkles className="w-5 h-5 text-yellow-300" />
               </div>
               <h3 className="font-bold text-lg">AI Coach Insight</h3>
            </div>
            
            {aiTip ? (
              <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/10">
                 <p className="text-indigo-50 leading-relaxed font-medium">"{aiTip}"</p>
              </div>
            ) : (
              <div className="space-y-4">
                <p className="text-indigo-100 text-sm font-medium opacity-90">
                  Tap below to analyze this set. I'll give you tips on volume, progression, or form cues based on your numbers.
                </p>
                <Button 
                  onClick={handleGetAiTip} 
                  isLoading={loadingAi}
                  className="bg-white text-indigo-700 hover:bg-indigo-50 w-full border-none shadow-lg"
                >
                  Analyze Performance
                </Button>
              </div>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-4 pt-4">
          <Button 
            variant="secondary" 
            className="flex-1"
            onClick={() => navigate(`/edit-workout/${id}`)}
          >
            <Edit2 className="w-4 h-4 mr-2" />
            Edit
          </Button>
          <Button 
            variant="danger" 
            className="flex-1"
            onClick={handleDelete}
          >
            <Trash2 className="w-4 h-4 mr-2" />
            Delete
          </Button>
        </div>
      </div>
    </Layout>
  );
};

export default WorkoutDetails;