import React, { useState } from 'react';
import { Theme } from '@/types';

interface NotesContentProps {
  theme?: Theme;
}

export const NotesContent: React.FC<NotesContentProps> = ({ theme = 'dark' }) => {
  const [text, setText] = useState(
    `Vrund's Engineering Notes\n\n──────────────────────\n\n📌 Core Philosophy:\n"Document first, code second."\n"Architecture before features."\n"Ship to learn."\n\n──────────────────────\n\n🚀 Current Focus:\n• Building Postik Aahar (Multi-Tenant SaaS)\n• Interning at Canovet & Hubbl simultaneously\n• Integrating Gemini 2.0 Flash for AI pipelines\n• Learning Turborepo monorepo patterns\n\n──────────────────────\n\n📊 Systems Shipped:\n• 400+ REST endpoints designed\n• 50+ database tables architected\n• 3 developers mentored\n• 5+ projects in production\n\n──────────────────────\n\n🎯 Looking For:\n• Full-Stack / Backend / SDE roles\n• AI/ML / Gen AI engineer positions\n• Associate PM opportunities\n• Remote or Ahmedabad-based`
  );

  return (
    <div className={`h-full flex flex-col ${
      theme === 'dark' ? 'bg-[#1c1c1e] text-white' : 'bg-[#FFFEF5] text-zinc-900'
    }`}>
      <div className={`px-4 py-2 text-xs font-semibold border-b flex items-center justify-between ${
        theme === 'dark' ? 'border-white/10 text-zinc-400 bg-[#2c2c2e]' : 'border-amber-200 text-amber-600 bg-amber-50'
      }`}>
        <span>Notes</span>
        <span className="opacity-50">All Notes</span>
      </div>
      <textarea 
        value={text} 
        onChange={(e) => setText(e.target.value)} 
        className="flex-1 p-6 bg-transparent outline-none resize-none text-sm leading-relaxed custom-scrollbar font-mono" 
        spellCheck="false" 
      />
    </div>
  );
};
