'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import styles from './NewsList.module.css';
import { ALL_NEWS_FILTERS } from '@/lib/news-constants';
import type { NewsSummary } from '@/types/news';

const FILTERS = ALL_NEWS_FILTERS;

export interface NewsListProps {
  posts: NewsSummary[];
}

export function NewsList({ posts }: NewsListProps) {
  const [activeFilter, setActiveFilter] = useState<(typeof FILTERS)[number]>('All');

  const filteredPosts = useMemo(() => {
    if (activeFilter === 'All') {
      return posts;
    }
    return posts.filter((post) => post.category === activeFilter);
  }, [activeFilter, posts]);

  return (
    <section className={styles.container}>
      <div className={styles.intro}>
        <p className={styles.eyebrow}>News &amp; Blog</p>
        <h1 className={styles.title}>Press releases and event recaps</h1>
        <p className={styles.subtitle}>
          Follow our journey as we expand mentorship, celebrate the success of our immersive camps,
          and share the headlines that spotlight Forward Future Initiative.
        </p>
      </div>

      <div className={styles.filters} aria-label="Filter news by category">
        {FILTERS.map((filter) => {
          const isActive = filter === activeFilter;
          return (
            <button
              key={filter}
              type="button"
              aria-pressed={isActive}
              className={`${styles.filterButton}${isActive ? ` ${styles.activeFilter}` : ''}`}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          );
        })}
      </div>

      {filteredPosts.length === 0 ? (
        <div className={styles.emptyState}>
          No posts match this filter yet. Check back soon for more updates.
        </div>
      ) : (
        <div className={styles.grid}>
          {filteredPosts.map((post) => (
            <Link key={post.slug} href={`/news/${post.slug}`} className={styles.card}>
              <div
                className={styles.hero}
                style={{
                  backgroundImage: `url(${post.heroImage})`
                }}
                aria-hidden="true"
              />
              <div className={styles.cardBody}>
                <span className={styles.category}>{post.category}</span>
                <h2 className={styles.cardTitle}>{post.title}</h2>
                <p className={styles.excerpt}>{post.excerpt}</p>
                <div className={styles.meta}>
                  <span>{post.formattedDate}</span>
                  <span className={styles.metaDot} />
                  <span>{post.readingTime}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}

export default NewsList;
