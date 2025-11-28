import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { storageService } from '../services/storage';
import { Layout, Input, Textarea, Button } from '../components/Shared';
import { Save, Dumbbell } from 'lucide-react';

const WorkoutEditor: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const isEditing = !!id;

  const [formData, setFormData] = useState({
    exercise: '',
    sets: 3,
    reps: 10,
    weight: 0,
    notes: '',
  });
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(isEditing);

  useEffect(() => {
    if (isEditing && id) {
      storageService.getWorkout(id).then(workout => {
        if (workout) {
          setFormData({
            exercise: workout.exercise,
            sets: workout.sets,
            reps: workout.reps,
            weight: workout.weight,
            notes: workout.notes || '',
          });
        }
        setFetching(false);
      });
    }
  }, [id, isEditing]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    
    setLoading(true);
    try {
      if (isEditing && id) {
        await storageService.updateWorkout(id, formData);
      } else {
        await storageService.createWorkout({
          ...formData,
          user_id: user.id,
        });
      }
      navigate('/dashboard');
    } catch (error) {
      console.error(error);
      alert('Failed to save workout');
    } finally {
      setLoading(false);
    }
  };

  if (fetching) return <Layout showBack title="Loading..."><div className="p-8 text-center text-slate-500">Loading workout data...</div></Layout>;

  return (
    <Layout showBack title={isEditing ? 'Edit Session' : 'New Session'}>
      <form onSubmit={handleSubmit} className="space-y-6 max-w-lg mx-auto bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
        
        {/* Header Icon */}
        <div className="flex items-center gap-3 mb-2">
           <div className="p-3 bg-slate-100 rounded-xl">
             <Dumbbell className="w-6 h-6 text-slate-700" />
           </div>
           <div>
             <h3 className="font-bold text-slate-900 text-lg">Workout Details</h3>
             <p className="text-slate-500 text-xs font-medium">Track your progress for this exercise</p>
           </div>
        </div>

        <div className="h-px bg-slate-100 w-full mb-6"></div>

        <Input
          label="Exercise Name"
          value={formData.exercise}
          onChange={e => setFormData({...formData, exercise: e.target.value})}
          placeholder="e.g. Bench Press"
          required
        />

        <div className="grid grid-cols-3 gap-4">
          <Input
            label="Sets"
            type="number"
            value={formData.sets}
            onChange={e => setFormData({...formData, sets: parseInt(e.target.value) || 0})}
            min={1}
            required
            className="text-center font-bold text-lg"
          />
          <Input
            label="Reps"
            type="number"
            value={formData.reps}
            onChange={e => setFormData({...formData, reps: parseInt(e.target.value) || 0})}
            min={1}
            required
            className="text-center font-bold text-lg"
          />
          <Input
            label="Weight (kg)"
            type="number"
            value={formData.weight}
            onChange={e => setFormData({...formData, weight: parseFloat(e.target.value) || 0})}
            min={0}
            step={0.5}
            required
            className="text-center font-bold text-lg"
          />
        </div>

        <Textarea
          label="Notes (Optional)"
          value={formData.notes}
          onChange={e => setFormData({...formData, notes: e.target.value})}
          placeholder="How was your form? Any pain or PRs?"
          rows={3}
        />

        <div className="pt-4">
          <Button type="submit" className="w-full h-14 text-lg shadow-xl shadow-primary/20" isLoading={loading}>
            <Save className="w-5 h-5 mr-2" />
            {isEditing ? 'Update Workout' : 'Save Workout'}
          </Button>
        </div>
      </form>
    </Layout>
  );
};

export default WorkoutEditor;