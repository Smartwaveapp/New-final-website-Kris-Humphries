import type { NewsCategory } from '@/lib/news-constants';
import type { ReactNode } from 'react';

export interface NewsFrontmatter {
  title: string;
  date: string;
  category: NewsCategory;
  tags: string[];
  excerpt: string;
  heroImage: string;
}

export interface NewsSummary extends NewsFrontmatter {
  slug: string;
  formattedDate: string;
  readingTime: string;
}

export interface NewsPost extends NewsSummary {
  content: ReactNode;
}
