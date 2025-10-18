import type { Metadata } from 'next';
import { NewsList } from '@/components/news/NewsList';
import { getAllNewsPosts } from '@/lib/news';

export const metadata: Metadata = {
  title: 'News & Blog',
  description:
    'Discover the latest Forward Future Initiative press releases, mentorship highlights, and camp recaps.'
};

export default async function NewsPage() {
  const posts = await getAllNewsPosts();
  return <NewsList posts={posts} />;
}
