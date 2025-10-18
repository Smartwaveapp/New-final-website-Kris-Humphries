import Link from 'next/link';
import styles from './RelatedPosts.module.css';
import type { NewsSummary } from '@/types/news';

interface RelatedPostsProps {
  posts: NewsSummary[];
}

export function RelatedPosts({ posts }: RelatedPostsProps) {
  if (posts.length === 0) {
    return null;
  }

  return (
    <section className={styles.relatedSection} aria-labelledby="related-posts-heading">
      <h2 id="related-posts-heading" className={styles.relatedHeading}>
        Related stories
      </h2>
      <div className={styles.relatedGrid}>
        {posts.map((post) => (
          <Link key={post.slug} href={`/news/${post.slug}`} className={styles.relatedCard}>
            <span className={styles.relatedCategory}>{post.category}</span>
            <span className={styles.relatedTitle}>{post.title}</span>
            <span className={styles.relatedMeta}>
              {post.formattedDate} • {post.readingTime}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default RelatedPosts;
