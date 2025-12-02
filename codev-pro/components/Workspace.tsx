import React, { useState } from 'react';
import { Plus, MoreHorizontal, MessageSquare, Bot, AlertCircle, CheckCircle } from 'lucide-react';
import { Card, Badge, Button, Avatar } from './UI';
import { Task, UserRole } from '../types';
import { simulateCodeReview, getMentorshipAdvice } from '../services/geminiService';

const MOCK_TASKS: Task[] = [
  { id: 't1', title: 'Setup Repo & CI', description: 'Initialiser le repo GitHub et configurer GitHub Actions.', status: 'Done', priority: 'High' },
  { id: 't2', title: 'Login Component', description: 'Créer le formulaire de login avec validation Zod.', status: 'Doing', priority: 'High' },
  { id: 't3', title: 'Database Schema', description: 'Définir le schéma Prisma pour les Users et Projects.', status: 'To Do', priority: 'Medium' },
  { id: 't4', title: 'API Authentication', description: 'Implémenter JWT middleware.', status: 'Code Review', priority: 'High' },
];

const COLUMNS: { id: Task['status'], label: string }[] = [
  { id: 'To Do', label: 'A Faire' },
  { id: 'Doing', label: 'En Cours' },
  { id: 'Code Review', label: 'Revue de Code' },
  { id: 'Done', label: 'Terminé' },
];

