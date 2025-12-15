import { Folder, FileText, Image, Video, Music, Archive, Briefcase, User, Heart } from 'lucide-react';
export interface Category {
  id: string;
  name: string;
  icon: React.ElementType;
  fileCount: number;
}
export interface FolderData {
  id: string;
  name: string;
  icon: React.ElementType;
  categories: Category[];
}
export const mockData: FolderData[] = [
  {
    id: 'folder-work',
    name: 'Work Documents',
    icon: Briefcase,
    categories: [
      { id: 'cat-reports', name: 'Quarterly Reports', icon: FileText, fileCount: 12 },
      { id: 'cat-presentations', name: 'Presentations', icon: FileText, fileCount: 8 },
      { id: 'cat-invoices', name: 'Invoices', icon: FileText, fileCount: 45 },
      { id: 'cat-assets', name: 'Brand Assets', icon: Image, fileCount: 21 },
      { id: 'cat-archives', name: 'Archived Projects', icon: Archive, fileCount: 5 },
    ],
  },
  {
    id: 'folder-personal',
    name: 'Personal Files',
    icon: User,
    categories: [
      { id: 'cat-photos', name: 'Family Photos', icon: Image, fileCount: 258 },
      { id: 'cat-videos', name: 'Vacation Videos', icon: Video, fileCount: 15 },
      { id: 'cat-docs', name: 'Important Docs', icon: FileText, fileCount: 33 },
      { id: 'cat-recipes', name: 'Recipes', icon: Heart, fileCount: 50 },
    ],
  },
  {
    id: 'folder-media',
    name: 'Media Library',
    icon: Folder,
    categories: [
      { id: 'cat-music', name: 'My Music', icon: Music, fileCount: 1024 },
      { id: 'cat-movies', name: 'Movies', icon: Video, fileCount: 42 },
      { id: 'cat-podcasts', name: 'Podcasts', icon: Music, fileCount: 89 },
      { id: 'cat-wallpapers', name: 'Wallpapers', icon: Image, fileCount: 120 },
    ],
  },
];