import React, { useState } from 'react';
import { Project } from '../types';

interface ProjectIndexProps {
  projects: Project[];
  groups: { id: string; label: string; ids: string[] }[];
  onProjectClick: (project: Project) => void;
}

// The "spread out" view: every project as a cover with one line of text, grouped by discipline
const ProjectIndex: React.FC<ProjectIndexProps> = ({ projects, groups, onProjectClick }) => {
  const [active, setActive] = useState<string>('all');
  const byId = new Map(projects.map(p => [p.id, p]));
  const resolved = groups.map(g => ({ ...g, items: g.ids.map(id => byId.get(id)).filter((p): p is Project => !!p) }));
  const shown = active === 'all' ? resolved : resolved.filter(g => g.id === active);
  const tabs = [{ id: 'all', label: 'All', count: projects.length }, ...resolved.map(g => ({ id: g.id, label: g.label, count: g.items.length }))];

  return (
    <div className="container mx-auto px-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-gray-200 pb-4">
        <div>
          <h2 className="text-[clamp(2rem,4.5vw,3.6rem)] leading-none font-bold tracking-tighter text-black mb-2">INDEX</h2>
          <p className="text-[clamp(8px,0.85vw,11px)] font-mono text-gray-500 uppercase tracking-widest ml-1">All projects, by discipline</p>
        </div>
        <div role="tablist" aria-label="Filter projects" className="flex flex-wrap gap-2">
          {tabs.map(t => (
            <button
              key={t.id}
              role="tab"
              aria-selected={active === t.id}
              onClick={() => setActive(t.id)}
              className={`px-3 py-1.5 border text-[11px] font-mono uppercase tracking-widest transition-colors ${active === t.id ? 'bg-black text-white border-black' : 'bg-white text-gray-600 border-gray-200 hover:border-black hover:text-black'}`}
            >
              {t.label} <span className={active === t.id ? 'text-white/60' : 'text-gray-400'}>{t.count}</span>
            </button>
          ))}
        </div>
      </div>

      {shown.map(group => (
        <div key={group.id} className="mt-12 first:mt-10">
          <div className="flex items-baseline gap-3 mb-6">
            <h3 className="text-lg md:text-xl font-bold tracking-tight text-black uppercase">{group.label}</h3>
            <span className="text-[11px] font-mono text-gray-400">{String(group.items.length).padStart(2, '0')}</span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-8 md:gap-x-8 md:gap-y-12">
            {group.items.map(project => (
              <button
                key={project.id}
                onClick={() => onProjectClick(project)}
                aria-label={`View ${project.title}`}
                className="group text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-4"
              >
                <div className="aspect-square overflow-hidden bg-white border border-gray-100 shadow-sm">
                  <img
                    src={project.imageUrl}
                    alt=""
                    loading="lazy"
                    draggable={false}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <p className="mt-3 text-[13px] md:text-[15px] font-bold tracking-tight text-black leading-snug truncate group-hover:underline underline-offset-4">{project.title}</p>
                <p className="mt-0.5 text-[9px] md:text-[10px] font-mono text-gray-400 uppercase tracking-widest truncate">{project.year.trim()}</p>
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProjectIndex;
