import { Cinzel, Poppins } from 'next/font/google';
import Link from 'next/link';
import Header from './components/Header';
import ScrollAnimator from './components/ScrollAnimator';
import './globals.css';

const cinzel = Cinzel({
  variable: '--font-cinzel',
  subsets: ['latin'],
  weight: ['400', '600', '700', '900'],
  display: 'swap',
});
const poppins = Poppins({
  variable: '--font-poppins',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
});

export const metadata = {
  title: 'ISKCON Ayodhya | Temple of Devotion',
  description: 'ISKCON Ayodhya — experience devotion, sacred festivals, prasadam seva, and divine grace in the holy land of Lord Ram.',
};

const quickLinks = [
  { label: 'Home',     href: '/'        },
  { label: 'About Us', href: '/about'   },
  { label: 'Events',   href: '/events'  },
  { label: 'Booking',  href: '/booking' },
  { label: 'Contact',  href: '/contact' },
];
const sevaLinks = [
  { label: 'GauShala Donation', href: '/donation' },
  { label: 'Annadan Seva',       href: '/donation' },
  { label: 'Festival Campaigns', href: '/donation' },
  { label: 'Temple Seva',        href: '/donation' },
  { label: 'Volunteer',          href: '/contact'  },
];

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${cinzel.variable} ${poppins.variable} h-full antialiased`}>
      <body style={{ minHeight: '100vh', background: '#fffdf8', color: '#1a0900', margin: 0 }}>

        <Header />

        <div style={{ minHeight: '100vh' }}>
          {children}
        </div>

        {/* FOOTER */}
        <footer className="site-footer">
          <div className="wrap" style={{ paddingTop: '4rem', paddingBottom: '3rem', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
            <div className="footer-grid">

              {/* Brand */}
              <div>
                <div style={{ marginBottom: '1.25rem' }}>
                  <img src="/logo.png" alt="ISKCON Ayodhya" style={{ height: '2.5rem', width: 'auto', objectFit: 'contain', filter: 'brightness(0) invert(1)' }} />
                </div>
                <p style={{ fontSize: '0.84rem', lineHeight: 1.75, color: 'rgba(255,255,255,0.45)', marginBottom: '1.5rem', maxWidth: '260px' }}>
                  Spreading the divine love of Lord Krishna and Lord Ram in the sacred city of Ayodhya since 2005.
                </p>
                <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                  {[
                    { label: 'Facebook',  icon: 'f' },
                    { label: 'Instagram', icon: '✦' },
                    { label: 'YouTube',   icon: '▶' },
                    { label: 'Twitter',   icon: '✕' },
                  ].map((s) => (
                    <a key={s.label} href="#" className="footer-social" title={s.label} style={{ fontFamily: 'var(--font-poppins)', fontWeight: 700, fontSize: '0.75rem' }}>
                      {s.icon}
                    </a>
                  ))}
                </div>
              </div>

              {/* Quick Links */}
              <div>
                <p className="footer-head">Quick Links</p>
                {quickLinks.map((l) => (
                  <Link key={l.href + l.label} href={l.href} className="footer-link">{l.label}</Link>
                ))}
              </div>

              {/* Seva Links */}
              <div>
                <p className="footer-head">Seva & Donation</p>
                {sevaLinks.map((l) => (
                  <Link key={l.label} href={l.href} className="footer-link">{l.label}</Link>
                ))}
              </div>

              {/* Contact */}
              <div>
                <p className="footer-head">Contact Us</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <p style={{ fontSize: '0.84rem', color: 'rgba(255,255,255,0.5)', lineHeight: 1.6 }}>
                    📍 Temple Road, Ayodhya<br />Uttar Pradesh – 224001
                  </p>
                  <p style={{ fontSize: '0.84rem', color: 'rgba(255,255,255,0.5)' }}>📞 +91 12345 67890</p>
                  <p style={{ fontSize: '0.84rem', color: 'rgba(255,255,255,0.5)' }}>✉️ info@iskconayodhya.com</p>
                  <p style={{ fontSize: '0.84rem', color: 'rgba(255,255,255,0.5)' }}>🌐 iskconayodhya.com</p>
                  <p style={{ fontSize: '0.84rem', color: 'rgba(255,255,255,0.5)' }}>⏰ 6:00 AM – 8:30 PM Daily</p>
                </div>
              </div>

            </div>
          </div>

          {/* Bottom bar */}
          <div className="wrap" style={{ paddingTop: '1.5rem', paddingBottom: '1.5rem' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
              <p style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.3)' }}>
                © {new Date().getFullYear()} ISKCON Ayodhya. All rights reserved. Hare Krishna 🙏
              </p>
              <div style={{ display: 'flex', gap: '1.5rem' }}>
                <Link href="#" style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.3)', textDecoration: 'none' }}>Privacy Policy</Link>
                <Link href="#" style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.3)', textDecoration: 'none' }}>Terms of Use</Link>
              </div>
            </div>
          </div>
        </footer>

        <ScrollAnimator />
      </body>
    </html>
  );
}
