import Link from 'next/link';
import DonationCampaignSection from '../components/DonationCampaignSection';

export const metadata = {
  title: 'Donate | ISKCON Ayodhya — Seva & Contribution',
  description: 'Support ISKCON Ayodhya through GauShala donation, Annadan Seva, festival campaigns, and other sacred sevas. Secure online donation.',
};

const otherSevas = [
  { icon: '🌸', title: 'Deity Flower Seva',   desc: 'Offer fresh flowers daily at the lotus feet of Lord Ram and Sita Devi.',                 amount: '₹500'   },
  { icon: '💡', title: 'Temple Lamp Seva',     desc: 'Keep the temple brilliantly lit and illuminate the path of devotion.',                    amount: '₹251'   },
  { icon: '📖', title: 'Book Distribution',    desc: 'Sponsor Bhagavad Gita and Bhagavatam distribution to seekers worldwide.',                 amount: '₹1,108' },
  { icon: '🏗️', title: 'Temple Construction', desc: 'Contribute to building and maintaining the eternal home of the Lord.',                     amount: '₹5,100' },
];

const impactStats = [
  { num: '5,000+', label: 'Meals Served Daily'     },
  { num: '50+',    label: 'Cows Cared For'          },
  { num: '30+',    label: 'Festivals Funded Yearly' },
  { num: '₹1Cr+', label: 'Seva Value Annually'     },
];

