import { Folder, FileText, Image, Video, Music, Archive, Briefcase, User, Heart, FolderOpen, FolderArchive, FolderKanban } from 'lucide-react';
export interface Category {
  id: string;
  name: string;
  icon: React.ElementType;
  fileCount: number;
}
export interface SubFolder {
  id: string;
  name: string;
  icon: React.ElementType;
  categories: Category[];
}
export interface FolderData {
  id: string;
  name: string;
  icon: React.ElementType;
  subfolders: SubFolder[];
}
export const mockData: FolderData[] = [
  {
    id: 'folder-work',
    name: 'Work Documents',
    icon: Briefcase,
    subfolders: [
      {
        id: 'sub-reports',
        name: 'Reports & Docs',
        icon: FileText,
        categories: [
          { id: 'cat-reports-q1', name: 'Q1 Quarterly Reports', icon: FileText, fileCount: 12 },
          { id: 'cat-presentations', name: 'Presentations', icon: FileText, fileCount: 8 },
          { id: 'cat-invoices', name: 'Invoices', icon: FileText, fileCount: 45 },
        ],
      },
      {
        id: 'sub-assets',
        name: 'Brand Assets',
        icon: Image,
        categories: [
          { id: 'cat-logos', name: 'Logos', icon: Image, fileCount: 15 },
          { id: 'cat-guidelines', name: 'Brand Guidelines', icon: FileText, fileCount: 2 },
          { id: 'cat-templates', name: 'Presentation Templates', icon: Image, fileCount: 4 },
        ],
      },
      {
        id: 'sub-archives',
        name: 'Archived Projects',
        icon: FolderArchive,
        categories: [
          { id: 'cat-project-alpha', name: 'Project Alpha', icon: Archive, fileCount: 150 },
          { id: 'cat-project-beta', name: 'Project Beta', icon: Archive, fileCount: 210 },
        ],
      },
    ],
  },
  {
    id: 'folder-personal',
    name: 'Personal Files',
    icon: User,
    subfolders: [
      {
        id: 'sub-media',
        name: 'Photos & Videos',
        icon: FolderOpen,
        categories: [
          { id: 'cat-photos-family', name: 'Family Photos', icon: Image, fileCount: 258 },
          { id: 'cat-videos-vacation', name: 'Vacation Videos', icon: Video, fileCount: 15 },
        ],
      },
      {
        id: 'sub-docs',
        name: 'Important Documents',
        icon: FileText,
        categories: [
          { id: 'cat-docs-personal', name: 'Personal Docs', icon: FileText, fileCount: 33 },
          { id: 'cat-recipes', name: 'Recipes', icon: Heart, fileCount: 50 },
        ],
      },
    ],
  },
  {
    id: 'folder-media-lib',
    name: 'Media Library',
    icon: Folder,
    subfolders: [
      {
        id: 'sub-music',
        name: 'Music Collection',
        icon: Music,
        categories: [
          { id: 'cat-music-favs', name: 'My Music', icon: Music, fileCount: 1024 },
          { id: 'cat-podcasts', name: 'Podcasts', icon: Music, fileCount: 89 },
        ],
      },
      {
        id: 'sub-visuals',
        name: 'Visual Media',
        icon: FolderKanban,
        categories: [
          { id: 'cat-movies', name: 'Movies', icon: Video, fileCount: 42 },
          { id: 'cat-wallpapers', name: 'Wallpapers', icon: Image, fileCount: 120 },
        ],
      },
    ],
  },
];