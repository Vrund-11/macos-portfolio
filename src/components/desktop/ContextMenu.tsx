import React from 'react';
import { Plus, Monitor } from 'lucide-react';
import { ContextMenuState as ContextMenuType } from '@/types';

interface ContextMenuProps {
  contextMenu: NonNullable<ContextMenuType>;
  onNewFolder: () => void;
  onChangeWallpaper: () => void;
}

export const ContextMenu: React.FC<ContextMenuProps> = ({
  contextMenu,
  onNewFolder,
  onChangeWallpaper,
}) => {
  return (
    <div 
      className="absolute bg-gray-900/90 backdrop-blur-3xl border border-white/10 rounded-2xl py-2 w-52 shadow-[0_20px_50px_rgba(0,0,0,0.5)] z-[99999] text-white text-xs pointer-events-auto overflow-hidden animate-in fade-in zoom-in-95 duration-100" 
      style={{ top: contextMenu.y, left: contextMenu.x }}
    >
      <div 
        className="px-4 py-2 hover:bg-blue-600 flex items-center gap-3 transition-colors cursor-pointer font-bold" 
        onClick={onNewFolder}
      >
        <Plus size={16} /> New Folder
      </div>
      <div className="h-[1px] bg-white/5 my-2" />
      <div 
        className="px-4 py-2 hover:bg-blue-600 flex items-center gap-3 transition-colors cursor-pointer font-bold" 
        onClick={onChangeWallpaper}
      >
        <Monitor size={16} /> Change Wallpaper
      </div>
    </div>
  );
};
