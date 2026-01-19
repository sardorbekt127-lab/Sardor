import React from 'react';

export type Platform = 'Windows' | 'Android' | 'macOS' | 'iOS';

export interface AppData {
  id: string;
  name: string;
  developer: string;
  version: string;
  platform: Platform;
  iconUrl: string;
  rating: number;
  downloads: string;
  description: string;
  shortDescription: string;
  tags: string[];
  lastUpdated: string;
  screenshots: string[];
  size: string;
}

export interface BookData {
  id: string;
  title: string;
  author: string;
  language: string;
  coverUrl: string;
}

export interface ArchitectureTopic {
  id: string;
  title: string;
  icon: React.ReactNode;
  summary: string;
  details: string;
}

export enum View {
  HOME = 'HOME',
  DETAILS = 'DETAILS',
  UPLOAD = 'UPLOAD',
  ARCHITECTURE = 'ARCHITECTURE',
  BOOKS = 'BOOKS'
}