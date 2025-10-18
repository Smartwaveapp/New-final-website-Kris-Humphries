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
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.75rem',
            marginTop: '2rem'
          }}
        >
          <Link
            href="/news"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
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
          <Link
            href="/sponsorship"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '0.85rem 1.6rem',
              borderRadius: '999px',
              backgroundColor: '#ffffff',
              color: 'var(--color-accent)',
              fontWeight: 600,
              border: '1px solid rgba(29, 78, 216, 0.2)',
              boxShadow: 'var(--shadow-sm)'
            }}
          >
            Explore sponsorships
          </Link>
        </div>
      </div>
    </section>
  );
}
