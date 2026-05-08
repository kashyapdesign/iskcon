import Link from 'next/link';
import BookingModalBtns from '../components/BookingModalBtns';
import RoomBookingModal from '../components/RoomBookingModal';

export const metadata = {
  title: 'Stay & Booking | ISKCON Ayodhya',
  description: 'Book your spiritual stay at ISKCON Ayodhya guest house and pre-book prasadam. Peaceful accommodation for pilgrims and devotees visiting the holy dham.',
};

const rooms = [
  {
    icon: '🛏️', title: 'Devotee Dormitory', price: '₹300/night',
    features: ['AC dormitory beds', 'Common bathrooms', 'Temple proximity', 'Prasadam included'],
    desc: 'Simple, clean accommodation for solo devotees and pilgrims who value austerity and community living.',
    img: '/prasadam-hall.jpg',
  },
  {
    icon: '🏠', title: 'Private Room', price: '₹1,200/night',
    features: ['AC private room', 'Attached bathroom', 'Wi-Fi & TV', 'Daily prasadam'],
    desc: 'Comfortable private rooms for families and individuals seeking a peaceful temple stay with modern amenities.',
    img: '/temple-gardens.jpg',
    popular: true,
  },
  {
    icon: '🌟', title: 'Deluxe Suite', price: '₹2,500/night',
    features: ['Spacious AC suite', 'Premium bathroom', 'Balcony & city view', 'Priority prasadam'],
    desc: 'Premium suites with beautiful views for a luxurious spiritual retreat in the sacred dham of Lord Ram.',
    img: '/about-iskcon-ayodhya.jpg',
  },
];

const facilities = [
  { icon: '🍽️', name: 'Daily Prasadam'      },
  { icon: '📿', name: 'Morning Aarti Access' },
  { icon: '📖', name: 'Bhagavatam Classes'   },
  { icon: '🅿️', name: 'Free Parking'         },
  { icon: '📶', name: 'High-Speed Wi-Fi'      },
  { icon: '🧹', name: 'Daily Housekeeping'   },
  { icon: '🔒', name: '24/7 Security'         },
  { icon: '🚖', name: 'Airport Transfers'     },
];

const guidelines = [
  { icon: '🚭', rule: 'No smoking on premises'                  },
  { icon: '🥩', rule: 'No non-vegetarian food'                  },
  { icon: '🎵', rule: 'Peaceful atmosphere — no loud music'     },
  { icon: '⏰', rule: 'Check-in: 12 PM · Check-out: 10 AM'     },
  { icon: '🛕', rule: 'Respectful temple attire required'       },
  { icon: '📿', rule: 'Participation in morning aarti encouraged' },
];

const prasadam = [
  { name: 'Breakfast Prasadam', time: '8:00 AM – 9:30 AM',  icon: '🌅', items: 'Upma, Poha, Fruits, Herbal Tea' },
  { name: 'Lunch Prasadam',     time: '12:30 PM – 2:00 PM', icon: '☀️', items: 'Rice, Dal, Sabzi, Roti, Salad, Chutney' },
  { name: 'Evening Snacks',     time: '5:00 PM – 6:00 PM',  icon: '🌤️', items: 'Samosa, Chai, Ladoo' },
  { name: 'Dinner Prasadam',    time: '7:30 PM – 9:00 PM',  icon: '🌙', items: 'Full sattvic dinner with kheer' },
];

