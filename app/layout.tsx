import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';

const navigationLinks = [
  { href: '/news', label: 'News & Blog' },
  { href: '/sponsorship', label: 'Sponsorship' },
  { href: '/donate', label: 'Donate' }
];

export const metadata: Metadata = {
  title: {
    default: 'Forward Future Initiative',
    template: '%s | Forward Future Initiative'
  },
  description:
    'Forward Future Initiative connects sponsors, mentors, and students through immersive STEM programming, scholarships, and community events.'
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div className="app-shell" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
          <header
            style={{
              backgroundColor: 'var(--color-surface)',
              borderBottom: '1px solid rgba(15, 23, 42, 0.08)',
              position: 'sticky',
              top: 0,
              zIndex: 50
            }}
          >
            <nav
              style={{
                maxWidth: '1100px',
                margin: '0 auto',
                padding: '1.25rem 1.5rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}
            >
              <Link
                href="/"
                style={{
                  fontSize: '1.125rem',
                  fontWeight: 700,
                  letterSpacing: '-0.01em'
                }}
              >
                Forward Future Initiative
              </Link>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1.25rem'
                }}
              >
                {navigationLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    style={{
                      fontSize: '0.95rem',
                      fontWeight: 600,
                      color: 'var(--color-accent)'
                    }}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </nav>
          </header>
          <main>{children}</main>
          <footer
            style={{
              marginTop: 'auto',
              padding: '2rem 1.5rem',
              backgroundColor: 'var(--color-surface)',
              borderTop: '1px solid rgba(15, 23, 42, 0.08)'
            }}
          >
            <div style={{ maxWidth: '1100px', margin: '0 auto', fontSize: '0.9rem', color: 'var(--color-muted)' }}>
              &copy; {new Date().getFullYear()} Forward Future Initiative. All rights reserved.
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
