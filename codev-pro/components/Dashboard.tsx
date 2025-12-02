import React from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, BarChart, Bar, Legend } from 'recharts';
import { Card, Badge, Button, Avatar } from './UI';
import { Activity, GitPullRequest, CheckCircle2, Trophy, Clock } from 'lucide-react';
import { User } from '../types';

const dataActivity = [
  { name: 'Mon', commits: 4 },
  { name: 'Tue', commits: 7 },
  { name: 'Wed', commits: 2 },
  { name: 'Thu', commits: 9 },
  { name: 'Fri', commits: 5 },
  { name: 'Sat', commits: 3 },
  { name: 'Sun', commits: 4 },
];

const dataSkills = [
  { name: 'React', score: 80 },
  { name: 'TypeScript', score: 65 },
  { name: 'Node.js', score: 45 },
  { name: 'CI/CD', score: 30 },
];

interface DashboardProps {
  user: User;
}

export const Dashboard: React.FC<DashboardProps> = ({ user }) => {
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Bonjour, {user.name} 👋</h1>
          <p className="text-slate-400">Voici un aperçu de votre progression et de vos projets en cours.</p>
        </div>
        <div className="flex items-center gap-3">
            <div className="text-right hidden md:block">
                <p className="text-xs text-slate-400">Niveau actuel</p>
                <p className="text-emerald-400 font-bold">Niveau {user.level}</p>
            </div>
            <div className="w-12 h-12 rounded-full border-4 border-slate-800 bg-slate-700 flex items-center justify-center relative">
                <span className="font-bold text-white">{user.level}</span>
                 <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 36 36">
                    <path
                        className="text-slate-800"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                    />
                    <path
                        className="text-emerald-500"
                        strokeDasharray={`${(user.xp / 1000) * 100}, 100`}
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                    />
                </svg>
            </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-blue-500/10 rounded-lg text-blue-500">
            <Activity size={24} />
          </div>
          <div>
            <p className="text-sm text-slate-400">Heures de Code</p>
            <p className="text-xl font-bold text-white">124h</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-purple-500/10 rounded-lg text-purple-500">
            <GitPullRequest size={24} />
          </div>
          <div>
            <p className="text-sm text-slate-400">PRs Mergées</p>
            <p className="text-xl font-bold text-white">18</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-yellow-500/10 rounded-lg text-yellow-500">
            <Trophy size={24} />
          </div>
          <div>
            <p className="text-sm text-slate-400">Badges</p>
            <p className="text-xl font-bold text-white">7</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-emerald-500/10 rounded-lg text-emerald-500">
            <CheckCircle2 size={24} />
          </div>
          <div>
            <p className="text-sm text-slate-400">Tâches Finies</p>
            <p className="text-xl font-bold text-white">42</p>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Charts */}
        <Card className="lg:col-span-2">
          <h3 className="text-lg font-semibold text-white mb-6">Activité de Contribution</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={dataActivity}>
                <defs>
                  <linearGradient id="colorCommits" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" axisLine={false} tickLine={false} />
                <YAxis stroke="#64748b" axisLine={false} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Area type="monotone" dataKey="commits" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorCommits)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Skills Radar/Bar */}
        <Card>
          <h3 className="text-lg font-semibold text-white mb-6">Compétences Validées</h3>
          <div className="h-64 w-full">
             <ResponsiveContainer width="100%" height="100%">
              <BarChart layout="vertical" data={dataSkills} margin={{ left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" horizontal={false} />
                <XAxis type="number" stroke="#64748b" hide />
                <YAxis dataKey="name" type="category" stroke="#94a3b8" width={80} tick={{fontSize: 12}} />
                <Tooltip 
                  cursor={{fill: '#1e293b'}}
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px' }}
                />
                <Bar dataKey="score" fill="#10b981" radius={[0, 4, 4, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Active Projects List */}
      <h3 className="text-xl font-bold text-white mt-8">Projets Actifs</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="hover:border-blue-500 transition-colors cursor-pointer group">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h4 className="font-bold text-white group-hover:text-blue-400">SaaS FinTech Dashboard</h4>
              <p className="text-sm text-slate-400">Développement frontend React/D3</p>
            </div>
            <Badge color="blue">En cours</Badge>
          </div>
          <div className="flex items-center gap-4 mt-4">
             <div className="flex -space-x-2">
                <Avatar src="https://picsum.photos/40/40?random=1" alt="Member" size="sm" />
                <Avatar src="https://picsum.photos/40/40?random=2" alt="Member" size="sm" />
             </div>
             <span className="text-xs text-slate-500 flex items-center gap-1">
                <Clock size={12} /> Deadline: 14 Jours
             </span>
          </div>
          <div className="mt-4 w-full bg-slate-700 h-1.5 rounded-full overflow-hidden">
             <div className="bg-blue-500 h-full w-3/4 rounded-full"></div>
          </div>
        </Card>

         <Card className="hover:border-blue-500 transition-colors cursor-pointer group">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h4 className="font-bold text-white group-hover:text-blue-400">E-Commerce API</h4>
              <p className="text-sm text-slate-400">Refactoring Node.js & Tests</p>
            </div>
            <Badge color="purple">Code Review</Badge>
          </div>
           <div className="flex items-center gap-4 mt-4">
             <div className="flex -space-x-2">
                <Avatar src="https://picsum.photos/40/40?random=3" alt="Member" size="sm" />
             </div>
              <span className="text-xs text-slate-500 flex items-center gap-1">
                <Clock size={12} /> Deadline: 2 Jours
             </span>
          </div>
           <div className="mt-4 w-full bg-slate-700 h-1.5 rounded-full overflow-hidden">
             <div className="bg-purple-500 h-full w-[90%] rounded-full"></div>
          </div>
        </Card>
      </div>
    </div>
  );
};