import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import styles from './PostPage.module.css';
import { getAllNewsPosts, getNewsPostBySlug, getRelatedNewsPosts } from '@/lib/news';
import type { NewsPost } from '@/types/news';
import RelatedPosts from '@/components/news/RelatedPosts';

type PageParams = {
  params: {
    slug: string;
  };
};

const CANONICAL_ORIGIN = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://forwardfuture.example.com';

export async function generateStaticParams() {
  const posts = await getAllNewsPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageParams): Promise<Metadata> {
  const post = await getNewsPostBySlug(params.slug);
  if (!post) {
    return {
      title: 'News & Blog'
    };
  }

  const canonical = `${CANONICAL_ORIGIN}/news/${post.slug}`;

  return {
    title: `${post.title} | News & Blog`,
    description: post.excerpt,
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.excerpt,
      publishedTime: new Date(post.date).toISOString(),
      url: canonical,
      images: [
        {
          url: post.heroImage,
          width: 1200,
          height: 675,
          alt: post.title
        }
      ]
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
      images: [post.heroImage]
    },
    alternates: {
      canonical
    }
  };
}

function buildShareLinks(post: NewsPost) {
  const permalink = `${CANONICAL_ORIGIN}/news/${post.slug}`;
  const shareUrl = encodeURIComponent(permalink);
  const shareText = encodeURIComponent(post.title);
  const emailBody = encodeURIComponent(`Check out this story from Forward Future Initiative: ${permalink}`);

  return [
    {
      label: 'Share on X (Twitter)',
      href: `https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareText}`
    },
    {
      label: 'Share on LinkedIn',
      href: `https://www.linkedin.com/shareArticle?mini=true&url=${shareUrl}&title=${shareText}`
    },
    {
      label: 'Share via Email',
      href: `mailto:?subject=${shareText}&body=${emailBody}`
    }
  ];
}

export default async function NewsPostPage({ params }: PageParams) {
  const post = await getNewsPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  const related = await getRelatedNewsPosts(post.slug, post.category);
  const shareLinks = buildShareLinks(post);

  return (
    <article className={styles.article}>
      <p className={styles.eyebrow}>{post.category}</p>
      <h1 className={styles.title}>{post.title}</h1>
      <div className={styles.meta}>
        <span>{post.formattedDate}</span>
        <span className={styles.metaDot} />
        <span>{post.readingTime}</span>
      </div>
      <div
        className={styles.hero}
        style={{
          backgroundImage: `url(${post.heroImage})`
        }}
        aria-label={`Hero image for ${post.title}`}
        role="img"
      />

      <div className={styles.tags}>
        {post.tags.map((tag) => (
          <span key={tag} className={styles.tag}>
            #{tag}
          </span>
        ))}
      </div>

      <div className={`${styles.mdx} mdx-content`}>{post.content}</div>

      <div className={styles.share}>
        <p className={styles.shareHeading}>Share this story</p>
        <div className={styles.shareLinks}>
          {shareLinks.map((link) => (
            <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" className={styles.shareLink}>
              {link.label}
            </a>
          ))}
        </div>
      </div>

      <RelatedPosts posts={related} />
    </article>
  );
}
