import Link from 'next/link';

export const metadata = {
  title: 'About Us | ISKCON Ayodhya',
  description: 'Learn about ISKCON Ayodhya — our sacred mission, Vedic philosophy, founder Srila Prabhupada, and our devotional journey in the holy land of Ayodhya.',
};

const pillars = [
  { icon: '📿', title: 'Bhakti Yoga',    desc: 'The path of loving devotion to the Supreme Lord as taught by Srila Prabhupada and the Vaishnava tradition.' },
  { icon: '🍽️', title: 'Seva (Service)', desc: 'Selfless service to the Lord, His devotees, and all living beings as the highest spiritual practice.' },
  { icon: '📖', title: 'Sadhu Sanga',    desc: 'Association with saintly devotees, scripture study, and regular participation in kirtan and katha.' },
  { icon: '🌺', title: 'Sadhana Bhakti', desc: 'Daily regulated devotional practices — aarti, japa, Deity worship — that purify and elevate the soul.' },
];

const schedule = [
  { time: '4:30 AM',  activity: 'Mangala Aarti',          desc: 'First darshan of the day — greet the Lord at dawn.' },
  { time: '7:15 AM',  activity: 'Guru Puja & Bhagavatam', desc: 'Morning Bhagavatam class and offerings to the spiritual master.' },
  { time: '12:00 PM', activity: 'Raj Bhoga Aarti',        desc: 'Grand midday offering of sumptuous preparations to the Deities.' },
  { time: '4:30 PM',  activity: 'Utthapana Aarti',        desc: 'Afternoon ceremony as the Lord awakes from His rest.' },
  { time: '6:45 PM',  activity: 'Sandhya Aarti',          desc: 'Evening kirtan and arati — most attended ceremony of the day.' },
  { time: '8:30 PM',  activity: 'Shayana Aarti',          desc: 'Peaceful final ceremony as the Lord retires for the night.' },
];

const milestones = [
  { year: '1966', event: 'ISKCON Founded',      desc: 'Srila Prabhupada founds ISKCON in New York, starting a global devotional movement.' },
  { year: '1977', event: "Prabhupada's Legacy", desc: 'The founder-acharya departs, leaving behind hundreds of temples worldwide.' },
  { year: '2005', event: 'Ayodhya Chapter',     desc: "ISKCON establishes its presence in the sacred city of Lord Ram's birth." },
  { year: '2024', event: 'New Temple Complex',  desc: 'A modern, expansive temple complex inaugurated in the divine dham.' },
];

