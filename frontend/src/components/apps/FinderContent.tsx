import React from 'react';
import { Folder, Award, FileText, ExternalLink } from 'lucide-react';
import { RESUME_DATA } from '@/data/resume';

export const FinderContent: React.FC = () => (
  <div className="h-full flex flex-col md:flex-row overflow-hidden bg-zinc-900 text-white">
    {/* Sidebar */}
    <div className="w-full md:w-48 bg-zinc-800/50 p-4 border-b md:border-b-0 md:border-r border-white/5 shrink-0 flex md:block gap-4 overflow-x-auto">
      <div className="min-w-fit">
        <p className="text-[10px] uppercase tracking-widest opacity-40 font-bold mb-3 hidden md:block">Favorites</p>
        <div className="flex md:block gap-4 md:space-y-2 text-sm">
          <div className="flex items-center gap-2 text-blue-400 font-medium whitespace-nowrap">
            <Folder size={14} /> Projects
          </div>
          <div className="flex items-center gap-2 opacity-60 hover:opacity-100 cursor-pointer transition-opacity whitespace-nowrap">
            <Award size={14} /> Certification
          </div>
          <div className="flex items-center gap-2 opacity-60 hover:opacity-100 cursor-pointer transition-opacity whitespace-nowrap">
            <FileText size={14} /> Resume.pdf
          </div>
        </div>
      </div>
    </div>

    {/* Main Content */}
    <div className="flex-1 p-6 overflow-auto custom-scrollbar">
      <h2 className="text-lg font-black mb-6 tracking-tight">Vrund's Portfolio Data</h2>
      
      <div className="space-y-6">
        {RESUME_DATA.projects.map(p => (
          <div key={p.id} className="bg-zinc-800/50 rounded-xl p-5 hover:bg-zinc-800 transition-colors">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                  <Folder size={18} />
                </div>
                <div>
                  <h3 className="font-bold">{p.title}</h3>
                  <a 
                    href={p.github} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-xs text-blue-400 hover:underline flex items-center gap-1"
                  >
                    GitHub <ExternalLink size={10} />
                  </a>
                </div>
              </div>
              <span className="text-xs opacity-50">{p.date}</span>
            </div>
            
            <p className="text-sm opacity-70 mb-4">{p.description}</p>
            
            <div className="mb-4">
              <p className="text-[10px] uppercase tracking-widest opacity-40 font-bold mb-2">Tech Stack</p>
              <div className="flex flex-wrap gap-2">
                {p.stack.map(s => (
                  <span 
                    key={s} 
                    className="px-2 py-1 text-xs bg-blue-500/20 text-blue-400 rounded-full"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <p className="text-[10px] uppercase tracking-widest opacity-40 font-bold mb-2">Key Highlights</p>
              <ul className="space-y-1">
                {p.bullets.map((bullet, i) => (
                  <li key={i} className="text-sm opacity-80 flex gap-2">
                    <span className="text-blue-400">•</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);
