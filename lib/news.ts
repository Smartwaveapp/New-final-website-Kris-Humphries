import fs from 'node:fs/promises';
import path from 'node:path';
import matter from 'gray-matter';
import { compileMDX } from 'next-mdx-remote/rsc';
import readingTime from 'reading-time';
import { format, parseISO } from 'date-fns';
import { NEWS_CATEGORIES, type NewsCategory } from '@/lib/news-constants';
import type { NewsFrontmatter, NewsSummary, NewsPost } from '@/types/news';

export { NEWS_CATEGORIES } from '@/lib/news-constants';

const NEWS_DIRECTORY = path.join(process.cwd(), 'content', 'news');

export async function getNewsSlugs(): Promise<string[]> {
  const entries = await fs.readdir(NEWS_DIRECTORY);
  return entries
    .filter((entry) => entry.endsWith('.mdx'))
    .map((entry) => entry.replace(/\.mdx$/, ''));
}

function validateFrontmatter(data: Record<string, unknown>, slug: string): NewsFrontmatter {
  const { title, date, category, tags, excerpt, heroImage } = data;

  if (typeof title !== 'string') {
    throw new Error(`Post "${slug}" is missing a string title in its frontmatter.`);
  }
  if (typeof date !== 'string') {
    throw new Error(`Post "${slug}" is missing a date in its frontmatter.`);
  }
  if (Number.isNaN(Date.parse(date))) {
    throw new Error(
      `Post "${slug}" contains an invalid date. Please use an ISO 8601 format such as YYYY-MM-DD.`
    );
  }
  if (typeof category !== 'string' || !NEWS_CATEGORIES.includes(category as NewsCategory)) {
    throw new Error(
      `Post "${slug}" must include a category set to one of: ${NEWS_CATEGORIES.join(', ')}`
    );
  }
  if (!Array.isArray(tags) || tags.some((tag) => typeof tag !== 'string')) {
    throw new Error(`Post "${slug}" must include a tags array of strings.`);
  }
  if (typeof excerpt !== 'string') {
    throw new Error(`Post "${slug}" is missing an excerpt in its frontmatter.`);
  }
  if (typeof heroImage !== 'string') {
    throw new Error(`Post "${slug}" is missing a heroImage in its frontmatter.`);
  }

  return {
    title,
    date,
    category: category as NewsCategory,
    tags: tags as string[],
    excerpt,
    heroImage
  };
}

function createSummary(
  slug: string,
  frontmatter: NewsFrontmatter,
  body: string
): NewsSummary {
  const parsedDate = parseISO(frontmatter.date);
  const formattedDate = format(parsedDate, 'MMMM d, yyyy');
  const stats = readingTime(body);

  return {
    slug,
    ...frontmatter,
    formattedDate,
    readingTime: stats.text
  };
}

export async function getAllNewsPosts(): Promise<NewsSummary[]> {
  const slugs = await getNewsSlugs();

  const posts = await Promise.all(
    slugs.map(async (slug) => {
      const filePath = path.join(NEWS_DIRECTORY, `${slug}.mdx`);
      const source = await fs.readFile(filePath, 'utf8');
      const { data, content } = matter(source);
      const frontmatter = validateFrontmatter(data, slug);
      return createSummary(slug, frontmatter, content);
    })
  );

  return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export async function getNewsPostBySlug(slug: string): Promise<NewsPost | null> {
  try {
    const filePath = path.join(NEWS_DIRECTORY, `${slug}.mdx`);
    const source = await fs.readFile(filePath, 'utf8');
    const { data, content: body } = matter(source);
    const validatedFrontmatter = validateFrontmatter(data, slug);
    const { content } = await compileMDX({
      source,
      components: {},
      options: { parseFrontmatter: true }
    });

    return {
      slug,
      ...createSummary(slug, validatedFrontmatter, body),
      content
    };
  } catch (error) {
    console.error(`Failed to retrieve post with slug "${slug}":`, error);
    return null;
  }
}

export async function getRelatedNewsPosts(
  slug: string,
  category: NewsCategory
): Promise<NewsSummary[]> {
  const allPosts = await getAllNewsPosts();
  return allPosts.filter((post) => post.slug !== slug && post.category === category).slice(0, 3);
}
