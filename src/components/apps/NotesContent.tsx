import React, { useState } from 'react';
import { Theme } from '@/types';

interface NotesContentProps {
  theme?: Theme;
}

export const NotesContent: React.FC<NotesContentProps> = ({ theme = 'dark' }) => {
  const [text, setText] = useState(
    "Vrund's Notes\n\n- Build real-time AI agents\n- Mastering Framer Motion animations\n- Optimization with Next.js 15\n- sheryians certificate attached ✅"
  );

  return (
    <div className={`h-full flex flex-col ${theme === 'dark' ? 'bg-zinc-900 text-white' : 'bg-amber-50 text-gray-900'}`}>
      <div className={`px-4 py-2 text-xs opacity-60 border-b ${theme === 'dark' ? 'border-white/10' : 'border-amber-200'}`}>
        TextEdit Format View
      </div>
      <textarea 
        value={text} 
        onChange={(e) => setText(e.target.value)} 
        className="flex-1 p-8 bg-transparent outline-none resize-none text-base leading-relaxed custom-scrollbar" 
        spellCheck="false" 
      />
    </div>
  );
};