export default function DonationPage() {
  return (
    <main style={{ overflow: 'hidden' }}>

      {/* HERO */}
      <section className="hero-dark-sm" style={{ minHeight: '62vh' }}>
        <div className="hero-pattern" />
        <div className="hero-om-bg" style={{ fontSize: 'clamp(4rem,10vw,14rem)', opacity: 0.08 }}>🙏</div>
        <div className="wrap" style={{ position: 'relative', zIndex: 10, width: '100%', padding: '9.5rem 1.5rem 5rem' }}>
          <div className="hero-grid">

            <div>
              <span className="section-badge light">Sacred Seva</span>
              <h1 style={{ fontSize: 'clamp(2rem,4vw,3.2rem)', fontWeight: 700, color: 'white', marginBottom: '1.25rem', marginTop: '.75rem', lineHeight: 1.2 }}>
                Your Seva,<br /><span className="gradient-text-gold">Their Divine Service</span>
              </h1>
              <p style={{ fontSize: '1rem', color: 'rgba(255,255,255,.65)', lineHeight: 1.8, marginBottom: '2rem' }}>
                Every rupee you offer becomes a garland at the Lord's lotus feet. Support GauShala, feed the hungry through Annadan Seva, and make our festivals truly magnificent.
              </p>
              <Link href="#campaigns" className="btn-primary">🌸 Choose Your Seva</Link>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {[
                { icon: '🐄', seva: 'GauShala Seva', amount: '₹1,500', desc: 'Feeds a sacred cow for 1 week'   },
                { icon: '🍽️', seva: 'Annadan Seva',  amount: '₹1,000', desc: 'Feeds 10 devotees for a day'     },
                { icon: '🌸', seva: 'Deity Seva',     amount: '₹500',   desc: 'Daily flower offering to Lord'   },
                { icon: '🎪', seva: 'Festival Seva',  amount: '₹2,500', desc: 'Sponsors one festival program'   },
              ].map((s) => (
                <div key={s.seva} style={{ display: 'flex', alignItems: 'center', gap: '1rem', background: 'rgba(255,255,255,.04)', backdropFilter: 'blur(12px)', border: '1px solid rgba(237,104,0,.18)', borderRadius: '1rem', padding: '1rem 1.25rem' }}>
                  <span style={{ fontSize: '1.5rem', flexShrink: 0 }}>{s.icon}</span>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontFamily: 'var(--font-cinzel),serif', fontSize: '.82rem', fontWeight: 700, color: 'white', marginBottom: '.1rem' }}>{s.seva}</p>
                    <p style={{ fontSize: '.72rem', color: 'rgba(255,255,255,.45)' }}>{s.desc}</p>
                  </div>
                  <span style={{ fontFamily: 'var(--font-cinzel),serif', fontSize: '1rem', fontWeight: 700, color: '#ed6800', flexShrink: 0 }}>{s.amount}</span>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* IMPACT STATS */}
      <section className="stats-bar">
        <div className="wrap">
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', padding: '2.5rem 0' }}>
            {impactStats.map((s, i, arr) => (
              <div key={s.label} style={{ display: 'flex', alignItems: 'center' }}>
                <div className="reveal-scale" style={{ textAlign: 'center', padding: '0 2.5rem' }}>
                  <div className="stat-num">{s.num}</div>
                  <div className="stat-lbl">{s.label}</div>
                </div>
                {i < arr.length - 1 && <div className="stat-sep" />}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ACTIVE CAMPAIGNS (client component with modal) */}
      <DonationCampaignSection />

      {/* OTHER SEVAS */}
      <section className="sec-dark">
        <div className="wrap">
          <div className="reveal" style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <span className="section-badge light">More Ways to Serve</span>
            <h2 style={{ fontSize: 'clamp(1.8rem,3vw,2.6rem)', fontWeight: 700, color: 'white' }}>
              Other <span className="gradient-text-gold">Seva Opportunities</span>
            </h2>
            <div className="gold-line-center" />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: '1.25rem' }}>
            {otherSevas.map((s, i) => (
              <div key={s.title} className={`card-glass reveal d${(i+1)*100}`} style={{ padding: '2rem' }}>
                <div className="seva-icon-dark" style={{ marginBottom: '1.25rem' }}>{s.icon}</div>
                <h3 style={{ fontFamily: 'var(--font-cinzel),serif', fontSize: '.95rem', fontWeight: 700, color: 'white', marginBottom: '.625rem' }}>{s.title}</h3>
                <p style={{ fontSize: '.85rem', lineHeight: 1.75, color: 'rgba(255,255,255,.6)', marginBottom: '1.25rem' }}>{s.desc}</p>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontFamily: 'var(--font-cinzel),serif', fontSize: '1.1rem', fontWeight: 700, color: '#ed6800' }}>{s.amount}</span>
                  <button className="btn-primary" style={{ padding: '.5rem 1.25rem', fontSize: '.8rem' }}>Donate</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW TO DONATE */}
      <section className="sec-light">
        <div className="wrap">
          <div className="reveal" style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <span className="section-badge">Payment Methods</span>
            <h2 style={{ fontSize: 'clamp(1.8rem,3vw,2.6rem)', fontWeight: 700, color: '#1a0900' }}>
              Simple &amp; <span className="gradient-text">Secure</span> Donations
            </h2>
            <div className="gold-line-center" />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: '1.5rem' }}>
            {[
              { icon: '📱', title: 'UPI / PhonePe / GPay', desc: 'Instant payment using any UPI app. Scan QR or enter UPI ID.'              },
              { icon: '💳', title: 'Credit / Debit Card',  desc: 'Secure card payment via Razorpay. All major cards accepted.'               },
              { icon: '🏦', title: 'Net Banking / NEFT',   desc: "Direct bank transfer to ISKCON Ayodhya's official account."               },
              { icon: '🧾', title: '80G Tax Exemption',    desc: 'All donations are eligible for 80G tax deduction. Certificate provided.'  },
            ].map((m, i) => (
              <div key={m.title} className={`card-border reveal-scale d${(i+1)*100}`} style={{ padding: '2rem', textAlign: 'center' }}>
                <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{m.icon}</div>
                <h3 style={{ fontFamily: 'var(--font-cinzel),serif', fontSize: '.9rem', fontWeight: 700, color: '#1a0900', marginBottom: '.625rem' }}>{m.title}</h3>
                <p style={{ fontSize: '.84rem', lineHeight: 1.75, color: '#6a4020' }}>{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="sec-saffron">
        <div className="wrap">
          <div className="reveal" style={{ textAlign: 'center' }}>
            <p style={{ fontSize: '3rem', marginBottom: '1rem' }}>🌺</p>
            <h2 style={{ fontSize: 'clamp(1.8rem,3vw,2.6rem)', fontWeight: 700, color: 'white', marginBottom: '1rem', fontFamily: 'var(--font-cinzel),serif' }}>
              Every Rupee is a Prayer
            </h2>
            <p style={{ color: 'rgba(255,255,255,.85)', marginBottom: '2rem', maxWidth: '500px', margin: '0 auto 2rem', lineHeight: 1.8 }}>
              Your generosity keeps the sacred fires burning, the cows nourished, and thousands of pilgrims fed. Donate today and earn divine blessings.
            </p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
              <Link href="#campaigns" className="btn-primary" style={{ background: 'white', color: '#ed6800' }}>🙏 Donate Now</Link>
              <Link href="/contact"   className="btn-outline-light">Contact for Large Donation</Link>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
