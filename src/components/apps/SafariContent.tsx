import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, RotateCcw, Lock, Github, Linkedin, ExternalLink, Award, Code, Briefcase } from 'lucide-react';
import { RESUME_DATA } from '@/data/resume';
import { Theme } from '@/types';

interface SafariContentProps {
  theme?: Theme;
}

export const SafariContent: React.FC<SafariContentProps> = ({ theme = 'dark' }) => {
  const [url, setUrl] = useState('vrundupadhyay.dev');
  const [view, setView] = useState<'google' | 'search-results' | 'portfolio'>('portfolio'); 

  const handleSearch = (q: string) => {
    const query = (q || '').toLowerCase();
    if (query.includes('youtube')) {
      setView('portfolio');
      setUrl('youtube.com');
    } else if (query.includes('vrundupadhyay.dev')) {
      setView('portfolio');
      setUrl('vrundupadhyay.dev');
    } else {
      setView('search-results');
      setUrl(`google.com/search?q=${encodeURIComponent(query)}`);
    }
  };

  return (
    <div className={`h-full flex flex-col overflow-hidden ${theme === 'dark' ? 'bg-zinc-900 text-white' : 'bg-gray-50 text-gray-900'}`}>
      {/* Browser Chrome */}
      <div className={`p-2 flex items-center gap-2 shrink-0 ${theme === 'dark' ? 'bg-zinc-800' : 'bg-gray-200'}`}>
        <div className="flex gap-1">
          <ArrowLeft size={14} className="opacity-50 cursor-pointer hover:opacity-100" onClick={() => setView('google')} />
          <ArrowRight size={14} className="opacity-50" />
          <RotateCcw size={14} className="opacity-50 cursor-pointer hover:opacity-100" onClick={() => handleSearch(url)} />
        </div>
        <div className={`flex-1 flex items-center rounded-lg px-4 py-1.5 text-sm ${theme === 'dark' ? 'bg-zinc-700' : 'bg-white border border-gray-300'}`}>
          <Lock size={12} className="text-green-500 mr-2" />
          <input 
            value={url} 
            onChange={(e) => setUrl(e.target.value)} 
            onKeyDown={e => e.key === 'Enter' && handleSearch(url)} 
            className="flex-1 outline-none text-center truncate bg-transparent"
          />
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto custom-scrollbar">
        {view === 'google' ? (
          <div className="flex flex-col items-center justify-center h-full gap-6 p-8">
            <h1 className="text-6xl font-bold bg-gradient-to-r from-blue-500 via-red-500 to-yellow-500 bg-clip-text text-transparent">
              Google
            </h1>
            <input 
              placeholder="Search..." 
              className={`w-full max-w-lg px-6 py-3 rounded-full border text-center ${theme === 'dark' ? 'bg-zinc-800 border-zinc-700' : 'bg-white border-gray-300'}`}
              onKeyDown={e => e.key === 'Enter' && handleSearch((e.target as HTMLInputElement).value)}
            />
          </div>
        ) : view === 'search-results' ? (
          <div className="p-8">
            <div 
              onClick={() => { setView('portfolio'); setUrl('vrundupadhyay.dev'); }} 
              className="cursor-pointer group"
            >
              <p className="text-blue-500 hover:underline font-medium">vrundupadhyay.dev</p>
              <h3 className="text-lg font-bold group-hover:text-blue-500 transition-colors">
                Vrund Upadhyay - Full Stack Developer Portfolio
              </h3>
              <p className="text-sm opacity-70 mt-1">
                Building AI-enabled web applications using React, Next.js, and Node.js. Experience with Mistral, OpenAI, and real-time systems.
              </p>
            </div>
          </div>
        ) : (
          <div className="p-6 md:p-10 space-y-10">
            {/* Hero */}
            <div className="text-center py-10">
              <h1 className="text-4xl md:text-5xl font-black tracking-tight">{RESUME_DATA.name}</h1>
              <p className="text-xl opacity-70 mt-2">{RESUME_DATA.role}</p>
              <div className="flex justify-center gap-4 mt-6">
                <a href={RESUME_DATA.contact.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-zinc-800 text-white rounded-full hover:bg-zinc-700 transition-colors">
                  <Github size={16} /> GitHub
                </a>
                <a href={RESUME_DATA.contact.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-500 transition-colors">
                  <Linkedin size={16} /> LinkedIn
                </a>
              </div>
            </div>

            {/* Skills */}
            <div>
              <h2 className="text-xl font-bold flex items-center gap-2 mb-4">
                <Code size={20} /> Technical Skills
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {Object.entries(RESUME_DATA.skills).map(([category, items]) => (
                  <div key={category} className={`p-4 rounded-xl ${theme === 'dark' ? 'bg-zinc-800' : 'bg-white shadow-md'}`}>
                    <h3 className="text-sm font-bold uppercase tracking-wider opacity-60 mb-2">
                      {category.replace('_', ' & ')}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {items.map(skill => (
                        <span key={skill} className="px-2 py-1 text-xs bg-blue-500/20 text-blue-400 rounded-full">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Projects */}
            <div>
              <h2 className="text-xl font-bold flex items-center gap-2 mb-4">
                <Briefcase size={20} /> Projects
              </h2>
              <div className="space-y-6">
                {RESUME_DATA.projects.map(p => (
                  <div key={p.id} className={`p-6 rounded-xl ${theme === 'dark' ? 'bg-zinc-800' : 'bg-white shadow-md'}`}>
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-lg font-bold">{p.title}</h3>
                      <span className="text-xs opacity-50">{p.date}</span>
                    </div>
                    <p className="text-sm opacity-70 mb-4">{p.description}</p>
                    <ul className="space-y-1 mb-4">
                      {p.bullets.map((b, i) => (
                        <li key={i} className="text-sm opacity-80">• {b}</li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div className="flex flex-wrap gap-2">
                        {p.stack.map(s => (
                          <span key={s} className="px-2 py-1 text-xs bg-green-500/20 text-green-400 rounded-full">
                            {s}
                          </span>
                        ))}
                      </div>
                      <a href={p.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-sm text-blue-400 hover:underline">
                        Repository <ExternalLink size={12} />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div>
              <h2 className="text-xl font-bold flex items-center gap-2 mb-4">
                <Award size={20} /> Certifications
              </h2>
              <div className={`p-6 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-4 ${theme === 'dark' ? 'bg-zinc-800' : 'bg-white shadow-md'}`}>
                <div>
                  <h3 className="font-bold">{RESUME_DATA.certification.title}</h3>
                  <p className="text-sm opacity-60">{RESUME_DATA.certification.school} • Sep 2025</p>
                </div>
                <a 
                  href={RESUME_DATA.certification.link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-yellow-500 text-black font-bold text-xs rounded-full hover:bg-yellow-400 transition-colors uppercase tracking-wider"
                >
                  VIEW CERTIFICATE
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
