import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { X, Minus, Maximize2, ChevronLeft } from 'lucide-react';
import { WindowState, Theme } from '@/types';

interface DraggableWindowProps {
  window: WindowState;
  onClose: (id: string) => void;
  onFocus: (id: string) => void;
  onMaximize: (id: string) => void;
  onMinimize: (id: string) => void;
  theme: Theme;
  isMobile: boolean;
}

export const DraggableWindow: React.FC<DraggableWindowProps> = ({
  window,
  onClose,
  onFocus,
  onMaximize,
  onMinimize,
  theme,
  isMobile,
}) => {
  const isMaximized = window.isMaximized || isMobile;
  const [size, setSize] = useState({ w: window.width || 800, h: window.height || 600 });
  const isResizing = useRef(false);

  const startResize = (e: React.MouseEvent) => {
    if (isMaximized) return;
    e.preventDefault();
    e.stopPropagation();
    isResizing.current = true;
    
    const startX = e.clientX;
    const startY = e.clientY;
    const startWidth = size.w;
    const startHeight = size.h;

    const onMouseMove = (moveEvent: MouseEvent) => {
      if (!isResizing.current) return;
      const newWidth = Math.max(350, startWidth + (moveEvent.clientX - startX));
      const newHeight = Math.max(250, startHeight + (moveEvent.clientY - startY));
      setSize({ w: newWidth, h: newHeight });
    };

    const onMouseUp = () => {
      isResizing.current = false;
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseup', onMouseUp);
    };

    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseup', onMouseUp);
  };

  return (
    <motion.div
      drag={!isMaximized} 
      dragMomentum={false}
      initial={isMobile ? { y: '100%' } : { scale: 0.9, opacity: 0, x: window.x, y: window.y }}
      animate={isMaximized 
        ? { x: 0, y: isMobile ? 32 : 32, width: '100vw', height: isMobile ? 'calc(100vh - 32px)' : 'calc(100vh - 32px)', borderRadius: 0, scale: 1, opacity: 1 } 
        : { x: window.x, y: window.y, width: size.w, height: size.h, borderRadius: 12, scale: 1, opacity: 1 }
      }
      exit={isMobile ? { y: '100%' } : { scale: 0.9, opacity: 0 }}
      transition={{ type: 'spring', stiffness: 350, damping: 35 }}
      className={`absolute shadow-[0_30px_100px_rgba(0,0,0,0.4)] flex flex-col overflow-hidden border ${theme === 'dark' ? 'bg-[#1e1e1e] border-white/10' : 'bg-white border-black/10'} pointer-events-auto`}
      style={{ zIndex: window.zIndex }} 
      onMouseDown={() => onFocus(window.id)}
    >
      {/* Window Header */}
      {!window.hideHeader && (
      <div 
        className={`h-11 md:h-10 flex items-center px-4 justify-between shrink-0 ${theme === 'dark' ? 'bg-[#2d2d2d]' : 'bg-gray-100'} cursor-default border-b ${theme === 'dark' ? 'border-white/5' : 'border-black/5'} select-none shadow-sm`} 
        onDoubleClick={() => onMaximize(window.id)}
      >
        <div className="flex gap-2 items-center">
          {isMobile ? (
            <button 
              onClick={(e) => { e.stopPropagation(); onClose(window.id); }} 
              className="text-blue-500 bg-white/10 rounded-full px-3 py-1 flex items-center gap-1 text-sm font-bold active:opacity-50 transition-all border border-blue-500/20 shadow-sm"
              style={{ paddingRight: '12px' }}
            >
              <ChevronLeft size={18}/> Back
            </button>
          ) : (
            <>
              <button 
                onClick={(e) => { e.stopPropagation(); onClose(window.id); }} 
                className="w-3.5 h-3.5 rounded-full bg-[#FF5F56] border border-black/10 flex items-center justify-center group hover:bg-red-600 shadow-inner"
              >
                <X size={8} className="opacity-0 group-hover:opacity-60 text-black" />
              </button>
              <button 
                onClick={(e) => { e.stopPropagation(); onMinimize(window.id); }} 
                className="w-3.5 h-3.5 rounded-full bg-[#FFBD2E] border border-black/10 flex items-center justify-center group hover:bg-yellow-600 shadow-inner"
              >
                <Minus size={8} className="opacity-0 group-hover:opacity-60 text-black" />
              </button>
              <button 
                onClick={(e) => { e.stopPropagation(); onMaximize(window.id); }} 
                className="w-3.5 h-3.5 rounded-full bg-[#28C840] border border-black/10 flex items-center justify-center group hover:bg-green-600 shadow-inner"
              >
                <Maximize2 size={8} className="opacity-0 group-hover:opacity-60 text-black" />
              </button>
            </>
          )} 
        </div>
        <span className={`text-xs md:text-sm font-bold flex-1 text-center pr-12 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
          {window.title}
        </span>
      </div>
      )}

      {/* Window Content */}
      <div className="flex-1 overflow-auto relative bg-white">
          {window.content} 
          
          {/* Resize Handle */}
          {!isMaximized && (
            <div 
              className="absolute bottom-0 right-0 w-4 h-4 cursor-se-resize z-50 flex items-end justify-end p-0.5 opacity-50 hover:opacity-100"
              onMouseDown={startResize}
            >
               <svg viewBox="0 0 6 6" className="w-2 h-2 fill-current text-gray-400">
                  <path d="M6 6L6 0L0 6Z" />
               </svg>
            </div>
          )}
      </div>
    </motion.div>
  );
};
