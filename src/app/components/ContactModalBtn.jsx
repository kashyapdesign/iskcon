'use client';
import { useState } from 'react';
import Modal from './Modal';

const fLabel = { display:'block', fontSize:'.78rem', fontWeight:600, color:'#6a4020', marginBottom:'.35rem', textTransform:'uppercase', letterSpacing:'.08em', fontFamily:'var(--font-poppins),sans-serif' };
const fInput = { width:'100%', padding:'.7rem 1rem', border:'1.5px solid rgba(237,104,0,.25)', borderRadius:'.75rem', fontSize:'.9rem', fontFamily:'var(--font-poppins),sans-serif', color:'#1a0900', background:'white', outline:'none', boxSizing:'border-box' };

export default function ContactModalBtn() {
  const [modal, setModal]       = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => { e.preventDefault(); setSubmitted(true); };

  return (
    <>
      <button onClick={() => { setSubmitted(false); setModal(true); }} className="btn-primary" style={{ border:'none', cursor:'pointer' }}>
        📩 Send a Message
      </button>

      <Modal isOpen={modal} onClose={() => setModal(false)} title="📩 Send Us a Message">
        {submitted ? (
          <div style={{ textAlign:'center', padding:'2rem 0' }}>
            <div style={{ fontSize:'3.5rem', marginBottom:'1rem' }}>🙏</div>
            <h4 style={{ fontFamily:'var(--font-cinzel),serif', fontSize:'1.1rem', fontWeight:700, color:'#1a0900', marginBottom:'.75rem' }}>Message Received!</h4>
            <p style={{ fontSize:'.9rem', lineHeight:1.75, color:'#6a4020' }}>Thank you for reaching out. Our team will respond to your message within 24 hours. Hare Krishna!</p>
            <button onClick={() => setModal(false)} className="btn-primary" style={{ marginTop:'1.5rem', border:'none', cursor:'pointer' }}>Close</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display:'flex', flexDirection:'column', gap:'1rem' }}>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem' }}>
              <div>
                <label style={fLabel}>First Name *</label>
                <input required style={fInput} type="text" placeholder="First name" />
              </div>
              <div>
                <label style={fLabel}>Last Name *</label>
                <input required style={fInput} type="text" placeholder="Last name" />
              </div>
            </div>
            <div>
              <label style={fLabel}>Email *</label>
              <input required style={fInput} type="email" placeholder="email@example.com" />
            </div>
            <div>
              <label style={fLabel}>Phone</label>
              <input style={fInput} type="tel" placeholder="+91 00000 00000" />
            </div>
            <div>
              <label style={fLabel}>Subject *</label>
              <select required style={fInput}>
                <option value="">— Select a topic —</option>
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
              <label style={fLabel}>Your Message *</label>
              <textarea required style={{ ...fInput, minHeight:'100px', resize:'vertical' }} placeholder="How can we help you?" />
            </div>
            <button type="submit" className="btn-primary" style={{ width:'100%', justifyContent:'center', border:'none', cursor:'pointer', marginTop:'.5rem' }}>
              📩 Send Message
            </button>
          </form>
        )}
      </Modal>
    </>
  );
}
