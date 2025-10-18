import Link from 'next/link';

export default function HomePage() {
  return (
    <section
      style={{
        maxWidth: '1100px',
        margin: '0 auto',
        padding: '5rem 1.5rem',
        display: 'grid',
        gap: '2.5rem'
      }}
    >
      <div>
        <p
          style={{
            fontSize: '0.9rem',
            fontWeight: 600,
            color: 'var(--color-accent)',
            letterSpacing: '0.08em',
            textTransform: 'uppercase'
          }}
        >
          Forward Future Initiative
        </p>
        <h1
          style={{
            fontSize: 'clamp(2.25rem, 5vw, 3.5rem)',
            marginBottom: '1rem',
            letterSpacing: '-0.02em'
          }}
        >
          Empowering students through mentorship, immersive camps, and industry partnerships.
        </h1>
        <p
          style={{
            fontSize: '1.05rem',
            lineHeight: 1.6,
            color: 'var(--color-muted)'
          }}
        >
          Explore our news hub to catch up on press releases, event recaps, and stories that
          highlight our 2026 programming milestones.
        </p>
        <Link
          href="/news"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginTop: '2rem',
            padding: '0.85rem 1.6rem',
            borderRadius: '999px',
            backgroundColor: 'var(--color-accent)',
            color: '#ffffff',
            fontWeight: 600,
            boxShadow: 'var(--shadow-sm)'
          }}
        >
          Visit the News &amp; Blog
        </Link>
      </div>
    </section>
  );
}
