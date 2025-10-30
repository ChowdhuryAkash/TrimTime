import React, { useMemo } from 'react';
import '../css/home.css';
import logo from '../images/TrimTime.png';

const VILLAGES = [
  { id: 'kshirgram', label: 'Kshirgram' },
  { id: 'kaichar', label: 'Kaichar' },
  { id: 'itta', label: 'Itta' },
];

function makeSalons() {
  const list = [];
  VILLAGES.forEach(v => {
    for (let i = 1; i <= 10; i++) {
      const id = `${v.id}-${i}`;
      const name = `${v.label} Salon ${i}`;
      const rating = +(3.8 + Math.random() * 1.6).toFixed(1);
      const queue = Math.floor(Math.random() * 8) + 1;
      const est = 10 + Math.floor(Math.random() * 60);
      const image = 'https://media.istockphoto.com/id/1158468207/photo/exterior-of-hairclubbing-a-trendy-hair-salon-in-soho-london.jpg?s=612x612&w=0&k=20&c=WWiP9y6NuhGqfS8rxUsoX_54r5sRpvMCC2ZfEfZ8qxQ=';
      const hairBaseOptions = [40, 50, 60];
      const hairBase = hairBaseOptions[Math.floor(Math.random() * hairBaseOptions.length)];
      const hairPrices = [hairBase, Math.max(20, hairBase - 10), hairBase + 10];
      const beardBaseOptions = [20, 30];
      const beardBase = beardBaseOptions[Math.floor(Math.random() * beardBaseOptions.length)];
      const beardPrices = [beardBase, Math.max(10, beardBase - 10)];
      const isOpen = Math.random() > 0.25;
      list.push({ id, name, rating, queue, est, village: v.id, image, hairPrices, beardPrices, hairBase, beardBase, isOpen });
    }
  });
  return list;
}

export default function SalonDetails({ id }) {
  const salons = useMemo(() => makeSalons(), []);
  const s = salons.find(x => x.id === id);

  if (!s) {
    return (
      <main className="home-page">
        <div className="section-card">
          <h3 className="section-title">Salon not found</h3>
          <div className="no-results">We couldn't find that salon. Try going back to Home.</div>
        </div>
      </main>
    );
  }

  // derive some service prices from base values for demo
  const services = [
    { key: 'haircut', label: 'Haircut', price: s.hairBase },
    { key: 'beard', label: 'Beard', price: s.beardBase },
    { key: 'massage', label: 'Head Massage', price: Math.max(60, s.hairBase * 2) },
    { key: 'facial', label: 'Facial', price: s.hairBase + 40 },
    { key: 'facewash', label: 'Facewash', price: Math.max(10, Math.floor(s.hairBase / 2)) },
  ];

  const bookNow = () => {
    const booking = { salonId: s.id, salonName: s.name, time: new Date().toLocaleTimeString(), est: s.est };
    try { localStorage.setItem('tt_today_booking', JSON.stringify(booking)); } catch {}
    // navigate back to home where booking will be visible
    window.location.hash = '#/home';
  };

  // create a small gallery array (reuse same image for demo)
  const gallery = [s.image, s.image, s.image, s.image];

  return (
    <main className="home-page">
      <header className="home-top">
        <div className="home-left">
          <img src={logo} alt="TrimTime" className="app-logo" />
        </div>
      </header>

  <section className={"section-card salon-details " + (s.isOpen ? '' : 'closed')}>
        <div className="gallery" aria-hidden>
          {gallery.map((img, i) => (
            <img key={i} src={img} alt={`${s.name} ${i+1}`} />
          ))}
        </div>

        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginTop:'0.6rem'}}>
          <div style={{display:'flex', alignItems:'center', gap:'0.6rem'}}>
            <div className={"open-tag " + (s.isOpen ? 'open' : 'closed')}>{s.isOpen ? 'Open' : 'Closed'}</div>
            <h2 style={{margin:0}}>{s.name}</h2>
          </div>
          <div style={{textAlign:'right'}}>
            <div style={{fontWeight:800, color:'var(--accent)'}}>{s.queue} waiting</div>
            <div style={{color:'var(--muted)'}}>Est. {s.est} min</div>
          </div>
        </div>

        <div className="sal-sub" style={{marginTop:'0.5rem'}}>Rating {s.rating} • {VILLAGES.find(v=>v.id===s.village).label}</div>

        <hr style={{border:'none',height:1,background:'rgba(255,255,255,0.03)',margin:'12px 0'}} />

        <div className="section-title" style={{marginBottom:'0.5rem'}}>Services & Prices</div>
        <div className="service-list">
          {services.map(serv => (
            <div className="service-row" key={serv.key}>
              <div className="service-label">{serv.label}</div>
              <div className="service-price">₹{serv.price}</div>
            </div>
          ))}
        </div>

        <div style={{marginTop:'1rem'}}>
          <div className="section-title" style={{marginBottom:'0.5rem'}}>Other details</div>
          <div className="fav-sub">Contact: +91 98765 43210</div>
          <div className="fav-sub">Address: Main Road, {VILLAGES.find(v=>v.id===s.village).label}</div>
          <div className="fav-sub">Hours: 09:00 AM - 08:00 PM</div>
        </div>

        <div style={{marginTop:'1rem', display:'flex', justifyContent:'center'}}>
          {s.isOpen ? (
            <button className="btn small book-btn" onClick={bookNow} aria-label="Book appointment">Book an appointment</button>
          ) : (
            <div className="closed-note">Currently closed — bookings unavailable</div>
          )}
        </div>
      </section>
    </main>
  );
}
