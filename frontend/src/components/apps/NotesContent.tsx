import React, { useState } from 'react';
import { Theme } from '@/types';

interface NotesContentProps {
  theme?: Theme;
}

export const NotesContent: React.FC<NotesContentProps> = ({ theme = 'dark' }) => {
  const [text, setText] = useState(
    `Vrund's Engineering Notes\n\n──────────────────────\n\n📌 Core Philosophy:\n"Document first, code second."\n"Architecture before features."\n"Ship to learn."\n\n──────────────────────\n\n🚀 Current Focus:\n• Full-Stack Developer @ Clenzey (PostGIS dispatch, Razorpay payroll, AWS ECS)\n• SupportPilot (6-service AI support desk, GraphQL, Kubernetes, 658+ tests)\n• Poshtik Aahar (Turborepo Restaurant OS, 172 endpoints, 9-state SSE)\n• B.Tech AI & ML Graduate (Silver Oak University, Jun 2026)\n\n──────────────────────\n\n📊 Systems Shipped:\n• ~1 year production experience (200-user, 5-partner zero-downtime pilot)\n• 300+ REST & GraphQL endpoints designed\n• 60+ database tables & models architected\n• 5 interns mentored across engineering & testing\n\n──────────────────────\n\n🎯 Looking For:\n• Full-Stack / Backend / SDE roles\n• AI/ML / Gen AI engineer positions\n• Associate PM opportunities\n• Ahmedabad or Remote`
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
