import React from 'react';
import { RESUME_DATA } from '@/data/resume';
import { Theme } from '@/types';

interface TerminalContentProps {
  theme?: Theme;
}

export const TerminalContent: React.FC<TerminalContentProps> = ({ theme = 'dark' }) => (
  <div className={`h-full p-5 font-mono text-sm overflow-auto custom-scrollbar leading-relaxed ${theme === 'dark' ? 'bg-black text-green-400' : 'bg-gray-100 text-gray-800'}`}>
    <p className="opacity-50">Session started: {new Date().toLocaleTimeString()}</p>
    <p className="mt-2"><span className="text-blue-400">➜</span> ~ whoami</p>
    <p className="text-yellow-400">{RESUME_DATA.name.toLowerCase().replace(' ', '')} --fullstack</p>
    <p className="mt-4"><span className="text-blue-400">➜</span> ~ cat skills.json</p>
    <pre className="text-cyan-400 whitespace-pre-wrap">
      {JSON.stringify(RESUME_DATA.skills, null, 2)}
    </pre>
    <p className="mt-4"><span className="text-blue-400">➜</span> ~ <span className="animate-pulse">█</span></p>
  </div>
);