export const Workspace: React.FC<{ role: UserRole }> = ({ role }) => {
  const [tasks, setTasks] = useState<Task[]>(MOCK_TASKS);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [aiReview, setAiReview] = useState<{ loading: boolean, data: any | null }>({ loading: false, data: null });
  const [aiAdvice, setAiAdvice] = useState<{ loading: boolean, text: string | null }>({ loading: false, text: null });

  const moveTask = (taskId: string, newStatus: Task['status']) => {
    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, status: newStatus } : t));
  };

  const handleAIReview = async (task: Task) => {
    setAiReview({ loading: true, data: null });
    // Simulate some code based on title for the prompt
    const mockCode = `
      // Implementation for ${task.title}
      function execute() {
        console.log("Doing ${task.title}");
        // TODO: Fix security hole here
        const user =  inputs.user; 
      }
    `;
    const result = await simulateCodeReview(task.description, mockCode);
    setAiReview({ loading: false, data: result });
  };

  const handleAskMentor = async () => {
    setAiAdvice({ loading: true, text: null });
    const advice = await getMentorshipAdvice("Je suis bloqué sur l'architecture de mon composant React.", role);
    setAiAdvice({ loading: false, text: advice });
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <div>
           <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            Espace Projet: SaaS Dashboard
            <Badge color="blue">Sprint 2</Badge>
           </h1>
        </div>
        <div className="flex gap-2">
            <Button variant="secondary" onClick={handleAskMentor} isLoading={aiAdvice.loading}>
                <Bot size={16} className="mr-2" /> Demander au Mentor IA
            </Button>
            <Button>
                <Plus size={16} className="mr-2" /> Nouvelle Tâche
            </Button>
        </div>
      </div>

      {/* AI Mentor Popover (Simplified as inline alert for demo) */}
      {aiAdvice.text && (
         <div className="mb-6 bg-blue-900/30 border border-blue-800 p-4 rounded-lg flex items-start gap-3 animate-fade-in">
             <Bot className="text-blue-400 shrink-0 mt-1" />
             <div>
                 <h4 className="font-bold text-blue-200 text-sm mb-1">Conseil du Mentor</h4>
                 <div className="text-slate-300 text-sm markdown-body">{aiAdvice.text}</div>
                 <button onClick={() => setAiAdvice({ ...aiAdvice, text: null })} className="text-xs text-blue-400 mt-2 underline">Fermer</button>
             </div>
         </div>
      )}

      {/* Kanban Board */}
      <div className="flex-1 overflow-x-auto overflow-y-hidden pb-4">
        <div className="flex h-full gap-6 min-w-[1000px]">
          {COLUMNS.map(col => (
            <div key={col.id} className="w-80 flex flex-col bg-slate-900/50 rounded-xl border border-slate-800/50 backdrop-blur-sm">
              <div className="p-4 border-b border-slate-800 flex justify-between items-center bg-slate-800/80 rounded-t-xl">
                <h3 className="font-semibold text-slate-200">{col.label}</h3>
                <span className="bg-slate-700 text-slate-300 text-xs px-2 py-0.5 rounded-full">
                  {tasks.filter(t => t.status === col.id).length}
                </span>
              </div>
              
              <div className="flex-1 overflow-y-auto p-3 space-y-3">
                {tasks.filter(t => t.status === col.id).map(task => (
                  <div 
                    key={task.id} 
                    onClick={() => setSelectedTask(task)}
                    className="bg-slate-800 p-4 rounded-lg shadow-sm border border-slate-700 hover:border-blue-500 cursor-pointer group transition-all"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <span className={`w-1.5 h-1.5 rounded-full mt-2 ${task.priority === 'High' ? 'bg-red-500' : task.priority === 'Medium' ? 'bg-yellow-500' : 'bg-blue-500'}`} />
                      <button className="text-slate-500 hover:text-white opacity-0 group-hover:opacity-100 transition-opacity">
                        <MoreHorizontal size={16} />
                      </button>
                    </div>
                    <h4 className="text-white font-medium mb-1">{task.title}</h4>
                    <p className="text-slate-400 text-xs line-clamp-2 mb-3">{task.description}</p>
                    
                    <div className="flex items-center justify-between">
                       <div className="flex -space-x-1.5">
                          <Avatar src={`https://picsum.photos/20/20?random=${task.id}`} alt="assignee" size="sm" />
                       </div>
                       <div className="flex gap-2 text-slate-500">
                          <MessageSquare size={14} />
                          <span className="text-xs">2</span>
                       </div>
                    </div>
                    
                    {/* Quick Actions for Demo */}
                    <div className="mt-3 pt-3 border-t border-slate-700 flex justify-between opacity-0 group-hover:opacity-100 transition-opacity">
                       {col.id !== 'Done' && (
                         <button 
                            onClick={(e) => { e.stopPropagation(); moveTask(task.id, COLUMNS[COLUMNS.findIndex(c => c.id === col.id) + 1].id as any); }}
                            className="text-xs text-blue-400 hover:underline"
                         >
                            Avancer &rarr;
                         </button>
                       )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Task Detail / AI Review Modal */}
      {selectedTask && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 w-full max-w-2xl max-h-[90vh] rounded-2xl flex flex-col shadow-2xl">
            <div className="p-6 border-b border-slate-800 flex justify-between items-center">
              <div>
                 <h2 className="text-2xl font-bold text-white mb-1">{selectedTask.title}</h2>
                 <Badge color="blue">{selectedTask.status}</Badge>
              </div>
              <button onClick={() => { setSelectedTask(null); setAiReview({ loading: false, data: null }); }} className="text-slate-400 hover:text-white">
                <Plus size={24} className="rotate-45" />
              </button>
            </div>
            
            <div className="p-6 overflow-y-auto flex-1 space-y-6">
              <div>
                <h3 className="text-sm font-bold text-slate-400 uppercase mb-2">Description</h3>
                <p className="text-slate-200">{selectedTask.description}</p>
              </div>

              {/* AI Features Zone */}
              <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700">
                 <div className="flex items-center gap-2 mb-4">
                    <Bot className="text-purple-400" />
                    <h3 className="font-bold text-white">Assistant Code Review</h3>
                 </div>
                 
                 {!aiReview.data && !aiReview.loading && (
                   <div className="text-center py-6">
                     <p className="text-slate-400 mb-4 text-sm">Simulez une revue de code par l'IA avant de soumettre votre PR.</p>
                     <Button onClick={() => handleAIReview(selectedTask)} variant="primary" className="bg-purple-600 hover:bg-purple-700">
                       Lancer l'analyse AI
                     </Button>
                   </div>
                 )}

                 {aiReview.loading && (
                    <div className="flex flex-col items-center py-6 gap-3">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-500"></div>
                        <p className="text-slate-400 text-sm">L'IA analyse le code...</p>
                    </div>
                 )}

                 {aiReview.data && (
                    <div className="animate-fade-in space-y-4">
                        <div className="flex items-center gap-4">
                            <div className={`text-2xl font-bold ${aiReview.data.score > 70 ? 'text-emerald-400' : 'text-yellow-400'}`}>
                                {aiReview.data.score}/100
                            </div>
                            <span className="text-sm text-slate-400">Score de Qualité</span>
                        </div>
                        <div className="bg-slate-900 p-3 rounded text-sm text-slate-300">
                            {aiReview.data.review}
                        </div>
                        <div>
                            <h4 className="text-xs font-bold text-slate-500 uppercase mb-2">Suggestions</h4>
                            <ul className="space-y-1">
                                {aiReview.data.suggestions.map((s: string, i: number) => (
                                    <li key={i} className="text-sm text-slate-300 flex gap-2">
                                        <AlertCircle size={14} className="text-yellow-500 mt-0.5" />
                                        {s}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                 )}
              </div>
            </div>
            
            <div className="p-4 border-t border-slate-800 bg-slate-900/50 flex justify-end gap-2 rounded-b-2xl">
               <Button variant="ghost" onClick={() => setSelectedTask(null)}>Fermer</Button>
               <Button variant="primary">Créer Pull Request</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
