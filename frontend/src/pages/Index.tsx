import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Folder, User, FileText } from 'lucide-react';

import { StatusBar } from '@/components/statusbar/StatusBar';
import { Dock } from '@/components/dock/Dock';
import { DraggableWindow } from '@/components/desktop/DraggableWindow';
import { DesktopIcon } from '@/components/desktop/DesktopIcon';
import { ContextMenu } from '@/components/desktop/ContextMenu';

import { AboutContent } from '@/components/apps/AboutContent';
import { FinderContent } from '@/components/apps/FinderContent';
import { TerminalContent } from '@/components/apps/TerminalContent';
import { SafariContent } from '@/components/apps/SafariContent';
import { ChromeContent } from '@/components/apps/ChromeContent';
import { NotesContent } from '@/components/apps/NotesContent';
import { VSCodeContent } from '@/components/apps/VSCodeContent';
import { SpotifyContent } from '@/components/apps/SpotifyContent';
import { MailContent } from '@/components/apps/MailContent';

import { useWindowManager } from '@/hooks/useWindowManager';
import { useTheme } from '@/hooks/useTheme';
import { WALLPAPERS } from '@/data/wallpapers';
import { DesktopIcon as DesktopIconType, ContextMenuState } from '@/types';

const Index: React.FC = () => {
  const { theme, toggleTheme } = useTheme('dark');
  const [wallpaperIndex, setWallpaperIndex] = useState(0);
  const [activeAppName, setActiveAppName] = useState('Finder');
  const [contextMenu, setContextMenu] = useState<ContextMenuState>(null);
  const [isMobile, setIsMobile] = useState(false);

  const {
    windows,
    openWindow,
    focusWindow,
    closeWindow,
    minimizeWindow,
    maximizeWindow,
  } = useWindowManager([
    { id: 'about', title: 'About Me', content: <AboutContent />, x: 50, y: 50, zIndex: 10 }
  ]);

  const [desktopIcons, setDesktopIcons] = useState<DesktopIconType[]>([
    { id: 'projects', label: 'Projects', app: 'finder', icon: <Folder className="text-white fill-blue-400" />, bg: 'bg-blue-500', x: 20, y: 60 },
    { id: 'about', label: 'About Me', app: 'about', icon: <User className="text-white" />, bg: 'bg-gray-700', x: 20, y: 170 },
    { id: 'skills', label: 'Skills.json', app: 'terminal', icon: <FileText className="text-white" />, bg: 'bg-yellow-500', x: 20, y: 280 }
  ]);

  useEffect(() => {
    const checkSize = () => setIsMobile(window.innerWidth < 768);
    checkSize();
    window.addEventListener('resize', checkSize);
    return () => window.removeEventListener('resize', checkSize);
  }, []);

  const openApp = (appId: string, appLabel: string) => {
    let content: React.ReactElement;
    let title = appLabel;
    let width = 800;
    let height = 600;

    switch (appId) {
      case 'finder':
        content = <FinderContent />;
        title = 'Projects';
        break;
      case 'about':
        content = <AboutContent />;
        title = 'About Me';
        break;
      case 'terminal':
        content = <TerminalContent />;
        title = 'Terminal';
        break;
      case 'safari':
        content = <SafariContent />;
        title = 'Safari';
        width = 950;
        height = 700;
        break;
      case 'chrome':
        content = <ChromeContent />;
        title = 'Chrome';
        width = 1000;
        height = 750;
        break;
      case 'notes':
        content = <NotesContent />;
        title = 'Notes';
        width = 550;
        height = 500;
        break;
      case 'vscode':
        content = <VSCodeContent />;
        title = 'VS Code';
        width = 900;
        height = 650;
        break;
      case 'spotify':
        content = <SpotifyContent />;
        title = 'Spotify';
        width = 350;
        height = 500;
        break;
      case 'mail':
        content = <MailContent onClose={() => closeWindow(appId)} />;
        title = 'Mail';
        width = 600;
        height = 500;
        break;
      default:
        content = <div className="p-10 text-white opacity-40 font-mono text-sm leading-relaxed italic text-left">This folder is currently empty.</div>;
        title = appLabel || 'New Folder';
    }

    openWindow({
      id: appId,
      title,
      content,
      x: isMobile ? 0 : 100 + (windows.length * 30),
      y: isMobile ? 0 : 70 + (windows.length * 30),
      width,
      height,
      isMinimized: false,
      isMaximized: false,
    }, isMobile);
    setActiveAppName(title);
  };

  const handleFocusWindow = (id: string) => {
    focusWindow(id);
    const win = windows.find(w => w.id === id);
    if (win) setActiveAppName(win.title);
  };

  const handleDockToDesktop = (appId: string, label: string, point: { x: number; y: number }) => {
    if (point.y < window.innerHeight - 120) {
      const existing = desktopIcons.find(i => i.app === appId);
      if (!existing) {
        setDesktopIcons(prev => [...prev, {
          id: `shortcut-${Date.now()}`,
          label,
          app: appId,
          icon: <Folder className="text-white fill-blue-300" />,
          bg: 'bg-blue-600',
          x: Math.max(20, point.x - 40),
          y: Math.max(60, point.y - 40)
        }]);
      }
    }
  };

  const handleDesktopIconDragEnd = (id: string, x: number, y: number) => {
    setDesktopIcons(prev => prev.map(i => i.id === id ? { ...i, x, y } : i));
  };

  const handleNewFolder = () => {
    const name = prompt("Folder Name:", "Work Projects");
    if (name) {
      setDesktopIcons(prev => [...prev, {
        id: `folder-${Date.now()}`,
        label: name,
        app: 'folder',
        icon: <Folder className="text-white fill-blue-300" />,
        bg: 'bg-gray-600',
        x: 120,
        y: 60
      }]);
    }
    setContextMenu(null);
  };

  const handleChangeWallpaper = () => {
    setWallpaperIndex(i => (i + 1) % WALLPAPERS.length);
    setContextMenu(null);
  };

  return (
    <div 
      className="h-screen w-screen bg-cover bg-center overflow-hidden font-sans select-none relative transition-all duration-500 pointer-events-none"
      style={{ backgroundImage: `url(${WALLPAPERS[wallpaperIndex]})` }}
      onContextMenu={e => { 
        e.preventDefault(); 
        if (!isMobile) setContextMenu({ x: e.clientX, y: e.clientY }); 
      }}
      onClick={() => setContextMenu(null)}
    >
      {/* Status Bar */}
      <StatusBar 
        theme={theme} 
        activeAppName={activeAppName} 
        isMobile={isMobile} 
        onToggleTheme={toggleTheme} 
      />

      {/* Desktop Icons */}
      <div className="absolute inset-0 pointer-events-auto pt-8">
        {desktopIcons.map(icon => (
          <DesktopIcon
            key={icon.id}
            icon={icon}
            isMobile={isMobile}
            onOpen={openApp}
            onDragEnd={handleDesktopIconDragEnd}
          />
        ))}
      </div>

      {/* Windows */}
      <AnimatePresence>
        {windows.map(w => !w.isMinimized && (
          <DraggableWindow
            key={w.id}
            window={w}
            theme={theme}
            isMobile={isMobile}
            onClose={closeWindow}
            onFocus={handleFocusWindow}
            onMaximize={maximizeWindow}
            onMinimize={minimizeWindow}
          />
        ))}
      </AnimatePresence>

      {/* Context Menu */}
      {!isMobile && contextMenu && (
        <ContextMenu
          contextMenu={contextMenu}
          onNewFolder={handleNewFolder}
          onChangeWallpaper={handleChangeWallpaper}
        />
      )}

      {/* Dock */}
      <Dock
        windows={windows}
        isMobile={isMobile}
        onOpenApp={openApp}
        onCloseApp={closeWindow}
        onDockToDesktop={handleDockToDesktop}
      />

      {/* Global Styles */}
      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(128,128,128,0.4); border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        @media (max-width: 768px) {
          .custom-scrollbar::-webkit-scrollbar { width: 0px; }
        }
        ::selection { background: rgba(59, 130, 246, 0.5); color: white; }
      `}</style>
    </div>
  );
};

export default Index;
