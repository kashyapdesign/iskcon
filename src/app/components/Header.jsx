'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
  { label: 'Home',     href: '/'        },
  { label: 'About',    href: '/about'   },
  { label: 'Donation', href: '/donation'},
  { label: 'Events',   href: '/events'  },
  { label: 'Booking',  href: '/booking' },
  { label: 'Contact',  href: '/contact' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <>
      <header className={`site-header${scrolled ? ' scrolled' : ''}`}>
        <div className="wrap">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem 0' }}>

            {/* Logo */}
            <Link href="/" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
              <img
                src="/logo.png"
                alt="ISKCON Ayodhya"
                style={{ height: '2.75rem', width: 'auto', objectFit: 'contain', filter: scrolled ? 'none' : 'brightness(10)' }}
              />
            </Link>

            {/* Desktop Nav */}
            <nav style={{ display: 'flex', alignItems: 'center', gap: '2rem' }} className="hidden-mobile">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`nav-link${scrolled ? ' scrolled-link' : ''}`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* CTA + Hamburger */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <Link href="/donation" className="btn-primary hidden-mobile" style={{ padding: '.65rem 1.5rem', fontSize: '.82rem' }}>
                🙏 Donate Now
              </Link>
              <button
                aria-label="Toggle menu"
                onClick={() => setMenuOpen(!menuOpen)}
                className={`hamburger show-mobile${menuOpen ? ' open' : ''}`}
                style={{ color: scrolled ? '#1a0900' : 'white', background: 'none', border: 'none', padding: '.25rem' }}
              >
                <span></span>
                <span></span>
                <span></span>
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {menuOpen && (
        <div className="mobile-menu">
          <button
            onClick={() => setMenuOpen(false)}
            style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,.6)', fontSize: '1.5rem' }}
          >✕</button>

          <div style={{ marginBottom: '1.25rem' }}>
            <img src="/logo.png" alt="ISKCON Ayodhya" style={{ height: '2.5rem', width: 'auto', objectFit: 'contain', filter: 'brightness(0) invert(1)' }} />
          </div>

          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="mobile-nav-link">
              {item.label}
            </Link>
          ))}

          <Link href="/donation" className="btn-primary" style={{ marginTop: '1rem' }}>
            🙏 Donate Now
          </Link>
        </div>
      )}

      <style>{`
        @media (max-width:1024px) { .hidden-mobile { display:none !important; } }
        @media (min-width:1025px) { .show-mobile   { display:none !important; } }
      `}</style>
    </>
  );
}
