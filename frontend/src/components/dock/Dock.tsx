import React from 'react';
import { motion } from 'framer-motion';
import { Folder, Globe, Terminal, Edit3, Code, Music, Mail, Trash2, Layout } from 'lucide-react';
import { AppIcon } from '@/components/shared/AppIcon';
import { WindowState } from '@/types';

interface DockApp {
  id: string;
  label: string;
  icon: React.ReactElement;
  bg: string;
}

const DOCK_APPS: DockApp[] = [
  { id: 'finder', label: 'Finder', icon: <Folder className="text-white fill-white/20" />, bg: 'bg-blue-500' },
  { id: 'safari', label: 'Safari', icon: <Globe className="text-white" />, bg: 'bg-blue-400' },
  { id: 'chrome', label: 'Chrome', icon: <Layout className="text-white" />, bg: 'bg-gradient-to-tr from-yellow-400 via-red-500 to-green-500' },
  { id: 'terminal', label: 'Terminal', icon: <Terminal className="text-white" />, bg: 'bg-gray-800' },
  { id: 'notes', label: 'Notes', icon: <Edit3 className="text-white" />, bg: 'bg-yellow-500' },
  { id: 'vscode', label: 'VS Code', icon: <Code className="text-white" />, bg: 'bg-blue-700' },
  { id: 'spotify', label: 'Spotify', icon: <Music className="text-white" />, bg: 'bg-green-600' },
  { id: 'mail', label: 'Mail', icon: <Mail className="text-white" />, bg: 'bg-blue-600' },
];

interface DockProps {
  windows: WindowState[];
  isMobile: boolean;
  onOpenApp: (appId: string, label: string) => void;
  onCloseApp: (appId: string) => void;
  onDockToDesktop: (appId: string, label: string, point: { x: number; y: number }) => void;
}

export const Dock: React.FC<DockProps> = ({
  windows,
  isMobile,
  onOpenApp,
  onCloseApp,
  onDockToDesktop,
}) => {
  return (
    <div className={`fixed bottom-3 md:bottom-5 left-1/2 -translate-x-1/2 flex items-end ${isMobile ? 'gap-1.5 px-3 py-2 w-[98%] max-w-[98%] justify-between' : 'gap-2.5 p-2.5'} rounded-[24px] md:rounded-[24px] border border-white/20 backdrop-blur-3xl bg-white/10 z-[10000] pointer-events-auto transition-all shadow-[0_15px_35px_rgba(0,0,0,0.3)]`}>
      {DOCK_APPS.map(app => (
        <motion.div 
          key={app.id} 
          drag={!isMobile} 
          dragMomentum={false}
          onDragEnd={(_, info) => onDockToDesktop(app.id, app.label, info.point)}
          whileHover={!isMobile ? { scale: 1.3, y: -15 } : { scale: 0.95 }} 
          whileTap={{ scale: 0.9 }}
          onClick={() => onOpenApp(app.id, app.label)} 
          className={`${isMobile ? 'w-8 h-8' : 'w-12 h-12'} cursor-pointer shadow-2xl relative group shrink-0 transition-transform`}
        >
          <AppIcon bgGradient={app.bg} icon={app.icon} />
          {/* Active indicator */}
          {windows.some(w => w.id === app.id) && (
            <div className="w-1.5 h-1.5 bg-white rounded-full mx-auto mt-2 shadow-[0_0_10px_#fff]" />
          )}
          {/* Minimized close button */}
          {!isMobile && windows.some(w => w.id === app.id && w.isMinimized) && (
            <div 
              className="absolute -top-2 -right-1 w-5 h-5 bg-red-500 border-2 border-black/20 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all shadow-lg active:scale-75 cursor-pointer z-[100]" 
              onClick={(e) => { e.stopPropagation(); onCloseApp(app.id); }}
            >
              <span className="text-white text-[10px] font-bold">×</span>
            </div>
          )}
        </motion.div>
      ))}
      
      {!isMobile && (
        <>
          <div className="w-[1.5px] h-10 bg-white/10 mx-2 self-center rounded-full" />
          <div className="w-12 h-12 cursor-pointer opacity-40 hover:opacity-100 transition-all hover:scale-110 active:scale-95 group">
            <AppIcon bgGradient="bg-gray-800" icon={<Trash2 className="text-white opacity-60 group-hover:opacity-100" />} />
          </div>
        </>
      )}
    </div>
  );
};
