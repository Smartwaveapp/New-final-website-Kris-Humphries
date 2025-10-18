import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Donate',
  description: 'Support Forward Future Initiative with a secure contribution and fund mentorship, scholarships, and innovation camps.'
};

export default function DonatePage() {
  return (
    <section
      style={{
        maxWidth: '900px',
        margin: '0 auto',
        padding: '4rem 1.5rem 6rem',
        display: 'grid',
        gap: '2rem'
      }}
    >
      <div
        style={{
          backgroundColor: 'var(--color-surface)',
          borderRadius: 'var(--border-radius-md)',
          padding: '2.5rem',
          boxShadow: 'var(--shadow-sm)',
          border: '1px solid rgba(15, 23, 42, 0.08)',
          display: 'grid',
          gap: '1.5rem'
        }}
      >
        <div>
          <p
            style={{
              fontSize: '0.85rem',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              color: 'var(--color-accent)'
            }}
          >
            Verified giving
          </p>
          <h1
            style={{
              fontSize: 'clamp(2rem, 4vw, 2.8rem)',
              letterSpacing: '-0.02em',
              margin: '0.4rem 0 0.75rem'
            }}
          >
            Fuel scholarships, mentorship, and national innovation camps.
          </h1>
          <p
            style={{
              fontSize: '1rem',
              lineHeight: 1.7,
              color: 'var(--color-muted)',
              margin: 0
            }}
          >
            Every donation supports first-generation students with access to industry mentors, travel stipends, and equipment needed to
            bring their ideas to life. Gifts are tax deductible and processed through our verified financial partner.
          </p>
        </div>
        <div
          style={{
            borderRadius: 'var(--border-radius-md)',
            background: 'linear-gradient(135deg, rgba(29, 78, 216, 0.1), rgba(37, 99, 235, 0.18))',
            padding: '2rem',
            display: 'grid',
            gap: '1rem'
          }}
        >
          <h2
            style={{
              fontSize: '1.3rem',
              margin: 0
            }}
          >
            Bank transfer details
          </h2>
          <ul
            style={{
              listStyle: 'none',
              padding: 0,
              margin: 0,
              display: 'grid',
              gap: '0.6rem',
              fontFamily: '"IBM Plex Mono", Menlo, monospace',
              fontSize: '0.95rem'
            }}
          >
            <li>
              <strong>Account name:</strong> Forward Future Initiative
            </li>
            <li>
              <strong>Account number:</strong> 123456789
            </li>
            <li>
              <strong>Routing number:</strong> 021000021
            </li>
            <li>
              <strong>Bank:</strong> Community Trust Bank (New York, NY)
            </li>
            <li>
              <strong>SWIFT:</strong> CTBIUS33XXX
            </li>
            <li>
              <strong>EIN:</strong> 12-3456789
            </li>
          </ul>
          <p
            style={{
              margin: 0,
              fontSize: '0.92rem',
              lineHeight: 1.6,
              color: 'var(--color-text)'
            }}
          >
            Please email your transfer confirmation to{' '}
            <a href="mailto:finance@forwardfuture.org" style={{ color: 'var(--color-text)', fontWeight: 600 }}>
              finance@forwardfuture.org
            </a>{' '}
            for a gift receipt within 24 hours.
          </p>
        </div>
        <div
          style={{
            display: 'grid',
            gap: '1rem',
            backgroundColor: 'rgba(15, 23, 42, 0.04)',
            borderRadius: 'var(--border-radius-md)',
            padding: '1.5rem'
          }}
        >
          <p
            style={{
              margin: 0,
              fontSize: '1rem',
              lineHeight: 1.6,
              color: 'var(--color-text)'
            }}
          >
            Prefer another method? We also accept employer matching gifts, stock transfers, and donor advised fund grants. Coordinate with our
            advancement team for tailored giving options.
          </p>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.75rem'
            }}
          >
            <a
              href="mailto:advancement@forwardfuture.org"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '0.85rem 1.6rem',
                borderRadius: '999px',
                backgroundColor: 'var(--color-accent)',
                color: '#fff',
                fontWeight: 600
              }}
            >
              Email advancement team
            </a>
            <a
              href="https://wa.me/15551234567"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '0.85rem 1.6rem',
                borderRadius: '999px',
                border: '1px solid rgba(29, 78, 216, 0.2)',
                color: 'var(--color-accent)',
                fontWeight: 600
              }}
              target="_blank"
              rel="noreferrer"
            >
              Text our team on WhatsApp
            </a>
          </div>
        </div>
      </div>
      <div
        style={{
          display: 'grid',
          gap: '1.5rem'
        }}
      >
        <blockquote
          style={{
            margin: 0,
            padding: '1.75rem',
            borderRadius: 'var(--border-radius-md)',
            backgroundColor: 'var(--color-surface)',
            boxShadow: 'var(--shadow-sm)',
            border: '1px solid rgba(15, 23, 42, 0.06)',
            fontStyle: 'italic',
            lineHeight: 1.7,
            color: 'var(--color-text)'
          }}
        >
          “Forward Future made it easy to see how our funds empower students. The impact report we received captured every milestone — from
          travel stipends to prototype labs.”
          <footer
            style={{
              marginTop: '1rem',
              fontStyle: 'normal',
              fontSize: '0.9rem',
              color: 'var(--color-muted)'
            }}
          >
            — Taylor Moore, 2024 donor
          </footer>
        </blockquote>
      </div>
    </section>
  );
}
