import Link from 'next/link';
import DonationSection from './components/DonationSection';
import GallerySection from './components/GallerySection';

export const metadata = {
  title: 'ISKCON Ayodhya | Hare Krishna – Temple of Divine Service',
  description: 'Experience the divine grace of ISKCON Ayodhya — donations, sacred events, temple stay booking, and devotional seva in the holy land of Lord Ram.',
};

const events = [
  { icon: '🎪', name: 'Janmashtami Mahotsav', date: '24', month: 'AUG', year: '2026', desc: "Grand celebration of Lord Krishna's divine birth with kirtan, arati, drama and cultural programs." },
  { icon: '🏹', name: 'Ram Navami Yatra',      date: '17', month: 'APR', year: '2026', desc: 'Sacred procession through the holy streets of Ayodhya with sankirtan and Ram katha.' },
  { icon: '📖', name: 'Bhagwat Saptah',        date: '05', month: 'JUN', year: '2026', desc: 'Seven-day Srimad Bhagavatam recitation by senior Vaishnavas. Open to all families.' },
];

const testimonials = [
  { quote: 'Visiting ISKCON Ayodhya was a life-changing experience. The prasadam, the kirtans, the atmosphere — everything felt divine and deeply peaceful.', author: 'Priya Sharma',  city: 'Delhi'    },
  { quote: 'Participating in Annadan Seva here has given my life a new purpose. Serving the Lord through service to His devotees is the highest joy.',              author: 'Ramesh Gupta', city: 'Varanasi' },
  { quote: 'The temple is beautifully maintained and the devotees are so warm and welcoming. I felt the presence of Lord Ram the moment I stepped in.',             author: 'Anita Verma', city: 'Lucknow'  },
];