export default function BookingPage() {
  return (
    <main style={{ overflow: 'hidden' }}>

      {/* HERO */}
      <section className="hero-dark-sm" style={{ minHeight: '62vh' }}>
        <div className="hero-pattern" />
        <div className="hero-om-bg" style={{ fontSize: 'clamp(4rem,10vw,14rem)', opacity: 0.08 }}>🏨</div>
        <div className="wrap" style={{ position: 'relative', zIndex: 10, width: '100%', padding: '9.5rem 1.5rem 5rem' }}>
          <div className="hero-grid">

            <div>
              <span className="section-badge light">Stay in the Dham</span>
              <h1 style={{ fontSize: 'clamp(2rem,4vw,3.2rem)', fontWeight: 700, color: 'white', marginBottom: '1.25rem', marginTop: '.75rem', lineHeight: 1.2 }}>
                Your Sacred <span className="gradient-text-gold">Home Away from Home</span>
              </h1>
              <p style={{ fontSize: '1rem', color: 'rgba(255,255,255,.65)', lineHeight: 1.8, marginBottom: '2rem' }}>
                Experience a spiritually enriching stay at ISKCON Ayodhya. Wake up to aartis, take darshan, and immerse in the divine atmosphere of Ayodhya dham.
              </p>
              <BookingModalBtns />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <p style={{ fontFamily: 'var(--font-cinzel),serif', fontSize: '.75rem', fontWeight: 700, color: '#ed6800', textTransform: 'uppercase', letterSpacing: '.12em', marginBottom: '.25rem' }}>Room Types</p>
              {[
                { icon: '🛏️', name: 'Devotee Dormitory', price: '₹300/night',   desc: 'AC beds · Prasadam included' },
                { icon: '🏠', name: 'Private Room',       price: '₹1,200/night', desc: 'AC · Wi-Fi · Attached bath'  },
                { icon: '🌟', name: 'Deluxe Suite',       price: '₹2,500/night', desc: 'Balcony · Premium amenities' },
              ].map((r) => (
                <div key={r.name} style={{ display: 'flex', alignItems: 'center', gap: '1rem', background: 'rgba(255,255,255,.04)', backdropFilter: 'blur(12px)', border: '1px solid rgba(237,104,0,.18)', borderRadius: '1rem', padding: '1rem 1.25rem' }}>
                  <span style={{ fontSize: '1.5rem', flexShrink: 0 }}>{r.icon}</span>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontFamily: 'var(--font-cinzel),serif', fontSize: '.82rem', fontWeight: 700, color: 'white', marginBottom: '.1rem' }}>{r.name}</p>
                    <p style={{ fontSize: '.72rem', color: 'rgba(255,255,255,.45)' }}>{r.desc}</p>
                  </div>
                  <span style={{ fontFamily: 'var(--font-cinzel),serif', fontSize: '.9rem', fontWeight: 700, color: '#ed6800', flexShrink: 0 }}>{r.price}</span>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* ROOM CARDS — with inline booking modal */}
      <section className="sec-warm" id="rooms">
        <div className="wrap">
          <div className="reveal" style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <span className="section-badge">Accommodation</span>
            <h2 style={{ fontSize: 'clamp(1.8rem,2.5vw,2.2rem)', fontWeight: 700, color: '#1a0900', marginBottom: '.75rem' }}>
              Choose Your <span className="gradient-text">Sacred Stay</span>
            </h2>
            <div className="gold-line-center" />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: '1.5rem' }}>
            <RoomBookingModal rooms={rooms} />
          </div>
        </div>
      </section>

      {/* PRASADAM SCHEDULE */}
      <section className="sec-dark" id="prasadam">
        <div className="wrap">
          <div className="reveal" style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <span className="section-badge light">Divine Food</span>
            <h2 style={{ fontSize: 'clamp(1.8rem,3vw,2.6rem)', fontWeight: 700, color: 'white' }}>
              Prasadam <span className="gradient-text-gold">Schedule</span>
            </h2>
            <div className="gold-line-center" />
            <p style={{ color: 'rgba(255,255,255,.6)', maxWidth: '480px', margin: '0 auto', fontSize: '.95rem', lineHeight: 1.75 }}>
              All meals are lovingly prepared as an offering to the Lord — pure, sattvic, and full of divine grace.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: '1.25rem', maxWidth: '900px', margin: '0 auto' }}>
            {prasadam.map((p, i) => (
              <div key={p.name} className={`card-glass reveal d${(i+1)*100}`} style={{ padding: '1.75rem' }}>
                <div style={{ fontSize: '2rem', marginBottom: '.75rem' }}>{p.icon}</div>
                <p style={{ fontFamily: 'var(--font-cinzel),serif', fontSize: '.85rem', fontWeight: 700, color: 'white', marginBottom: '.3rem' }}>{p.name}</p>
                <p style={{ fontSize: '.75rem', color: '#ed6800', fontWeight: 600, marginBottom: '.75rem' }}>{p.time}</p>
                <p style={{ fontSize: '.78rem', color: 'rgba(255,255,255,.5)', lineHeight: 1.65 }}>{p.items}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FACILITIES */}
      <section className="sec-light">
        <div className="wrap">
          <div className="reveal" style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <span className="section-badge">Amenities</span>
            <h2 style={{ fontSize: 'clamp(1.8rem,3vw,2.6rem)', fontWeight: 700, color: '#1a0900' }}>
              Guest <span className="gradient-text">Facilities</span>
            </h2>
            <div className="gold-line-center" />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(160px,1fr))', gap: '1rem', maxWidth: '800px', margin: '0 auto' }}>
            {facilities.map((f, i) => (
              <div key={f.name} className={`card-border reveal-scale d${(i+1)*100}`} style={{ padding: '1.5rem', textAlign: 'center' }}>
                <div style={{ fontSize: '2rem', marginBottom: '.75rem' }}>{f.icon}</div>
                <p style={{ fontSize: '.82rem', fontWeight: 600, color: '#1a0900' }}>{f.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GUIDELINES */}
      <section className="sec-warm">
        <div className="wrap">
          <div className="reveal" style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <span className="section-badge">House Rules</span>
            <h2 style={{ fontSize: 'clamp(1.8rem,3vw,2.6rem)', fontWeight: 700, color: '#1a0900' }}>
              Ashram <span className="gradient-text">Guidelines</span>
            </h2>
            <div className="gold-line-center" />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: '1rem', maxWidth: '800px', margin: '0 auto' }}>
            {guidelines.map((g, i) => (
              <div key={g.rule} className={`reveal d${(i+1)*100}`} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem 1.25rem', background: 'rgba(255,255,255,.7)', borderRadius: '1rem', border: '1px solid rgba(237,104,0,.1)' }}>
                <span style={{ fontSize: '1.5rem', flexShrink: 0 }}>{g.icon}</span>
                <p style={{ fontSize: '.84rem', color: '#1a0900', fontWeight: 500 }}>{g.rule}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="sec-saffron">
        <div className="wrap">
          <div className="reveal" style={{ textAlign: 'center' }}>
            <p style={{ fontSize: '3rem', marginBottom: '1rem' }}>🏨</p>
            <h2 style={{ fontSize: 'clamp(1.8rem,3vw,2.6rem)', fontWeight: 700, color: 'white', marginBottom: '1rem', fontFamily: 'var(--font-cinzel),serif' }}>
              Begin Your Sacred Journey
            </h2>
            <p style={{ color: 'rgba(255,255,255,.85)', maxWidth: '500px', margin: '0 auto 2rem', lineHeight: 1.8 }}>
              Limited rooms available — book your stay in the divine dham of Lord Ram and experience unparalleled spiritual bliss.
            </p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
              <Link href="/contact"  className="btn-primary" style={{ background: 'white', color: '#ed6800' }}>📞 Contact for Group Bookings</Link>
              <Link href="/donation" className="btn-outline-light">🌺 Support Our Seva</Link>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
