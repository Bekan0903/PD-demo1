
import React from 'react';

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  category: 'Alert' | 'News' | 'Press Release';
  content: string;
  imageUrl?: string;
}

export interface MissingPerson {
  id: string;
  name: string;
  age: number;
  lastSeen: string;
  location: string;
  description: string;
  imageUrl: string;
}

export interface CrimeStat {
  month: string;
  theft: number;
  assault: number;
  fraud: number;
  other: number;
}

export interface NavLink {
  label: string;
  path: string;
  icon?: React.ReactNode;
}
