import React from 'react';
import { Wifi, Battery, Search, Sun, Moon } from 'lucide-react';
import { Theme } from '@/types';

interface StatusBarProps {
  theme: Theme;
  activeAppName: string;
  isMobile: boolean;
  onToggleTheme: () => void;
}

export const StatusBar: React.FC<StatusBarProps> = ({
  theme,
  activeAppName,
  isMobile,
  onToggleTheme,
}) => {
  return (
    <div className={`h-8 flex items-center justify-between px-4 fixed top-0 w-full z-[10000] backdrop-blur-3xl ${theme === 'dark' ? 'bg-black/30 text-white' : 'bg-white/40 text-black'} pointer-events-auto shadow-md border-b border-black/10`}>
      <div className="flex gap-4 items-center">
        <span className="font-black text-lg cursor-pointer hover:opacity-70 active:scale-90 transition-all"></span>
        {!isMobile && <span className="font-black tracking-tight truncate">{activeAppName}</span>}
        {!isMobile && (
          <span className="opacity-60 hidden lg:inline font-bold uppercase text-[9px] tracking-[0.2em] ml-2">
            File Edit View Go Window Help
          </span>
        )}
        {isMobile && (
          <span className="font-black tracking-tighter text-sm">
            {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
        )}
      </div>
      <div className="flex gap-4 items-center font-bold">
        <Wifi size={14} className="opacity-70" />
        <Battery size={14} className="opacity-70" />
        {!isMobile && <Search size={14} className="opacity-70" />}
        <button 
          onClick={onToggleTheme} 
          className="p-1 hover:bg-white/10 rounded-lg transition-all outline-none active:scale-90"
        >
          {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
        </button>
        {!isMobile && (
          <span className="font-black tabular-nums whitespace-nowrap text-[11px]">
            {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
        )}
      </div>
    </div>
  );
};
