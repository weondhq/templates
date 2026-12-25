import type { Metadata } from 'next';
import Link from 'next/link';
import '@fontsource-variable/schibsted-grotesk';
import './globals.css';

export const metadata: Metadata = {
  title: { default: 'Roundsheet — Scheduling for field teams', template: '%s — Roundsheet' },
  description: 'Plan the day for technicians in the field: assign jobs, spot gaps and keep customers informed.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="topbar wrap">
          <Link className="brand" href="/">
            <span className="brand-mark" aria-hidden="true" />
            Roundsheet
          </Link>
          <nav aria-label="Main">
            <Link href="/#features">Features</Link>
            <Link href="/pricing">Pricing</Link>
            <Link className="button" href="/pricing">
              Start free trial
            </Link>
          </nav>
        </header>
        <main>{children}</main>
        <footer className="footer wrap">
          <span>© Roundsheet</span>
          <a href="mailto:hello@example.com">hello@example.com</a>
          <a href="https://weond.com">Hosted on Weond</a>
        </footer>
      </body>
    </html>
  );
}
