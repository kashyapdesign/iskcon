import Link from 'next/link';
import EventHeroBtns from '../components/EventHeroBtns';

export const metadata = {
  title: 'Events & Festivals | ISKCON Ayodhya',
  description: 'Discover upcoming events, sacred festivals, and spiritual programs at ISKCON Ayodhya. Register for Janmashtami, Ram Navami, Bhagwat Katha and more.',
};

const featured = {
  name: 'Janmashtami Mahotsav 2026',
  date: 'August 24, 2026',
  time: '4:00 PM onwards',
  desc: "The grandest celebration of the year — Lord Krishna's divine appearance day. Experience enchanting abhisheka, magnificent decorations, drama, kirtan, and distribution of maha-prasadam to thousands of devotees.",
  highlights: ['Midnight Abhisheka', 'Cultural Programs', 'Grand Kirtan & Mela', 'Free Maha-Prasadam'],
};

const events = [
  { icon: '🏹', name: 'Ram Navami Yatra',       date: '17 Apr',    month: '2026',  category: 'Festival',   desc: 'Grand procession through Ayodhya with sankirtan, kirtan parikrama, and Ram katha. Open to all.' },
  { icon: '📖', name: 'Bhagwat Saptah',          date: '5–11 Jun',  month: '2026',  category: 'Spiritual',  desc: 'Seven-day Srimad Bhagavatam recitation. A spiritually transformative event for all families.' },
  { icon: '🌸', name: 'Radhashtami Celebration', date: '18 Sep',    month: '2026',  category: 'Festival',   desc: "Divine celebration of Srimati Radharani's appearance day with special abhisheka and kirtans." },
  { icon: '🪔', name: 'Deepavali at the Dham',   date: '20 Oct',    month: '2026',  category: 'Festival',   desc: 'Light thousands of diyas along the Sarayu and celebrate with fireworks and kirtan.' },
  { icon: '🎓', name: 'Bhagavad Gita Course',    date: 'Every Sat', month: 'Weekly', category: 'Education', desc: 'An 8-week course on the Bhagavad Gita for beginners and seekers. Certifications provided.' },
  { icon: '🎵', name: 'Sunday Love Feast',        date: 'Every Sun', month: 'Weekly', category: 'Weekly',   desc: 'Weekly kirtan, Bhagavatam class, and free prasadam feast for all visitors. Join every Sunday.' },
];

const aarti = [
  { time: '4:30 AM',  name: 'Mangala Aarti',    icon: '🌅' },
  { time: '7:30 AM',  name: 'Sringara Darshan', icon: '✨' },
  { time: '8:30 AM',  name: 'Guru Puja',        icon: '📿' },
  { time: '12:00 PM', name: 'Raj Bhoga Aarti',  icon: '🍽️' },
  { time: '4:30 PM',  name: 'Utthapana Aarti',  icon: '☀️' },
  { time: '6:45 PM',  name: 'Sandhya Aarti',    icon: '🪔' },
  { time: '8:30 PM',  name: 'Shayana Aarti',    icon: '🌙' },
];

