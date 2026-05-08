import Link from 'next/link';
import ContactModalBtn from '../components/ContactModalBtn';

export const metadata = {
  title: 'Contact Us | ISKCON Ayodhya',
  description: 'Contact ISKCON Ayodhya for darshan timings, event enquiries, volunteer opportunities, and temple stay bookings. We are here to help every devotee.',
};

const departments = [
  { name: 'General Enquiry',    email: 'info@iskconayodhya.com'      },
  { name: 'Donation & Seva',    email: 'seva@iskconayodhya.com'      },
  { name: 'Room Booking',       email: 'booking@iskconayodhya.com'   },
  { name: 'Events & Festivals', email: 'events@iskconayodhya.com'    },
  { name: 'Media & Press',      email: 'media@iskconayodhya.com'     },
  { name: 'Volunteer Program',  email: 'volunteer@iskconayodhya.com' },
];

const socials = [
  { icon: '📘', name: 'Facebook',   handle: '@ISKCONAyodhya',         href: '#' },
  { icon: '📸', name: 'Instagram',  handle: '@iskcon_ayodhya',         href: '#' },
  { icon: '▶️', name: 'YouTube',   handle: 'ISKCON Ayodhya Official', href: '#' },
  { icon: '🐦', name: 'Twitter/X', handle: '@ISKCONAyodhya',          href: '#' },
];

const heroCards = [
  { icon: '📍', title: 'Address',    value: 'Temple Road, Ayodhya UP – 224001' },
  { icon: '📞', title: 'Phone',      value: '+91 12345 67890'                   },
  { icon: '✉️', title: 'Email',      value: 'info@iskconayodhya.com'            },
  { icon: '⏰', title: 'Open Hours', value: '6:00 AM – 8:30 PM Daily'           },
];

