import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'News & Blog | Forward Future Initiative',
    template: '%s | Forward Future Initiative'
  },
  description:
    'Read the latest press releases, mentorship highlights, and camp recaps from the Forward Future Initiative community.'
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
              <Link
                href="/news"
                style={{
                  fontSize: '0.95rem',
                  fontWeight: 600,
                  color: 'var(--color-accent)'
                }}
              >
                News &amp; Blog
              </Link>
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