export default function AboutPage() {
  return (
    <main style={{ overflow: 'hidden' }}>

      {/* HERO */}
      <section className="hero-dark-sm" style={{ minHeight: '62vh' }}>
        <div className="hero-pattern" />
        <div className="hero-om-bg" style={{ fontSize: 'clamp(4rem,10vw,14rem)', opacity: 0.08 }}>ॐ</div>
        <div className="wrap" style={{ position: 'relative', zIndex: 10, width: '100%', padding: '9.5rem 1.5rem 5rem' }}>
          <div className="hero-grid">

            <div>
              <span className="section-badge light">Our Sacred Story</span>
              <h1 style={{ fontSize: 'clamp(2rem,4vw,3.2rem)', fontWeight: 700, color: 'white', marginBottom: '1.25rem', marginTop: '.5rem', lineHeight: 1.2 }}>
                A Place of <span className="gradient-text-gold">Devotion</span>,<br />Service &amp; Culture
              </h1>
              <p style={{ fontSize: '1rem', color: 'rgba(255,255,255,.65)', lineHeight: 1.8 }}>
                Built on the timeless teachings of Srila Prabhupada, ISKCON Ayodhya stands as a beacon of bhakti, spiritual education, and divine love in the holy dham.
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              {[
                { num: '2005', label: 'Est. in Ayodhya', icon: '🛕' },
                { num: '25+',  label: 'Years of Seva',   icon: '📿' },
                { num: '30+',  label: 'Festivals/Year',  icon: '🎪' },
                { num: '108+', label: 'Global Temples',  icon: '🌏' },
              ].map((s) => (
                <div key={s.label} style={{ background: 'rgba(255,255,255,.04)', backdropFilter: 'blur(12px)', border: '1px solid rgba(237,104,0,.2)', borderRadius: '1.25rem', padding: '1.5rem', textAlign: 'center' }}>
                  <div style={{ fontSize: '1.75rem', marginBottom: '.5rem' }}>{s.icon}</div>
                  <div style={{ fontFamily: 'var(--font-cinzel),serif', fontSize: '1.5rem', fontWeight: 700, color: '#ed6800', lineHeight: 1 }}>{s.num}</div>
                  <div style={{ fontSize: '.72rem', color: 'rgba(255,255,255,.5)', textTransform: 'uppercase', letterSpacing: '.08em', marginTop: '.35rem' }}>{s.label}</div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* MISSION / VISION / PHILOSOPHY */}
      <section className="sec-warm">
        <div className="wrap">
          <div className="reveal" style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <span className="section-badge">Our Purpose</span>
            <h2 style={{ fontSize: 'clamp(1.8rem,3vw,2.6rem)', fontWeight: 700, color: '#1a0900' }}>
              Mission, Vision &amp; <span className="gradient-text">Philosophy</span>
            </h2>
            <div className="gold-line-center" />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: '1.5rem' }}>
            {[
              { icon: '🎯', title: 'Our Mission', color: '#ed6800', content: 'To spread the divine message of Bhagavad Gita and Srimad Bhagavatam, making Krishna consciousness accessible to every soul in the holy city of Ayodhya and beyond.' },
              { icon: '🔭', title: 'Our Vision',  color: '#c45a00', content: 'A spiritually awakened society rooted in Vedic culture, where every individual has the opportunity to develop love for God through devotional service.' },
              { icon: '📜', title: 'Philosophy',  color: '#9b4400', content: 'We follow the Vaishnava tradition of Achintya Bheda Abheda — simultaneous oneness and difference — as revealed in the teachings of Sri Chaitanya Mahaprabhu.' },
            ].map((c, i) => (
              <div key={c.title} className={`card-border reveal-scale d${(i+1)*100}`} style={{ padding: '2rem' }}>
                <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{c.icon}</div>
                <h3 style={{ fontFamily: 'var(--font-cinzel),serif', fontSize: '1rem', fontWeight: 700, color: '#1a0900', marginBottom: '.875rem' }}>{c.title}</h3>
                <p style={{ fontSize: '.88rem', lineHeight: 1.8, color: '#4a2800' }}>{c.content}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOUR PILLARS */}
      <section className="sec-dark">
        <div className="wrap">
          <div className="reveal" style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <span className="section-badge light">The Path</span>
            <h2 style={{ fontSize: 'clamp(1.8rem,3vw,2.6rem)', fontWeight: 700, color: 'white' }}>
              Four <span className="gradient-text-gold">Pillars</span> of Practice
            </h2>
            <div className="gold-line-center" />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: '1.25rem' }}>
            {pillars.map((p, i) => (
              <div key={p.title} className={`card-glass reveal d${(i+1)*100}`} style={{ padding: '2rem' }}>
                <div className="seva-icon-dark" style={{ marginBottom: '1.25rem' }}>{p.icon}</div>
                <h3 style={{ fontFamily: 'var(--font-cinzel),serif', fontSize: '.95rem', fontWeight: 700, color: 'white', marginBottom: '.625rem' }}>{p.title}</h3>
                <p style={{ fontSize: '.85rem', lineHeight: 1.75, color: 'rgba(255,255,255,.6)' }}>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DAILY SCHEDULE */}
      <section className="sec-light" id="schedule">
        <div className="wrap">
          <div className="reveal" style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <span className="section-badge">Daily Darshan</span>
            <h2 style={{ fontSize: 'clamp(1.8rem,3vw,2.6rem)', fontWeight: 700, color: '#1a0900' }}>
              Temple <span className="gradient-text">Schedule</span>
            </h2>
            <div className="gold-line-center" />
          </div>
          <div style={{ maxWidth: '700px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {schedule.map((s, i) => (
              <div key={s.time} className={`card-border reveal d${(i+1)*100}`} style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', padding: '1.25rem 1.75rem' }}>
                <div style={{ minWidth: '80px', textAlign: 'center' }}>
                  <span style={{ fontFamily: 'var(--font-cinzel),serif', fontSize: '.82rem', fontWeight: 700, color: '#ed6800' }}>{s.time}</span>
                </div>
                <div style={{ width: '1px', height: '40px', background: 'rgba(237,104,0,.2)', flexShrink: 0 }} />
                <div>
                  <p style={{ fontWeight: 600, color: '#1a0900', fontSize: '.9rem', marginBottom: '.2rem' }}>{s.activity}</p>
                  <p style={{ fontSize: '.8rem', color: '#6a4020', lineHeight: 1.6 }}>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="sec-warm">
        <div className="wrap">
          <div className="reveal" style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <span className="section-badge">Our Journey</span>
            <h2 style={{ fontSize: 'clamp(1.8rem,3vw,2.6rem)', fontWeight: 700, color: '#1a0900' }}>
              Milestones &amp; <span className="gradient-text">History</span>
            </h2>
            <div className="gold-line-center" />
          </div>
          <div style={{ maxWidth: '720px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '2rem', position: 'relative' }}>
            <div style={{ position: 'absolute', left: '3.5rem', top: 0, bottom: 0, width: '2px', background: 'linear-gradient(to bottom,#ed6800,rgba(237,104,0,.1))' }} />
            {milestones.map((m, i) => (
              <div key={m.year} className={`reveal d${(i+1)*100}`} style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
                <div style={{ minWidth: '7rem', textAlign: 'center', position: 'relative', zIndex: 1 }}>
                  <span style={{ display: 'inline-block', background: '#ed6800', color: 'white', fontFamily: 'var(--font-cinzel),serif', fontWeight: 700, fontSize: '.82rem', padding: '.4rem .9rem', borderRadius: '2rem' }}>{m.year}</span>
                </div>
                <div className="card-border" style={{ flex: 1, padding: '1.25rem 1.5rem' }}>
                  <p style={{ fontWeight: 700, color: '#1a0900', marginBottom: '.35rem' }}>{m.event}</p>
                  <p style={{ fontSize: '.84rem', color: '#6a4020', lineHeight: 1.7 }}>{m.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="sec-saffron">
        <div className="wrap">
          <div className="reveal" style={{ textAlign: 'center' }}>
            <p style={{ fontSize: '3rem', marginBottom: '1rem' }}>🛕</p>
            <h2 style={{ fontSize: 'clamp(1.8rem,3vw,2.6rem)', fontWeight: 700, color: 'white', marginBottom: '1rem', fontFamily: 'var(--font-cinzel),serif' }}>
              Come, Be Part of Something Divine
            </h2>
            <p style={{ color: 'rgba(255,255,255,.85)', marginBottom: '2rem', maxWidth: '500px', margin: '0 auto 2rem', lineHeight: 1.8 }}>
              Join thousands of devotees who have found peace, purpose, and divine connection at ISKCON Ayodhya.
            </p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
              <Link href="/booking"  className="btn-primary" style={{ background: 'white', color: '#ed6800' }}>🏨 Plan Your Visit</Link>
              <Link href="/donation" className="btn-outline-light">🌺 Offer Seva</Link>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