export default function ContactPage() {
  return (
    <main style={{ overflow: 'hidden' }}>

      {/* HERO */}
      <section className="hero-dark-sm" style={{ minHeight: '62vh' }}>
        <div className="hero-pattern" />
        <div className="hero-om-bg" style={{ fontSize: 'clamp(4rem,10vw,14rem)', opacity: 0.08 }}>✉️</div>
        <div className="wrap" style={{ position: 'relative', zIndex: 10, width: '100%', padding: '9.5rem 1.5rem 5rem' }}>
          <div className="hero-grid" style={{ gap: '3rem' }}>

            <div>
              <span className="section-badge light">Connect with Us</span>
              <h1 style={{ fontSize: 'clamp(2rem,4vw,3.2rem)', fontWeight: 700, color: 'white', marginBottom: '1.25rem', marginTop: '.75rem', lineHeight: 1.2 }}>
                We Are Here to <span className="gradient-text-gold">Serve You</span>
              </h1>
              <p style={{ fontSize: '1rem', color: 'rgba(255,255,255,.65)', lineHeight: 1.8, marginBottom: '2rem' }}>
                Whether you have a question, need darshan timings, want to volunteer, or plan a spiritual visit — our team is always ready to assist with love and devotion.
              </p>
              <ContactModalBtn />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              {heroCards.map((c) => (
                <div
                  key={c.title}
                  className="hero-contact-card"
                  style={{
                    background: 'rgba(255,255,255,.04)',
                    backdropFilter: 'blur(12px)',
                    border: '1px solid rgba(237,104,0,.18)',
                    borderRadius: '1.25rem',
                    padding: '1.25rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '.5rem',
                    transition: 'all .3s ease',
                    cursor: 'default',
                  }}
                >
                  <span style={{ fontSize: '1.5rem' }}>{c.icon}</span>
                  <p style={{ fontFamily: 'var(--font-cinzel),serif', fontSize: '.72rem', fontWeight: 700, color: '#ed6800', textTransform: 'uppercase', letterSpacing: '.08em' }}>{c.title}</p>
                  <p style={{ fontSize: '.78rem', color: 'rgba(255,255,255,.65)', lineHeight: 1.5 }}>{c.value}</p>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* INQUIRY FORM + MAP */}
      <section className="sec-warm" id="inquiry">
        <div className="wrap">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(320px,1fr))', gap: '3rem' }}>

            <div>
              <div className="reveal-left">
                <span className="section-badge">Send a Message</span>
                <h2 style={{ fontSize: 'clamp(1.6rem,2.5vw,2.2rem)', fontWeight: 700, color: '#1a0900', marginBottom: '.75rem' }}>
                  Inquiry <span className="gradient-text">Form</span>
                </h2>
                <div className="gold-line" />
                <p style={{ fontSize: '.95rem', lineHeight: 1.85, color: '#4a2800', marginBottom: '2rem' }}>
                  Fill in the form below and our dedicated team will respond within 24 hours.
                </p>
              </div>
              <div className="card-light reveal-left d200" style={{ padding: '2.5rem' }}>
                <form style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div>
                      <label className="f-label">First Name</label>
                      <input className="f-input" type="text" placeholder="First name" />
                    </div>
                    <div>
                      <label className="f-label">Last Name</label>
                      <input className="f-input" type="text" placeholder="Last name" />
                    </div>
                  </div>
                  <div>
                    <label className="f-label">Email Address</label>
                    <input className="f-input" type="email" placeholder="name@example.com" />
                  </div>
                  <div>
                    <label className="f-label">Phone Number</label>
                    <input className="f-input" type="tel" placeholder="+91 00000 00000" />
                  </div>
                  <div>
                    <label className="f-label">Subject</label>
                    <select className="f-select">
                      <option value="">Select a topic</option>
                      <option>General Enquiry</option>
                      <option>Temple Visit &amp; Darshan</option>
                      <option>Donation &amp; Seva</option>
                      <option>Room Booking</option>
                      <option>Event Registration</option>
                      <option>Volunteer Opportunity</option>
                      <option>Media &amp; Press</option>
                    </select>
                  </div>
                  <div>
                    <label className="f-label">Your Message</label>
                    <textarea className="f-textarea" placeholder="How can we help you?" />
                  </div>
                  <button className="btn-primary" type="button" style={{ width: '100%', justifyContent: 'center' }}>
                    📩 Send Message
                  </button>
                </form>
              </div>
            </div>

            <div>
              <div className="reveal-right">
                <span className="section-badge">Find Us</span>
                <h2 style={{ fontSize: 'clamp(1.6rem,2.5vw,2.2rem)', fontWeight: 700, color: '#1a0900', marginBottom: '.75rem' }}>
                  Temple <span className="gradient-text">Location</span>
                </h2>
                <div className="gold-line" />
              </div>
              <div className="card-light reveal-right d100" style={{ marginBottom: '2rem', overflow: 'hidden' }}>
                <div style={{ height: '16rem', background: 'linear-gradient(135deg,#fff0dc,#ffe5c0)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '1rem' }}>
                  <div style={{ fontSize: '3rem' }}>📍</div>
                  <div style={{ textAlign: 'center' }}>
                    <p style={{ fontFamily: 'var(--font-cinzel),serif', fontWeight: 700, color: '#1a0900', fontSize: '1rem', marginBottom: '.35rem' }}>ISKCON Ayodhya</p>
                    <p style={{ fontSize: '.85rem', color: '#6a4020' }}>Temple Road, Ayodhya, UP</p>
                  </div>
                  <a href="https://maps.google.com" target="_blank" rel="noreferrer" className="btn-primary" style={{ fontSize: '.8rem', padding: '.6rem 1.25rem' }}>
                    Open in Google Maps →
                  </a>
                </div>
                <div style={{ padding: '1.25rem 1.5rem', background: 'rgba(237,104,0,.04)', borderTop: '1px solid rgba(237,104,0,.1)' }}>
                  <p style={{ fontSize: '.84rem', color: '#6a4020', lineHeight: 1.7 }}>
                    📍 Near Ram Janmabhoomi, Ayodhya Dham, Uttar Pradesh – 224001, India
                  </p>
                </div>
              </div>
              <div className="reveal-right d200">
                <h3 style={{ fontFamily: 'var(--font-cinzel),serif', fontSize: '.95rem', fontWeight: 700, color: '#1a0900', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '.08em' }}>Department Contacts</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '.625rem' }}>
                  {departments.map((d) => (
                    <div key={d.name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '.875rem 1.25rem', background: 'rgba(255,255,255,.8)', borderRadius: '.875rem', border: '1px solid rgba(237,104,0,.1)' }}>
                      <span style={{ fontSize: '.84rem', fontWeight: 600, color: '#1a0900' }}>{d.name}</span>
                      <a href={'mailto:' + d.email} style={{ fontSize: '.78rem', color: '#ed6800', textDecoration: 'none', fontWeight: 500 }}>{d.email}</a>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SOCIAL MEDIA */}
      <section className="sec-dark-alt">
        <div className="wrap">
          <div className="reveal" style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <span className="section-badge light">Follow Us</span>
            <h2 style={{ fontSize: 'clamp(1.8rem,3vw,2.6rem)', fontWeight: 700, color: 'white' }}>
              Stay <span className="gradient-text-gold">Connected</span>
            </h2>
            <div className="gold-line-center" />
            <p style={{ color: 'rgba(255,255,255,.6)', maxWidth: '480px', margin: '0 auto', fontSize: '.95rem', lineHeight: 1.75 }}>
              Follow us for daily temple updates, festival highlights, devotional content, and live aarti streams.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: '1.25rem', maxWidth: '800px', margin: '0 auto' }}>
            {socials.map((s, i) => (
              <a key={s.name} href={s.href} className={'card-glass reveal d' + ((i+1)*100)} style={{ padding: '2rem', textAlign: 'center', textDecoration: 'none', display: 'block' }}>
                <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{s.icon}</div>
                <p style={{ fontFamily: 'var(--font-cinzel),serif', fontWeight: 700, color: 'white', fontSize: '.9rem', marginBottom: '.375rem' }}>{s.name}</p>
                <p style={{ fontSize: '.78rem', color: 'rgba(255,255,255,.45)' }}>{s.handle}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="sec-saffron">
        <div className="wrap">
          <div className="reveal" style={{ textAlign: 'center' }}>
            <p style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🙏</p>
            <h2 style={{ fontSize: 'clamp(1.8rem,3vw,2.6rem)', fontWeight: 700, color: 'white', marginBottom: '1rem', fontFamily: 'var(--font-cinzel),serif' }}>
              Hare Krishna, Welcome to Ayodhya Dham
            </h2>
            <p style={{ color: 'rgba(255,255,255,.85)', maxWidth: '500px', margin: '0 auto 2rem', lineHeight: 1.8 }}>
              We look forward to welcoming you at ISKCON Ayodhya. May the Lord's blessings guide your steps to this sacred dham.
            </p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
              <Link href="/booking"  className="btn-primary" style={{ background: 'white', color: '#ed6800' }}>🏨 Plan Your Visit</Link>
              <Link href="/donation" className="btn-outline-light">🌺 Support Our Seva</Link>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
