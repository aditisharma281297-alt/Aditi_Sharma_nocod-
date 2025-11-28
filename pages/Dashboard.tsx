import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { storageService } from '../services/storage';
import { Workout } from '../types';
import { Layout, Button, Card } from '../components/Shared';
import { Plus, Calendar, ChevronRight, Dumbbell, Trophy } from 'lucide-react';

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWorkouts = async () => {
      if (user) {
        try {
          const data = await storageService.getWorkouts(user.id);
          setWorkouts(data);
        } catch (error) {
          console.error("Failed to load workouts", error);
        } finally {
          setLoading(false);
        }
      }
    };
    fetchWorkouts();
  }, [user]);

  // Generate a consistent color based on the first letter of the exercise
  const getExerciseColor = (name: string) => {
    const colors = [
      'bg-blue-500', 'bg-violet-500', 'bg-emerald-500', 
      'bg-rose-500', 'bg-amber-500', 'bg-cyan-500'
    ];
    const index = name.charCodeAt(0) % colors.length;
    return colors[index];
  };

  return (
    <Layout title={`Hi, ${user?.name.split(' ')[0] || 'Athlete'}`}>
      <div className="space-y-6 pb-24">
        
        {/* Welcome / Stats Banner */}
        <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-2xl p-6 text-white shadow-xl shadow-slate-900/10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl -mr-10 -mt-10"></div>
          <div className="relative z-10 flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">Total Workouts</p>
              <h2 className="text-4xl font-black font-display text-white">{workouts.length}</h2>
            </div>
            <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center backdrop-blur-sm">
              <Trophy className="w-6 h-6 text-yellow-400" />
            </div>
          </div>
        </div>

        {/* Empty State */}
        {!loading && workouts.length === 0 && (
          <div className="text-center py-16 px-6 rounded-3xl bg-white border-2 border-dashed border-slate-200">
            <div className="w-20 h-20 bg-primary/5 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
              <Dumbbell className="w-10 h-10 text-primary" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Time to Grind!</h3>
            <p className="text-slate-500 mb-8 max-w-xs mx-auto">You haven't logged any workouts yet. Let's get that first session in.</p>
            <Button onClick={() => navigate('/add-workout')}>
              Log First Workout
            </Button>
          </div>
        )}

        {/* Workout List */}
        {workouts.length > 0 && (
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest pl-2">Recent History</h3>
            {workouts.map((workout) => (
              <Card 
                key={workout.id} 
                onClick={() => navigate(`/workout/${workout.id}`)}
                className="group relative overflow-hidden border-l-0"
              >
                {/* Colored Strip */}
                <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${getExerciseColor(workout.exercise)}`}></div>
                
                <div className="flex items-center justify-between pl-2">
                  <div className="flex-1">
                    <h3 className="font-bold text-lg text-slate-900 group-hover:text-primary transition-colors">
                      {workout.exercise}
                    </h3>
                    <div className="flex items-center gap-3 mt-2">
                      <div className="px-2 py-1 bg-slate-100 rounded-md text-xs font-bold text-slate-600 uppercase">
                        {workout.sets} Sets
                      </div>
                      <div className="text-sm font-medium text-slate-500">
                        {workout.reps} Reps <span className="text-slate-300 mx-1">•</span> {workout.weight}kg
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-col items-end gap-3">
                     <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide bg-slate-50 px-2 py-1 rounded-full border border-slate-100">
                        {new Date(workout.created_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                     </span>
                     <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-primary transition-colors" />
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {loading && (
           <div className="space-y-4">
             {[1,2,3].map(i => (
               <div key={i} className="h-28 bg-white rounded-2xl animate-pulse shadow-sm"></div>
             ))}
           </div>
        )}
      </div>

      {/* Floating Action Button */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 flex justify-center z-30">
        <button
          onClick={() => navigate('/add-workout')}
          className="shadow-2xl shadow-primary/40 bg-gradient-to-r from-primary to-indigo-600 hover:from-primaryDark hover:to-indigo-700 text-white rounded-full p-4 pr-6 pl-5 flex items-center gap-2 transition-all hover:scale-105 active:scale-95 border-4 border-slate-50"
        >
          <Plus className="w-7 h-7" />
          <span className="font-bold text-lg tracking-tight">Log Workout</span>
        </button>
      </div>
    </Layout>
  );
};

export default Dashboard;