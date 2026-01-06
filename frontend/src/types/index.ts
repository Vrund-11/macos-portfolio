import { ReactElement } from 'react';

export interface WindowState {
  id: string;
  title: string;
  content: ReactElement;
  x: number;
  y: number;
  zIndex: number;
  width?: number;
  height?: number;
  isMinimized?: boolean;
  isMaximized?: boolean;
  hideHeader?: boolean;
}

export interface DesktopIcon {
  id: string;
  label: string;
  app: string;
  icon: ReactElement;
  bg: string;
  x: number;
  y: number;
}

export interface Song {
  id: number;
  title: string;
  artist: string;
  url: string;
  cover: string;
}

export interface Project {
  id: string;
  title: string;
  date: string;
  github: string;
  description: string;
  stack: string[];
  bullets: string[];
}

export interface Certification {
  title: string;
  school: string;
  link: string;
}

export interface ResumeData {
  name: string;
  role: string;
  location: string;
  contact: {
    email: string;
    phone: string;
    github: string;
    linkedin: string;
  };
  certification: Certification;
  summary: string;
  skills: {
    languages: string[];
    frontend: string[];
    backend: string[];
    databases: string[];
    ai_automation: string[];
    tools: string[];
  };
  projects: Project[];
}

export type ContextMenuState = {
  x: number;
  y: number;
} | null;

export type Theme = 'dark' | 'light';