export default function Home() {
  return (
    <main style={{ overflow: 'hidden' }}>

      {/* SECTION 1 — HERO */}
      <section className="hero-dark">
        <div className="hero-pattern" />
        <div className="hero-om-bg">ॐ</div>
        <div className="hero-star-bg">✦</div>

        <div className="wrap" style={{ position: 'relative', zIndex: 10, width: '100%', padding: '10rem 1.5rem 5rem' }}>
          <div className="hero-grid" style={{ gap: '4rem' }}>

            {/* LEFT */}
            <div>
              <span className="section-badge light">🙏 Hare Krishna · Hare Ram</span>
              <h1 style={{ fontSize: 'clamp(2.2rem,4.5vw,4rem)', fontWeight: 700, color: 'white', marginBottom: '1.25rem', marginTop: '.75rem', lineHeight: 1.15 }}>
                Welcome to <span className="gradient-text-gold">ISKCON<br />Ayodhya</span>
              </h1>
              <p style={{ fontSize: 'clamp(.95rem,1.6vw,1.1rem)', color: 'rgba(255,255,255,0.68)', lineHeight: 1.85, marginBottom: '2rem' }}>
                In the sacred land where Lord Ram performed His divine pastimes — a temple of pure devotion, timeless culture, and divine grace. Come, experience the love of the Lord.
              </p>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <Link href="/donation" className="btn-primary">🙏 Donate Now</Link>
                <Link href="/booking"  className="btn-outline-light">🏨 Book a Stay</Link>
              </div>
              <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                {[
                  { label: 'Darshan',  value: '6 AM – 8:30 PM' },
                  { label: 'Prasadam', value: 'Daily Free'      },
                  { label: 'Location', value: 'Ayodhya, UP'     },
                ].map((info) => (
                  <div key={info.label}>
                    <p style={{ fontSize: '.68rem', fontWeight: 600, letterSpacing: '.15em', textTransform: 'uppercase', color: '#ed6800', marginBottom: '.2rem', fontFamily: 'var(--font-poppins)' }}>{info.label}</p>
                    <p style={{ fontSize: '.85rem', color: 'rgba(255,255,255,.8)', fontFamily: 'var(--font-poppins)', fontWeight: 500 }}>{info.value}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT */}
            <div style={{ position: 'relative' }}>
              <div style={{ borderRadius: '2rem', overflow: 'hidden', border: '1px solid rgba(237,104,0,.25)', boxShadow: '0 40px 80px rgba(0,0,0,.5)', position: 'relative' }}>
                <img
                  src="/home-hero-img.jpg"
                  alt="ISKCON Ayodhya Temple"
                  style={{ width: '100%', height: '26rem', objectFit: 'cover', display: 'block' }}
                />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg,transparent 50%,rgba(10,4,0,.8))' }} />
                <div style={{ position: 'absolute', bottom: '1.5rem', left: '1.5rem', right: '1.5rem' }}>
                  <p style={{ fontFamily: 'var(--font-cinzel),serif', color: 'white', fontWeight: 700, fontSize: '1rem', marginBottom: '.25rem' }}>ISKCON Ayodhya Mandir</p>
                  <p style={{ fontSize: '.78rem', color: 'rgba(255,255,255,.6)' }}>Ayodhya Dham, Uttar Pradesh</p>
                </div>
              </div>
              <div style={{ position: 'absolute', top: '-1.25rem', right: '-1.25rem', background: 'linear-gradient(135deg,#c45500,#ed6800)', borderRadius: '1.25rem', padding: '1rem 1.5rem', boxShadow: '0 16px 40px rgba(237,104,0,.45)', textAlign: 'center', minWidth: '110px' }}>
                <p style={{ fontFamily: 'var(--font-cinzel),serif', fontSize: '1.6rem', fontWeight: 900, color: 'white', lineHeight: 1 }}>50K+</p>
                <p style={{ fontSize: '.68rem', color: 'rgba(255,255,255,.85)', textTransform: 'uppercase', letterSpacing: '.08em', marginTop: '.3rem' }}>Devotees/Year</p>
              </div>
              <div style={{ position: 'absolute', bottom: '-1.25rem', left: '-1.25rem', background: 'rgba(20,8,0,.9)', backdropFilter: 'blur(16px)', border: '1px solid rgba(237,104,0,.3)', borderRadius: '1.25rem', padding: '1rem 1.5rem', boxShadow: '0 16px 40px rgba(0,0,0,.4)', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: '2.75rem', height: '2.75rem', background: 'linear-gradient(135deg,rgba(237,104,0,.2),rgba(237,104,0,.05))', border: '1px solid rgba(237,104,0,.35)', borderRadius: '.875rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.25rem', flexShrink: 0 }}>🕌</div>
                <div>
                  <p style={{ fontFamily: 'var(--font-cinzel),serif', fontSize: '.82rem', fontWeight: 700, color: 'white' }}>Next Aarti</p>
                  <p style={{ fontSize: '.78rem', color: '#ed6800', fontWeight: 600, fontFamily: 'var(--font-poppins)' }}>4:30 PM · Sandhya Aarti</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 2 — STATS BAR */}
      <section className="stats-bar">
        <div className="wrap">
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', padding: '2.5rem 0' }}>
            {[
              { num: '50,000+', label: 'Devotees Served Annually' },
              { num: '25+',     label: 'Years of Divine Service'   },
              { num: '30+',     label: 'Festivals Per Year'        },
              { num: '15+',     label: 'Countries of Devotees'     },
            ].map((stat, i, arr) => (
              <div key={stat.label} style={{ display: 'flex', alignItems: 'center' }}>
                <div className="reveal-scale" style={{ textAlign: 'center', padding: '0 2.5rem' }}>
                  <div className="stat-num">{stat.num}</div>
                  <div className="stat-lbl">{stat.label}</div>
                </div>
                {i < arr.length - 1 && <div className="stat-sep" />}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3 — ABOUT INTRO */}
      <section className="sec-warm">
        <div className="wrap">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: '4rem', alignItems: 'center' }}>
            <div>
              <div className="reveal-left">
                <span className="section-badge">About ISKCON Ayodhya</span>
                <h2 style={{ fontSize: 'clamp(1.8rem,3.5vw,2.75rem)', fontWeight: 700, color: '#1a0900', marginBottom: '1.25rem' }}>
                  A Sanctuary of <span className="gradient-text">Divine Grace</span>
                </h2>
                <div className="gold-line" />
              </div>
              <p className="reveal-left d200" style={{ fontSize: '.95rem', lineHeight: 1.9, color: '#4a2800', marginBottom: '1.5rem' }}>
                Nestled in the holy city of Ayodhya — the birthplace of Lord Ram — ISKCON Ayodhya is a beacon of bhakti, culture, and spiritual transformation. Founded in the tradition of Srila Prabhupada, our temple serves thousands of pilgrims and devotees annually.
              </p>
              <p className="reveal-left d300" style={{ fontSize: '.95rem', lineHeight: 1.9, color: '#4a2800', marginBottom: '2rem' }}>
                From daily aartis and Bhagavatam classes to grand festival celebrations, GauShala care, and Annadan Seva — every activity is an act of pure devotion offered at the lotus feet of the Lord.
              </p>
              <div className="reveal-left d400" style={{ display: 'flex', flexWrap: 'wrap', gap: '.75rem', alignItems: 'center' }}>
                <Link href="/about" className="btn-primary">Learn Our Story →</Link>
                <Link href="/donation" className="btn-outline" style={{ border: '2px solid rgba(237,104,0,.35)', color: '#ed6800', padding: '.65rem 1.4rem', borderRadius: '2rem', fontSize: '.88rem', fontWeight: 600, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '.4rem' }}>🌸 Donate Seva</Link>
              </div>
            </div>

            {/* Right — real temple image with feature badges */}
            <div className="reveal-right" style={{ position: 'relative' }}>
              <div style={{ borderRadius: '1.75rem', overflow: 'hidden', boxShadow: '0 24px 60px rgba(237,104,0,.18)', border: '1px solid rgba(237,104,0,.15)' }}>
                <img
                  src="/about-iskcon-ayodhya.jpg"
                  alt="ISKCON Ayodhya Temple"
                  style={{ width: '100%', height: '26rem', objectFit: 'cover', display: 'block' }}
                />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg,transparent 55%,rgba(26,9,0,.75))', borderRadius: '1.75rem' }} />
              </div>
              {/* Feature pills overlay */}
              <div style={{ position: 'absolute', bottom: '1.5rem', left: '1.25rem', right: '1.25rem', display: 'flex', flexWrap: 'wrap', gap: '.5rem' }}>
                {['🛕 7 Daily Aartis', '🍽️ Free Prasadam', '🐄 GauShala', '📖 Bhagavatam Classes'].map((badge) => (
                  <span key={badge} style={{ background: 'rgba(237,104,0,.85)', backdropFilter: 'blur(8px)', color: 'white', fontSize: '.72rem', fontWeight: 600, padding: '.35rem .85rem', borderRadius: '2rem', border: '1px solid rgba(255,255,255,.15)' }}>{badge}</span>
                ))}
              </div>
              {/* Floating stat */}
              <div style={{ position: 'absolute', top: '-1rem', right: '-1rem', background: 'linear-gradient(135deg,#c45500,#ed6800)', borderRadius: '1.25rem', padding: '1rem 1.4rem', boxShadow: '0 12px 30px rgba(237,104,0,.4)', textAlign: 'center' }}>
                <p style={{ fontFamily: 'var(--font-cinzel),serif', fontSize: '1.5rem', fontWeight: 900, color: 'white', lineHeight: 1 }}>2005</p>
                <p style={{ fontSize: '.65rem', color: 'rgba(255,255,255,.85)', textTransform: 'uppercase', letterSpacing: '.08em', marginTop: '.25rem' }}>Est. Ayodhya</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 — SEVA / DONATION (client component) */}
      <DonationSection />

      {/* SECTION 5 — UPCOMING EVENTS */}
      <section className="sec-light">
        <div className="wrap">
          <div className="reveal" style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <span className="section-badge">Sacred Calendar</span>
            <h2 style={{ fontSize: 'clamp(1.8rem,3vw,2.6rem)', fontWeight: 700, color: '#1a0900' }}>
              Upcoming <span className="gradient-text">Events &amp; Festivals</span>
            </h2>
            <div className="gold-line-center" />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: '1.5rem' }}>
            {events.map((ev, i) => (
              <div key={ev.name} className={`card-border reveal d${(i+1)*100}`} style={{ padding: '1.75rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', marginBottom: '1.25rem' }}>
                  <div style={{ background: 'linear-gradient(135deg,#fff0dc,#ffe0a0)', borderRadius: '1rem', padding: '.75rem 1rem', textAlign: 'center', minWidth: '4rem' }}>
                    <p style={{ fontFamily: 'var(--font-cinzel),serif', fontSize: '1.5rem', fontWeight: 900, color: '#ed6800', lineHeight: 1 }}>{ev.date}</p>
                    <p style={{ fontSize: '.65rem', fontWeight: 700, color: '#c45500', textTransform: 'uppercase', letterSpacing: '.08em' }}>{ev.month}</p>
                  </div>
                  <div>
                    <span style={{ fontSize: '1.5rem' }}>{ev.icon}</span>
                    <h3 style={{ fontFamily: 'var(--font-cinzel),serif', fontSize: '.9rem', fontWeight: 700, color: '#1a0900', marginTop: '.2rem' }}>{ev.name}</h3>
                  </div>
                </div>
                <p style={{ fontSize: '.84rem', color: '#4a2800', lineHeight: 1.75 }}>{ev.desc}</p>
              </div>
            ))}
          </div>
          <div className="reveal" style={{ textAlign: 'center', marginTop: '2.5rem' }}>
            <Link href="/events" className="btn-primary">View All Events →</Link>
          </div>
        </div>
      </section>

      {/* SECTION 6 — GALLERY (client component) */}
      <GallerySection />

      {/* SECTION 7 — TESTIMONIALS */}
      <section className="sec-warm">
        <div className="wrap">
          <div className="reveal" style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <span className="section-badge">Devotee Stories</span>
            <h2 style={{ fontSize: 'clamp(1.8rem,3vw,2.6rem)', fontWeight: 700, color: '#1a0900' }}>
              Voices of <span className="gradient-text">Devotion</span>
            </h2>
            <div className="gold-line-center" />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: '1.5rem' }}>
            {testimonials.map((t, i) => (
              <div key={t.author} className={`card-border reveal d${(i+1)*100}`} style={{ padding: '2rem', position: 'relative' }}>
                <div style={{ fontSize: '3rem', color: 'rgba(237,104,0,.15)', fontFamily: 'serif', lineHeight: 1, marginBottom: '.5rem' }}>"</div>
                <p style={{ fontSize: '.9rem', lineHeight: 1.85, color: '#4a2800', marginBottom: '1.5rem', fontStyle: 'italic' }}>{t.quote}</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '.75rem' }}>
                  <div style={{ width: '2.5rem', height: '2.5rem', borderRadius: '50%', background: 'linear-gradient(135deg,#ed6800,#c45500)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700, fontSize: '.9rem' }}>
                    {t.author.charAt(0)}
                  </div>
                  <div>
                    <p style={{ fontWeight: 700, color: '#1a0900', fontSize: '.88rem' }}>{t.author}</p>
                    <p style={{ fontSize: '.75rem', color: '#6a4020' }}>{t.city}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8 — CTA */}
      <section className="sec-saffron">
        <div className="wrap">
          <div className="reveal" style={{ textAlign: 'center' }}>
            <p style={{ fontSize: '3rem', marginBottom: '1rem' }}>🙏</p>
            <h2 style={{ fontSize: 'clamp(1.8rem,3vw,2.6rem)', fontWeight: 700, color: 'white', marginBottom: '1rem', fontFamily: 'var(--font-cinzel),serif' }}>
              Hare Krishna! Begin Your<br />Spiritual Journey Today
            </h2>
            <p style={{ color: 'rgba(255,255,255,.85)', maxWidth: '500px', margin: '0 auto 2rem', lineHeight: 1.8 }}>
              Whether you seek blessings, wish to donate, want to volunteer, or plan a sacred pilgrimage — ISKCON Ayodhya welcomes you with open arms.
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
