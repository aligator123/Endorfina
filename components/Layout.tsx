
import React from 'react';
import { UserRole, ViewType } from '../types';
import { 
  LayoutDashboard, 
  Dumbbell, 
  TrendingUp, 
  Target, 
  User as UserIcon, 
  Users, 
  LogOut,
  Menu,
  X
} from 'lucide-react';

interface LayoutProps {
  role: UserRole;
  currentView: ViewType;
  setView: (view: ViewType) => void;
  onLogout: () => void;
  userName: string;
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ role, currentView, setView, onLogout, userName, children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, roles: [UserRole.TEACHER, UserRole.STUDENT] },
    { id: 'students', label: 'Alunos', icon: Users, roles: [UserRole.TEACHER] },
    { id: 'workouts', label: role === UserRole.TEACHER ? 'Gestão de Treinos' : 'Meus Treinos', icon: Dumbbell, roles: [UserRole.TEACHER, UserRole.STUDENT] },
    { id: 'evolution', label: 'Evolução', icon: TrendingUp, roles: [UserRole.TEACHER, UserRole.STUDENT] },
    { id: 'goals', label: 'Metas', icon: Target, roles: [UserRole.TEACHER, UserRole.STUDENT] },
    { id: 'profile', label: 'Perfil', icon: UserIcon, roles: [UserRole.TEACHER, UserRole.STUDENT] },
  ];

  const filteredNavItems = navItems.filter(item => item.roles.includes(role));

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden" 
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed md:relative z-50 w-64 h-full bg-white border-r border-slate-200 transition-transform duration-300
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        <div className="flex flex-col h-full">
          <div className="p-6 border-b border-slate-100 flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">
              F
            </div>
            <span className="text-xl font-bold text-slate-900 tracking-tight">FitFlow Pro</span>
          </div>

          <nav className="flex-1 p-4 space-y-1">
            {filteredNavItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setView(item.id as ViewType);
                  setIsSidebarOpen(false);
                }}
                className={`
                  w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors
                  ${currentView === item.id 
                    ? 'bg-indigo-50 text-indigo-700' 
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'}
                `}
              >
                <item.icon size={20} />
                {item.label}
              </button>
            ))}
          </nav>

          <div className="p-4 border-t border-slate-100">
            <button
              onClick={onLogout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
            >
              <LogOut size={20} />
              Sair da conta
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 shrink-0">
          <div className="flex items-center gap-4">
            <button 
              className="md:hidden text-slate-600"
              onClick={() => setIsSidebarOpen(true)}
            >
              <Menu size={24} />
            </button>
            <h1 className="text-lg font-semibold text-slate-800 capitalize">
              {filteredNavItems.find(n => n.id === currentView)?.label}
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium text-slate-900">{userName}</p>
              <p className="text-xs text-slate-500">{role === UserRole.TEACHER ? 'Professor' : 'Aluno'}</p>
            </div>
            <div className="w-9 h-9 bg-slate-200 rounded-full flex items-center justify-center text-slate-600 font-bold overflow-hidden border border-slate-300">
              <img src={`https://picsum.photos/seed/${userName}/100/100`} alt="Avatar" />
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-6xl mx-auto h-full">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Layout;