export default function EventsPage() {
  return (
    <main style={{ overflow: 'hidden' }}>

      {/* HERO */}
      <section className="hero-dark-sm" style={{ minHeight: '62vh' }}>
        <div className="hero-pattern" />
        <div className="hero-om-bg" style={{ fontSize: 'clamp(4rem,10vw,14rem)', opacity: 0.08 }}>🎪</div>
        <div className="wrap" style={{ position: 'relative', zIndex: 10, width: '100%', padding: '9.5rem 1.5rem 5rem' }}>
          <div className="hero-grid">

            <div>
              <span className="section-badge light">Sacred Celebrations</span>
              <h1 style={{ fontSize: 'clamp(2rem,4vw,3.2rem)', fontWeight: 700, color: 'white', marginBottom: '1.25rem', marginTop: '.75rem', lineHeight: 1.2 }}>
                Celebrate the <span className="gradient-text-gold">Divine</span>
              </h1>
              <p style={{ fontSize: '1rem', color: 'rgba(255,255,255,.65)', lineHeight: 1.8, marginBottom: '2rem' }}>
                From grand Janmashtami celebrations to weekly Sunday feasts — ISKCON Ayodhya is always alive with devotion, kirtan, and spiritual joy.
              </p>
              <EventHeroBtns />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '.875rem' }}>
              <p style={{ fontFamily: 'var(--font-cinzel),serif', fontSize: '.75rem', fontWeight: 700, color: 'rgba(237,104,0,.9)', textTransform: 'uppercase', letterSpacing: '.1em', marginBottom: '.25rem' }}>Upcoming Highlights</p>
              {events.slice(0, 4).map((e) => (
                <div key={e.name} style={{ display: 'flex', alignItems: 'center', gap: '1rem', background: 'rgba(255,255,255,.04)', backdropFilter: 'blur(12px)', border: '1px solid rgba(237,104,0,.15)', borderRadius: '1rem', padding: '.875rem 1.25rem' }}>
                  <span style={{ fontSize: '1.4rem', flexShrink: 0 }}>{e.icon}</span>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontFamily: 'var(--font-cinzel),serif', fontSize: '.8rem', fontWeight: 700, color: 'white', marginBottom: '.1rem' }}>{e.name}</p>
                    <p style={{ fontSize: '.72rem', color: 'rgba(255,255,255,.45)' }}>{e.date} · {e.month}</p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* FEATURED EVENT */}
      <section className="sec-saffron">
        <div className="wrap">
          <div className="reveal" style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <span className="section-badge light">⭐ Featured Event</span>
            <h2 style={{ fontSize: 'clamp(1.8rem,3vw,2.6rem)', fontWeight: 700, color: 'white', fontFamily: 'var(--font-cinzel),serif' }}>{featured.name}</h2>
            <p style={{ color: 'rgba(255,255,255,.8)', marginTop: '.5rem' }}>{featured.date} &nbsp;|&nbsp; {featured.time}</p>
          </div>
          <div className="reveal" style={{ background: 'rgba(255,255,255,.12)', borderRadius: '1.75rem', padding: '2rem', maxWidth: '720px', margin: '0 auto' }}>
            <p style={{ color: 'rgba(255,255,255,.85)', lineHeight: 1.85, marginBottom: '1.5rem', textAlign: 'center' }}>{featured.desc}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.75rem', justifyContent: 'center' }}>
              {featured.highlights.map((h) => (
                <span key={h} style={{ background: 'rgba(255,255,255,.15)', color: 'white', padding: '.4rem 1rem', borderRadius: '2rem', fontSize: '.82rem', fontWeight: 600 }}>{h}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ALL EVENTS */}
      <section className="sec-light">
        <div className="wrap">
          <div className="reveal" style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <span className="section-badge">All Programs</span>
            <h2 style={{ fontSize: 'clamp(1.8rem,3vw,2.6rem)', fontWeight: 700, color: '#1a0900' }}>
              Upcoming <span className="gradient-text">Events</span>
            </h2>
            <div className="gold-line-center" />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: '1.25rem' }}>
            {events.map((e, i) => (
              <div key={e.name} className={`card-border reveal d${(i+1)*100}`} style={{ padding: '1.75rem' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '1rem' }}>
                  <span style={{ fontSize: '2rem' }}>{e.icon}</span>
                  <span style={{ fontSize: '.7rem', fontWeight: 700, padding: '.25rem .75rem', borderRadius: '2rem', background: 'rgba(237,104,0,.1)', color: '#ed6800' }}>{e.category}</span>
                </div>
                <h3 style={{ fontFamily: 'var(--font-cinzel),serif', fontSize: '.95rem', fontWeight: 700, color: '#1a0900', marginBottom: '.375rem' }}>{e.name}</h3>
                <p style={{ fontSize: '.78rem', color: '#ed6800', fontWeight: 600, marginBottom: '.875rem' }}>{e.date} · {e.month}</p>
                <p style={{ fontSize: '.84rem', color: '#4a2800', lineHeight: 1.75, marginBottom: '1.25rem' }}>{e.desc}</p>
                <button className="btn-primary" style={{ width: '100%', justifyContent: 'center', fontSize: '.82rem', padding: '.6rem 1rem' }}>Register →</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AARTI SCHEDULE */}
      <section className="sec-dark" id="schedule">
        <div className="wrap">
          <div className="reveal" style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <span className="section-badge light">Daily Darshan</span>
            <h2 style={{ fontSize: 'clamp(1.8rem,3vw,2.6rem)', fontWeight: 700, color: 'white' }}>
              Aarti <span className="gradient-text-gold">Schedule</span>
            </h2>
            <div className="gold-line-center" />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))', gap: '1rem', maxWidth: '900px', margin: '0 auto' }}>
            {aarti.map((a, i) => (
              <div key={a.name} className={`card-glass reveal d${(i+1)*100}`} style={{ padding: '1.5rem', textAlign: 'center' }}>
                <div style={{ fontSize: '1.75rem', marginBottom: '.75rem' }}>{a.icon}</div>
                <p style={{ fontFamily: 'var(--font-cinzel),serif', fontSize: '.78rem', fontWeight: 700, color: '#ed6800', marginBottom: '.35rem' }}>{a.time}</p>
                <p style={{ fontSize: '.8rem', color: 'rgba(255,255,255,.7)', fontWeight: 500 }}>{a.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="sec-saffron">
        <div className="wrap">
          <div className="reveal" style={{ textAlign: 'center' }}>
            <p style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎵</p>
            <h2 style={{ fontSize: 'clamp(1.8rem,3vw,2.6rem)', fontWeight: 700, color: 'white', marginBottom: '1rem', fontFamily: 'var(--font-cinzel),serif' }}>
              Hare Krishna! Join the Celebration
            </h2>
            <p style={{ color: 'rgba(255,255,255,.85)', maxWidth: '500px', margin: '0 auto 2rem', lineHeight: 1.8 }}>
              Experience the divine joy of festival celebrations, kirtan, and prasadam at ISKCON Ayodhya.
            </p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
              <Link href="/booking"  className="btn-primary" style={{ background: 'white', color: '#ed6800' }}>🏨 Book Temple Stay</Link>
              <Link href="/contact"  className="btn-outline-light">📞 Contact Us</Link>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
