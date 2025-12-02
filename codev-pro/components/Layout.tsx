import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Briefcase, 
  Trello, 
  Award, 
  Users, 
  LogOut,
  Code2,
  Menu,
  X
} from 'lucide-react';
import { User, UserRole } from '../types';
import { Avatar } from './UI';

interface LayoutProps {
  children: React.ReactNode;
  user: User;
  onSwitchRole: () => void;
}

const SidebarItem: React.FC<{ to: string; icon: React.ReactNode; label: string }> = ({ to, icon, label }) => (
  <NavLink 
    to={to} 
    className={({ isActive }) => 
      `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
        isActive ? 'bg-blue-600/10 text-blue-400 border-r-2 border-blue-500' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
      }`
    }
  >
    {icon}
    <span className="font-medium">{label}</span>
  </NavLink>
);

export const Layout: React.FC<LayoutProps> = ({ children, user, onSwitchRole }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const location = useLocation();

  // Close mobile menu on route change
  React.useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  return (
    <div className="flex h-screen bg-slate-900 overflow-hidden">
      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex flex-col w-64 bg-slate-900 border-r border-slate-800">
        <div className="p-6 flex items-center gap-2">
          <div className="bg-blue-600 p-2 rounded-lg">
            <Code2 className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-bold text-white tracking-tight">CoDev<span className="text-blue-500">Pro</span></span>
        </div>

        <nav className="flex-1 px-4 space-y-2 mt-4">
          <SidebarItem to="/" icon={<LayoutDashboard size={20} />} label="Tableau de bord" />
          <SidebarItem to="/marketplace" icon={<Briefcase size={20} />} label="Projets" />
          <SidebarItem to="/workspace" icon={<Trello size={20} />} label="Espace Travail" />
          <SidebarItem to="/community" icon={<Users size={20} />} label="Mentorat & Communauté" />
          <SidebarItem to="/achievements" icon={<Award size={20} />} label="Certifications" />
        </nav>

        <div className="p-4 border-t border-slate-800">
          <div className="bg-slate-800/50 rounded-xl p-4 mb-4">
            <div className="flex items-center gap-3 mb-2">
              <Avatar src={user.avatar} alt={user.name} size="sm" />
              <div>
                <p className="text-sm font-semibold text-white">{user.name}</p>
                <p className="text-xs text-slate-400 capitalize">{user.role}</p>
              </div>
            </div>
            <button 
              onClick={onSwitchRole}
              className="w-full text-xs bg-slate-700 hover:bg-slate-600 text-slate-300 py-1.5 rounded transition-colors"
            >
              Basculer Rôle (Demo)
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="md:hidden flex items-center justify-between p-4 bg-slate-900 border-b border-slate-800">
           <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-1.5 rounded-lg">
              <Code2 className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-white">CoDevPro</span>
          </div>
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-slate-300">
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </header>

         {/* Mobile Menu Overlay */}
         {isMobileMenuOpen && (
          <div className="md:hidden absolute inset-0 z-50 bg-slate-900 p-4">
            <div className="flex justify-end mb-4">
               <button onClick={() => setIsMobileMenuOpen(false)} className="text-slate-300">
                <X />
              </button>
            </div>
            <nav className="space-y-2">
               <SidebarItem to="/" icon={<LayoutDashboard size={20} />} label="Tableau de bord" />
              <SidebarItem to="/marketplace" icon={<Briefcase size={20} />} label="Projets" />
              <SidebarItem to="/workspace" icon={<Trello size={20} />} label="Espace Travail" />
              <SidebarItem to="/community" icon={<Users size={20} />} label="Mentorat" />
            </nav>
          </div>
         )}

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto bg-slate-950 p-4 md:p-8 scroll-smooth">
          {children}
        </main>
      </div>
    </div>
  );
};
