
import React from 'react';
import { Shield, FileText, Users, Phone } from 'lucide-react';
import { NewsItem, MissingPerson, CrimeStat } from './types';

export const APP_NAME = "Nifas Silk Lafto Sub-City Police";

export const MOCK_NEWS: NewsItem[] = [
  {
    id: '1',
    title: 'አዲስ የማህበረሰብ ፖሊስ አገልግሎት ተጀመረ',
    date: 'ጥቅምት 14, 2016',
    category: 'News',
    content: 'በክፍለ ከተማው የአካባቢን ሰላም ለማስጠበቅ አዲስ የሰፈር ጥበቃ ፕሮግራም ተግባራዊ ተደርጓል።',
    imageUrl: 'https://picsum.photos/seed/police1/800/400'
  },
  {
    id: '2',
    title: 'የትራፊክ ማስጠንቀቂያ፡ የጀሞ አካባቢ ግንባታ',
    date: 'ጥቅምት 13, 2016',
    category: 'Alert',
    content: 'በጀሞ 1 አካባቢ የመንገድ ጥገና እየተካሄደ ስለሆነ ለትራፊክ መዘግየት ሊኖር እንደሚችል እንገልጻለን።',
    imageUrl: 'https://picsum.photos/seed/police2/800/400'
  }
];

export const MOCK_MISSING: MissingPerson[] = [
  {
    id: 'm1',
    name: 'አበበ በቀለ',
    age: 14,
    lastSeen: 'ጥቅምት 10, 2016',
    location: 'ላፍቶ ሞል አካባቢ',
    description: 'ሰማያዊ የትምህርት ቤት ዩኒፎርም የለበሰ። ቁመቱ 1.5 ሜትር አካባቢ ነው።',
    imageUrl: 'https://picsum.photos/seed/m1/300/300'
  },
  {
    id: 'm2',
    name: 'ሃና ተስፋዬ',
    age: 68,
    lastSeen: 'ጥቅምት 12, 2016',
    location: 'ለቡ መብራት ኃይል',
    description: 'ነጭ ነጠላ የለበሱ። የመርሳት ችግር ሊኖርባቸው ይችላል።',
    imageUrl: 'https://picsum.photos/seed/m2/300/300'
  }
];

export const CRIME_STATS: CrimeStat[] = [
  { month: 'ግንቦት', theft: 45, assault: 12, fraud: 8, other: 15 },
  { month: 'ሰኔ', theft: 38, assault: 15, fraud: 10, other: 12 },
  { month: 'ሐምሌ', theft: 42, assault: 10, fraud: 5, other: 20 },
  { month: 'ነሐሴ', theft: 50, assault: 18, fraud: 12, other: 10 },
  { month: 'መስከረም', theft: 30, assault: 9, fraud: 7, other: 14 },
];
