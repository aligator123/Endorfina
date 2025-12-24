
import React from 'react';
import { UserRole, Workout, Exercise } from '../types';
// Add missing Dumbbell icon to the lucide-react imports.
import { Plus, Trash2, Edit2, PlayCircle, Info, BrainCircuit, Dumbbell } from 'lucide-react';
import { getWorkoutSuggestion } from '../services/geminiService';

interface WorkoutManagerProps {
  role: UserRole;
  workouts: Workout[];
  onAddWorkout: (workout: Workout) => void;
  onDeleteWorkout: (id: string) => void;
}

const WorkoutManager: React.FC<WorkoutManagerProps> = ({ role, workouts, onAddWorkout, onDeleteWorkout }) => {
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [isAiLoading, setIsAiLoading] = React.useState(false);
  const [newWorkout, setNewWorkout] = React.useState<Partial<Workout>>({
    title: '',
    day: 'Segunda-feira',
    exercises: []
  });

  const isTeacher = role === UserRole.TEACHER;

  const handleAiSuggest = async () => {
    setIsAiLoading(true);
    const suggestion = await getWorkoutSuggestion('Hipertrofia de Membros Superiores', 'Intermediário');
    if (suggestion) {
      setNewWorkout({
        ...newWorkout,
        title: suggestion.title,
        exercises: suggestion.exercises.map((ex: any, idx: number) => ({
          id: Math.random().toString(36).substr(2, 9),
          ...ex
        }))
      });
    }
    setIsAiLoading(false);
  };

  const handleSave = () => {
    if (newWorkout.title) {
      onAddWorkout({
        id: Math.random().toString(36).substr(2, 9),
        title: newWorkout.title as string,
        day: newWorkout.day as string,
        exercises: newWorkout.exercises as Exercise[]
      });
      setIsModalOpen(false);
      setNewWorkout({ title: '', day: 'Segunda-feira', exercises: [] });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-bold text-slate-900">Programas de Treino</h3>
          <p className="text-slate-500 text-sm">Gerencie e visualize as rotinas semanais.</p>
        </div>
        {isTeacher && (
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-indigo-600 text-white px-4 py-2 rounded-xl flex items-center gap-2 hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 font-medium text-sm"
          >
            <Plus size={18} /> Novo Treino
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {workouts.map((workout) => (
          <div key={workout.id} className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div>
                <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-1 rounded-full uppercase tracking-wider mb-2 inline-block">
                  {workout.day}
                </span>
                <h4 className="text-lg font-bold text-slate-900">{workout.title}</h4>
              </div>
              <div className="flex gap-2">
                {!isTeacher ? (
                  <button className="p-2 text-indigo-600 bg-indigo-50 rounded-lg hover:bg-indigo-100 transition-colors">
                    <PlayCircle size={20} />
                  </button>
                ) : (
                  <>
                    <button className="p-2 text-slate-400 hover:text-slate-600"><Edit2 size={18} /></button>
                    <button 
                      onClick={() => onDeleteWorkout(workout.id)}
                      className="p-2 text-slate-400 hover:text-red-600"
                    >
                      <Trash2 size={18} />
                    </button>
                  </>
                )}
              </div>
            </div>

            <div className="space-y-3">
              {workout.exercises.map((ex) => (
                <div key={ex.id} className="flex items-center justify-between py-2 border-b border-slate-50 last:border-0">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center text-xs font-bold text-slate-600 shrink-0">
                      {ex.sets}x
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-700">{ex.name}</p>
                      <p className="text-xs text-slate-500">{ex.reps} • Descanso: {ex.rest}</p>
                    </div>
                  </div>
                  <Info size={16} className="text-slate-300" />
                </div>
              ))}
            </div>
            
            <button className="w-full mt-6 py-3 border border-slate-100 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors flex items-center justify-center gap-2">
               Ver Detalhes do Treino
            </button>
          </div>
        ))}

        {workouts.length === 0 && (
          <div className="col-span-full py-12 flex flex-col items-center justify-center text-slate-400 border-2 border-dashed border-slate-200 rounded-3xl">
            <Dumbbell size={48} className="mb-4 opacity-20" />
            <p className="font-medium">Nenhum treino programado ainda.</p>
          </div>
        )}
      </div>

      {/* Add Workout Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white rounded-3xl w-full max-w-xl max-h-[90vh] overflow-y-auto p-8 shadow-2xl">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-2xl font-bold text-slate-900">Configurar Novo Treino</h3>
                <p className="text-slate-500">Defina o plano de exercícios para este programa.</p>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="p-2 text-slate-400 hover:text-slate-900">
                <Trash2 size={24} />
              </button>
            </div>

            <div className="space-y-6">
              <button 
                onClick={handleAiSuggest}
                disabled={isAiLoading}
                className="w-full bg-slate-900 text-white p-4 rounded-2xl flex items-center justify-center gap-3 hover:bg-slate-800 transition-all group overflow-hidden relative"
              >
                {isAiLoading ? (
                  <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent" />
                ) : (
                  <>
                    <BrainCircuit size={22} className="group-hover:scale-110 transition-transform" />
                    <span className="font-bold">Sugerir treino com IA</span>
                  </>
                )}
              </button>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Nome do Treino</label>
                <input 
                  type="text" 
                  value={newWorkout.title}
                  onChange={(e) => setNewWorkout({...newWorkout, title: e.target.value})}
                  className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none"
                  placeholder="Ex: Peito e Tríceps - Foco Hipertrofia"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Dia da Semana</label>
                  <select 
                    value={newWorkout.day}
                    onChange={(e) => setNewWorkout({...newWorkout, day: e.target.value})}
                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none"
                  >
                    <option>Segunda-feira</option>
                    <option>Terça-feira</option>
                    <option>Quarta-feira</option>
                    <option>Quinta-feira</option>
                    <option>Sexta-feira</option>
                  </select>
                </div>
              </div>

              {newWorkout.exercises && newWorkout.exercises.length > 0 && (
                <div className="space-y-3">
                  <p className="text-sm font-bold text-slate-700">Exercícios Selecionados ({newWorkout.exercises.length})</p>
                  <div className="space-y-2 max-h-48 overflow-y-auto pr-2">
                    {newWorkout.exercises.map((ex, idx) => (
                      <div key={idx} className="flex items-center justify-between p-3 bg-indigo-50 rounded-xl border border-indigo-100">
                        <span className="text-sm font-semibold text-indigo-900">{ex.name}</span>
                        <span className="text-xs text-indigo-600 font-bold">{ex.sets}x{ex.reps}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex gap-4 pt-4">
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 py-4 border border-slate-200 rounded-2xl font-bold text-slate-600 hover:bg-slate-50"
                >
                  Cancelar
                </button>
                <button 
                  onClick={handleSave}
                  className="flex-1 py-4 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 shadow-lg shadow-indigo-100"
                >
                  Criar Treino
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default WorkoutManager;
