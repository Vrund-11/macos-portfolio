import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { RESUME_DATA } from '@/data/resume';
import { Theme } from '@/types';

interface AboutContentProps {
  theme?: Theme;
}

export const AboutContent: React.FC<AboutContentProps> = ({ theme = 'dark' }) => (
  <div className={`h-full p-8 flex flex-col items-center justify-center text-center overflow-auto custom-scrollbar ${theme === 'dark' ? 'bg-zinc-900 text-white' : 'bg-white text-gray-900'}`}>
    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 mb-6 shadow-2xl" />
    <h1 className="text-3xl font-black tracking-tight">{RESUME_DATA.name}</h1>
    <p className="text-lg opacity-60 mt-1">{RESUME_DATA.role}</p>
    <p className="max-w-md text-sm opacity-70 mt-6 leading-relaxed">{RESUME_DATA.summary}</p>
    
    <div className="flex gap-4 mt-8">
      <a 
        href={RESUME_DATA.contact.github} 
        target="_blank" 
        rel="noopener noreferrer"
        className="flex items-center gap-2 px-4 py-2 bg-zinc-800 text-white rounded-full hover:bg-zinc-700 transition-colors text-sm"
      >
        <Github size={16} /> Github
      </a>
      <a 
        href={RESUME_DATA.contact.linkedin} 
        target="_blank" 
        rel="noopener noreferrer"
        className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-500 transition-colors text-sm"
      >
        <Linkedin size={16} /> LinkedIn
      </a>
      <a 
        href={`mailto:${RESUME_DATA.contact.email}`}
        className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-full hover:bg-green-500 transition-colors text-sm"
      >
        <Mail size={16} /> Email
      </a>
    </div>
  </div>
);
