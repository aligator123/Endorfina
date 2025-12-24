
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import WorkoutManager from './components/WorkoutManager';
import Evolution from './components/Evolution';
import { UserRole, User, ViewType, Workout } from './types';
import { LogIn, User as UserIcon, GraduationCap } from 'lucide-react';

// Mock Initial Data
const INITIAL_STUDENT: User = {
  id: '1',
  name: 'Bruno Rodrigues',
  email: 'bruno@exemplo.com',
  role: UserRole.STUDENT,
  avatar: 'https://picsum.photos/seed/bruno/100',
  workouts: [
    {
      id: 'w1',
      title: 'Treino A - Peito e Costas',
      day: 'Segunda-feira',
      exercises: [
        { id: 'e1', name: 'Supino Reto', sets: 4, reps: '10-12', rest: '60s' },
        { id: 'e2', name: 'Puxada Aberta', sets: 4, reps: '10-12', rest: '60s' }
      ]
    }
  ]
};

const INITIAL_TEACHER: User = {
  id: '2',
  name: 'Prof. Lucas Mendes',
  email: 'lucas@fitflow.com',
  role: UserRole.TEACHER,
  avatar: 'https://picsum.photos/seed/lucas/100'
};

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [currentView, setCurrentView] = useState<ViewType>('dashboard');
  const [workouts, setWorkouts] = useState<Workout[]>([]);

  useEffect(() => {
    if (user) {
      setWorkouts(user.workouts || []);
    }
  }, [user]);

  const handleLogin = (role: UserRole) => {
    setUser(role === UserRole.TEACHER ? INITIAL_TEACHER : INITIAL_STUDENT);
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentView('dashboard');
  };

  const addWorkout = (w: Workout) => setWorkouts([...workouts, w]);
  const deleteWorkout = (id: string) => setWorkouts(workouts.filter(w => w.id !== id));

  if (!user) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-indigo-600 rounded-2xl mx-auto flex items-center justify-center text-white font-bold text-3xl mb-4 shadow-xl shadow-indigo-100">
              F
            </div>
            <h1 className="text-3xl font-bold text-slate-900">FitFlow Pro</h1>
            <p className="text-slate-500 mt-2">Escolha seu tipo de acesso para continuar</p>
          </div>

          <div className="space-y-4">
            <button
              onClick={() => handleLogin(UserRole.TEACHER)}
              className="w-full p-6 bg-white border-2 border-slate-200 rounded-3xl flex items-center gap-4 hover:border-indigo-500 hover:bg-indigo-50 transition-all group"
            >
              <div className="w-14 h-14 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-500 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                <GraduationCap size={32} />
              </div>
              <div className="text-left">
                <p className="text-lg font-bold text-slate-800">Sou Professor</p>
                <p className="text-sm text-slate-500">Gestão completa de alunos e treinos</p>
              </div>
            </button>

            <button
              onClick={() => handleLogin(UserRole.STUDENT)}
              className="w-full p-6 bg-white border-2 border-slate-200 rounded-3xl flex items-center gap-4 hover:border-indigo-500 hover:bg-indigo-50 transition-all group"
            >
              <div className="w-14 h-14 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-500 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                <UserIcon size={32} />
              </div>
              <div className="text-left">
                <p className="text-lg font-bold text-slate-800">Sou Aluno</p>
                <p className="text-sm text-slate-500">Visualize seus treinos e evolução</p>
              </div>
            </button>
          </div>

          <div className="text-center">
            <p className="text-xs text-slate-400">© 2024 FitFlow Pro Management System. All rights reserved.</p>
          </div>
        </div>
      </div>
    );
  }

  const renderContent = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard user={user} studentsCount={12} />;
      case 'workouts':
        return (
          <WorkoutManager 
            role={user.role} 
            workouts={workouts} 
            onAddWorkout={addWorkout}
            onDeleteWorkout={deleteWorkout}
          />
        );
      case 'evolution':
        return <Evolution user={user} />;
      case 'goals':
        return (
          <div className="bg-white p-12 rounded-3xl text-center border border-slate-200">
            <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <GraduationCap size={40} />
            </div>
            <h3 className="text-2xl font-bold mb-2">Minhas Metas</h3>
            <p className="text-slate-500 max-w-sm mx-auto">Em breve: Módulo de gamificação e metas personalizadas pela IA.</p>
          </div>
        );
      case 'profile':
        return (
          <div className="max-w-2xl mx-auto space-y-8">
            <div className="bg-white p-8 rounded-3xl border border-slate-200 text-center">
              <div className="w-32 h-32 rounded-full overflow-hidden mx-auto mb-6 border-4 border-indigo-50 shadow-lg">
                <img src={user.avatar} alt="Profile" className="w-full h-full object-cover" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900">{user.name}</h3>
              <p className="text-slate-500 mb-6">{user.email}</p>
              <button className="px-8 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-colors">
                Editar Perfil
              </button>
            </div>
          </div>
        );
      case 'students':
        if (user.role !== UserRole.TEACHER) return <Dashboard user={user} />;
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-slate-900">Gerenciamento de Alunos</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((id) => (
                <div key={id} className="bg-white p-6 rounded-2xl border border-slate-200 flex items-center gap-4 hover:shadow-md transition-shadow">
                  <img src={`https://picsum.photos/seed/student${id}/80`} className="w-14 h-14 rounded-full" alt="Student" />
                  <div className="flex-1">
                    <p className="font-bold text-slate-800">Aluno Exemplo #{id}</p>
                    <p className="text-xs text-slate-500">Último treino: Hoje</p>
                  </div>
                  <button className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg">
                    <UserIcon size={20} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        );
      default:
        return <Dashboard user={user} />;
    }
  };

  return (
    <Layout 
      role={user.role} 
      currentView={currentView} 
      setView={setCurrentView} 
      onLogout={handleLogout}
      userName={user.name}
    >
      {renderContent()}
    </Layout>
  );
};

export default App;
