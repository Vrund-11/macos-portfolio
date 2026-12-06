import { useState, useCallback, useRef } from 'react';
import { WindowState } from '@/types';

export const useWindowManager = (initialWindows: WindowState[] = []) => {
  const [windows, setWindows] = useState<WindowState[]>(initialWindows);
  const zIndexRef = useRef(10);

  const focusWindow = useCallback((id: string) => {
    const nextZ = ++zIndexRef.current;
    setWindows(prev => prev.map(w =>
      w.id === id
        ? { ...w, zIndex: nextZ, isMinimized: false }
        : w
    ));
  }, []);

  const openWindow = useCallback((window: Omit<WindowState, 'zIndex'>, isMobile: boolean) => {
    let existed = false;
    const nextZ = ++zIndexRef.current;
    setWindows(prev => {
      if (prev.some(w => w.id === window.id)) {
        existed = true;
        return prev.map(w =>
          w.id === window.id
            ? { ...w, zIndex: nextZ, isMinimized: false }
            : w
        );
      }
      return [...prev, {
        ...window,
        zIndex: nextZ,
        x: isMobile ? 0 : window.x,
        y: isMobile ? 0 : window.y,
        hideHeader: isMobile && window.id === 'mail',
      }];
    });
    return existed;
  }, []);

  const closeWindow = useCallback((id: string) => {
    setWindows(prev => prev.filter(w => w.id !== id));
  }, []);

  const minimizeWindow = useCallback((id: string) => {
    setWindows(prev => prev.map(w =>
      w.id === id ? { ...w, isMinimized: true } : w
    ));
  }, []);

  const maximizeWindow = useCallback((id: string) => {
    setWindows(prev => prev.map(w =>
      w.id === id ? { ...w, isMaximized: !w.isMaximized } : w
    ));
  }, []);

  return {
    windows,
    setWindows,
    openWindow,
    focusWindow,
    closeWindow,
    minimizeWindow,
    maximizeWindow,
  };
};
