
import React from 'react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Legend 
} from 'recharts';
import { User } from '../types';
import { Camera, Scale, Ruler, Zap } from 'lucide-react';

interface EvolutionProps {
  user: User;
}

const Evolution: React.FC<EvolutionProps> = ({ user }) => {
  const data = [
    { name: 'Jan', peso: 85, muscular: 32 },
    { name: 'Fev', peso: 84.2, muscular: 32.5 },
    { name: 'Mar', peso: 83.5, muscular: 33.1 },
    { name: 'Abr', peso: 82.8, muscular: 33.8 },
    { name: 'Mai', peso: 81.5, muscular: 34.2 },
    { name: 'Jun', peso: 80.2, muscular: 35.0 },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h3 className="text-xl font-bold text-slate-900">Minha Evolução</h3>
          <p className="text-slate-500 text-sm">Visualize seus resultados e histórico antropométrico.</p>
        </div>
        <button className="bg-indigo-600 text-white px-6 py-2 rounded-xl flex items-center justify-center gap-2 hover:bg-indigo-700 transition-all font-bold text-sm shadow-lg shadow-indigo-100">
          <Camera size={18} /> Registrar Progresso
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl"><Scale size={24} /></div>
          <div>
            <p className="text-xs text-slate-500 font-medium">Peso Atual</p>
            <p className="text-xl font-bold text-slate-900">80.2 kg</p>
          </div>
          <span className="ml-auto text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg">-1.3kg</span>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-rose-50 text-rose-600 rounded-xl"><Zap size={24} /></div>
          <div>
            <p className="text-xs text-slate-500 font-medium">Gordura Corporal</p>
            <p className="text-xl font-bold text-slate-900">14.5%</p>
          </div>
          <span className="ml-auto text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg">-2.1%</span>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl"><Ruler size={24} /></div>
          <div>
            <p className="text-xs text-slate-500 font-medium">Massa Magra</p>
            <p className="text-xl font-bold text-slate-900">35.0 kg</p>
          </div>
          <span className="ml-auto text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg">+0.8kg</span>
        </div>
      </div>

      <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
        <h4 className="font-bold text-slate-800 mb-8">Gráfico de Progresso Semestral</h4>
        <div className="h-[400px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 13}} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 13}} dx={-10} />
              <Tooltip 
                contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
              />
              <Legend verticalAlign="top" height={36} />
              <Line 
                name="Peso (kg)"
                type="monotone" 
                dataKey="peso" 
                stroke="#4f46e5" 
                strokeWidth={3} 
                dot={{ r: 4, strokeWidth: 2, fill: '#fff' }} 
                activeDot={{ r: 6 }} 
              />
              <Line 
                name="Massa Muscular (%)"
                type="monotone" 
                dataKey="muscular" 
                stroke="#ec4899" 
                strokeWidth={3} 
                dot={{ r: 4, strokeWidth: 2, fill: '#fff' }} 
                activeDot={{ r: 6 }} 
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Evolution;
