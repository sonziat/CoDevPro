import React from 'react';
import { Search, Filter, Code } from 'lucide-react';
import { Card, Badge, Button, Avatar } from './UI';
import { Project } from '../types';

const MOCK_PROJECTS: Project[] = [
  {
    id: '1',
    title: 'HealthCare App MVP',
    description: 'Application mobile pour le suivi des patients. Stack moderne, besoin de rigueur sur la sécurité des données.',
    techStack: ['React Native', 'Firebase', 'TypeScript'],
    difficulty: 'Intermédiaire',
    status: 'Open',
    mentorId: 'exp1',
    members: []
  },
  {
    id: '2',
    title: 'Plateforme E-learning',
    description: 'Création d\'un système de gestion de cours vidéo avec quizz interactifs.',
    techStack: ['Next.js', 'PostgreSQL', 'Prisma'],
    difficulty: 'Avancé',
    status: 'Open',
    mentorId: 'exp2',
    members: []
  },
  {
    id: '3',
    title: 'Landing Page Corporate',
    description: 'Intégration pixel-perfect d\'une maquette Figma pour une startup GreenTech.',
    techStack: ['HTML/CSS', 'JavaScript', 'Tailwind'],
    difficulty: 'Débutant',
    status: 'Open',
    mentorId: 'exp3',
    members: []
  }
];

export const Marketplace: React.FC = () => {
  const [filter, setFilter] = React.useState('All');

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Projets Disponibles</h1>
          <p className="text-slate-400 mt-1">Rejoignez une équipe et gagnez de l'expérience réelle.</p>
        </div>
        <Button variant="primary">
            Proposer un projet
        </Button>
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
          <input 
            type="text" 
            placeholder="Rechercher par technologie, titre..." 
            className="w-full bg-slate-800 border border-slate-700 text-white pl-10 pr-4 py-2.5 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0">
          {['All', 'React', 'Node.js', 'Python', 'Mobile'].map((tag) => (
            <button
              key={tag}
              onClick={() => setFilter(tag)}
              className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                filter === tag 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
              }`}
            >
              {tag}
            </button>
          ))}
          <button className="px-4 py-2 rounded-lg bg-slate-800 text-slate-400 border border-slate-700 flex items-center gap-2 hover:bg-slate-700">
            <Filter size={16} /> Filtres
          </button>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MOCK_PROJECTS.map((project) => (
          <Card key={project.id} className="flex flex-col h-full hover:border-blue-500/50 transition-colors">
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 bg-slate-700 rounded-lg">
                <Code className="text-blue-400" size={24} />
              </div>
              <Badge color={project.difficulty === 'Avancé' ? 'red' : project.difficulty === 'Intermédiaire' ? 'yellow' : 'green'}>
                {project.difficulty}
              </Badge>
            </div>
            
            <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
            <p className="text-slate-400 text-sm mb-4 line-clamp-3 flex-1">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-6">
              {project.techStack.map(tech => (
                <span key={tech} className="text-xs bg-slate-900 text-slate-300 px-2 py-1 rounded">
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex items-center justify-between border-t border-slate-700 pt-4 mt-auto">
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-500">Mentor</span>
                <Avatar src={`https://picsum.photos/30/30?random=${project.id}`} alt="Mentor" size="sm" />
              </div>
              <Button variant="outline" className="text-xs">
                Voir détails
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
