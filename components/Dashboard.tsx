
import React from 'react';
import { UserRole, User } from '../types';
// Add missing Target icon to the lucide-react imports.
import { 
  Users, 
  Dumbbell, 
  Calendar, 
  TrendingUp, 
  Award, 
  Activity,
  ArrowRight,
  Target
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area 
} from 'recharts';

interface DashboardProps {
  user: User;
  studentsCount?: number;
}

const Dashboard: React.FC<DashboardProps> = ({ user, studentsCount = 0 }) => {
  const isTeacher = user.role === UserRole.TEACHER;

  const data = [
    { name: 'Seg', treinos: 1, calorias: 400 },
    { name: 'Ter', treinos: 0, calorias: 150 },
    { name: 'Qua', treinos: 1, calorias: 550 },
    { name: 'Qui', treinos: 1, calorias: 420 },
    { name: 'Sex', treinos: 1, calorias: 600 },
    { name: 'Sáb', treinos: 0, calorias: 200 },
    { name: 'Dom', treinos: 0, calorias: 100 },
  ];

  const StatCard = ({ title, value, icon: Icon, color }: any) => (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-start justify-between">
      <div>
        <p className="text-sm font-medium text-slate-500 mb-1">{title}</p>
        <p className="text-2xl font-bold text-slate-900">{value}</p>
      </div>
      <div className={`p-3 rounded-xl ${color}`}>
        <Icon size={24} className="text-white" />
      </div>
    </div>
  );

  return (
    <div className="space-y-8">
      {/* Header Greeting */}
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Olá, {user.name}! 👋</h2>
        <p className="text-slate-500">Aqui está o resumo do que está acontecendo hoje.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {isTeacher ? (
          <>
            <StatCard title="Total de Alunos" value={studentsCount} icon={Users} color="bg-indigo-600" />
            <StatCard title="Treinos Ativos" value="24" icon={Dumbbell} color="bg-emerald-600" />
            <StatCard title="Novas Mensagens" value="12" icon={Activity} color="bg-orange-600" />
            <StatCard title="Taxa de Retenção" value="94%" icon={TrendingUp} color="bg-blue-600" />
          </>
        ) : (
          <>
            <StatCard title="Treinos Realizados" value="12" icon={Dumbbell} color="bg-indigo-600" />
            <StatCard title="Meta de Peso" value="78kg / 75kg" icon={Target} color="bg-rose-600" />
            <StatCard title="Dias Seguidos" value="5" icon={Award} color="bg-amber-600" />
            <StatCard title="Calorias Semanais" value="2,320" icon={Activity} color="bg-cyan-600" />
          </>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-semibold text-slate-800">Atividade Semanal</h3>
            <select className="text-sm border-slate-200 rounded-lg bg-slate-50 p-1">
              <option>Esta Semana</option>
              <option>Semana Passada</option>
            </select>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorCal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="calorias" stroke="#4f46e5" fillOpacity={1} fill="url(#colorCal)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Side Info */}
        <div className="space-y-6">
          <div className="bg-indigo-900 text-white p-6 rounded-2xl shadow-lg relative overflow-hidden">
            <div className="relative z-10">
              <h4 className="text-lg font-bold mb-2">Desafio FitFlow</h4>
              <p className="text-indigo-200 text-sm mb-4">Complete 4 treinos esta semana e ganhe um badge exclusivo de "Consistência".</p>
              <div className="flex items-center gap-2 mb-2">
                <div className="flex-1 h-2 bg-indigo-700/50 rounded-full overflow-hidden">
                  <div className="h-full bg-white w-3/4 rounded-full"></div>
                </div>
                <span className="text-xs font-bold">75%</span>
              </div>
              <button className="text-sm font-bold flex items-center gap-1 mt-4 hover:gap-2 transition-all">
                Ver detalhes <ArrowRight size={16} />
              </button>
            </div>
            {/* Background pattern */}
            <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 bg-indigo-800 rounded-full blur-2xl"></div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h4 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
              <Calendar size={18} className="text-indigo-600" /> Próximas Atividades
            </h4>
            <div className="space-y-4">
              {[
                { time: '08:00', title: 'Treino de Pernas (A)', type: 'Workout' },
                { time: '10:30', title: 'Avaliação c/ Prof. João', type: 'Consult' },
                { time: '17:00', title: 'HIIT Express', type: 'Class' },
              ].map((item, idx) => (
                <div key={idx} className="flex gap-4 items-center">
                  <div className="text-xs font-bold text-slate-400 w-10 shrink-0">{item.time}</div>
                  <div className="flex-1 p-3 bg-slate-50 rounded-xl">
                    <p className="text-sm font-semibold text-slate-700">{item.title}</p>
                    <p className="text-xs text-slate-500">{item.type}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
