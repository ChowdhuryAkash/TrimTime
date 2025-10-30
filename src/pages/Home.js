import React, { useEffect, useMemo, useState } from 'react';
import '../css/home.css';
import logo from '../images/TrimTime.png';

// programmatically generate 10 salons per village (clean and compact)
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
      const rating = +(3.8 + Math.random() * 1.6).toFixed(1); // 3.8-5.4
      const queue = Math.floor(Math.random() * 8) + 1; // 1-8
      const est = 10 + Math.floor(Math.random() * 60); // 10-70
      // Use the provided salon photo for all salons
      const image = 'https://media.istockphoto.com/id/1158468207/photo/exterior-of-hairclubbing-a-trendy-hair-salon-in-soho-london.jpg?s=612x612&w=0&k=20&c=WWiP9y6NuhGqfS8rxUsoX_54r5sRpvMCC2ZfEfZ8qxQ=';
      // price lists: choose a base hair price among 40/50/60 and vary per shop
      const hairBaseOptions = [40, 50, 60];
      const hairBase = hairBaseOptions[Math.floor(Math.random() * hairBaseOptions.length)];
      const hairPrices = [hairBase, Math.max(20, hairBase - 10), hairBase + 10];
      // beard price variation (20 or 30)
      const beardBaseOptions = [20, 30];
      const beardBase = beardBaseOptions[Math.floor(Math.random() * beardBaseOptions.length)];
      const beardPrices = [beardBase, Math.max(10, beardBase - 10)];
      // open/closed status (demo random) and store primary base prices separately for clearer display
      const isOpen = Math.random() > 0.25; // ~75% open
      list.push({ id, name, rating, queue, est, village: v.id, image, hairPrices, beardPrices, hairBase, beardBase, isOpen });
    }
  });
  return list;
}

export default function Home() {
  const [village, setVillage] = useState('kshirgram');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('recommended');
  const [favorites, setFavorites] = useState(() => {
    try {
      const raw = localStorage.getItem('tt_favs');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [salons] = useState(() => makeSalons());

  // today's booking stored in localStorage under 'tt_today_booking' (demo)
  const [todayBooking, setTodayBooking] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('tt_today_booking')) || null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try { localStorage.setItem('tt_favs', JSON.stringify(favorites)); } catch {}
  }, [favorites]);

  const toggleFav = id => {
    setFavorites(prev => (prev.includes(id) ? prev.filter(x => x !== id) : [id, ...prev]));
  };

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    let list = salons.filter(s => s.village === village);
    if (term) list = list.filter(s => s.name.toLowerCase().includes(term));
    if (sortBy === 'time') list = list.slice().sort((a, b) => a.est - b.est);
    else if (sortBy === 'lessPeople') list = list.slice().sort((a, b) => a.queue - b.queue);
    else if (sortBy === 'rating') list = list.slice().sort((a, b) => b.rating - a.rating);
    else list = list.slice().sort((a, b) => (favorites.includes(b.id) - favorites.includes(a.id)) || b.rating - a.rating);
    return list;
  }, [village, search, sortBy, favorites, salons]);

  const favList = salons.filter(s => favorites.includes(s.id));

  return (
    <main className="home-page">
      <header className="home-top">
        <div className="home-left">
          <img src={logo} alt="TrimTime" className="app-logo" />
        </div>

        <div className="home-user">
          <div className="user-icon" title="Profile" aria-hidden="false">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path d="M12 12c2.761 0 5-2.239 5-5s-2.239-5-5-5-5 2.239-5 5 2.239 5 5 5z" fill="currentColor" />
              <path d="M4 20c0-3.314 2.686-6 6-6h4c3.314 0 6 2.686 6 6v1H4v-1z" fill="currentColor" />
            </svg>
          </div>
        </div>
      </header>

      {/* Today's booking section */}
      <section className="section-card booking-section">
        <div className="section-header">
          <span className="section-icon" aria-hidden>
            {/* calendar icon */}
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M7 11h5v5H7z" fill="currentColor"/><path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.1 0-2 .9-2 2v13a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6c0-1.1-.9-2-2-2zM5 20V9h14v11H5z" fill="currentColor"/></svg>
          </span>
          <h4 className="section-title">Today's Booking</h4>
        </div>
        <div className="booking-body">
          {todayBooking ? (
            <article className="booking-card">
              <div className="bk-left">
                <div className="bk-salon">{todayBooking.salonName}</div>
                <div className="bk-meta">{todayBooking.time} • Est. {todayBooking.est} min</div>
              </div>
              <div className="bk-actions">
                <button className="btn small">View</button>
              </div>
            </article>
          ) : (
            <div className="no-booking">You haven't booked today.</div>
          )}
        </div>
      </section>

      {/* Favourites section */}
      <section className="section-card fav-section">
        <div className="section-header">
          <span className="section-icon" aria-hidden>
            {/* heart icon */}
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 21s-7.5-4.7-9.3-8.1C.8 9.9 4.1 6 7.6 6c1.9 0 3.3 1.2 4.4 2.4C12.1 7.2 13.5 6 15.4 6 18.9 6 22.2 9.9 21.3 12.9 19.5 16.3 12 21 12 21z" fill="currentColor"/></svg>
          </span>
          <h4 className="section-title">Favourites</h4>
        </div>
        <div className="fav-body">
          {favList.length === 0 ? (
            <div className="fav-empty">No favourite saloon.</div>
          ) : (
            <div className="fav-scroll">
              {favList.map(s => (
                            <article className={"fav-saloon-card " + (s.isOpen ? '' : 'closed')} key={s.id} onClick={() => window.location.hash = `#/salon/${s.id}`}>
                              <div className="fav-thumb"><img src={s.image} alt={s.name} /></div>
                              <div className="fav-info">
                                <div style={{display:'flex', alignItems:'center', gap:'0.5rem'}}>
                                  <div className={"open-tag " + (s.isOpen ? 'open' : 'closed')}>{s.isOpen ? 'Open' : 'Closed'}</div>
                                  <div className="fav-name">{s.name}</div>
                                </div>
                                <div className="fav-sub"><span className="waiting-num">{s.queue}</span> waiting • {s.est} min</div>
                                <div className="price-row small">
                                  <div className="price-chip small primary">Haircut: ₹{s.hairBase}</div>
                                  <div className="price-chip small primary">Beard: ₹{s.beardBase}</div>
                                </div>
                              </div>
                      <button className={"fav-heart small " + (favorites.includes(s.id) ? 'is-fav' : '')} onClick={(e) => { e.stopPropagation(); toggleFav(s.id); }} aria-label="toggle favorite">♥</button>
                    </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Search & sort section */}
      <section className="section-card search-section">
        <div className="section-header">
          <span className="section-icon" aria-hidden>
            {/* search icon */}
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79L20 21.49 21.49 20l-5.99-6zM9.5 14C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" fill="currentColor"/></svg>
          </span>
          <h4 className="section-title">Find a Saloon</h4>
        </div>

        <div className="search-row">
          <div className="village-and-sort">
            <div className="village-select">
              <label className="sr-label">Choose village</label>
              <select value={village} onChange={e => setVillage(e.target.value)}>
                {VILLAGES.map(v => <option key={v.id} value={v.id}>{v.label}</option>)}
              </select>
            </div>

            <div className="sort-select-wrap">
              <label className="sr-label">Sort by</label>
              <select className="sort-select" value={sortBy} onChange={e => setSortBy(e.target.value)}>
                <option value="recommended">Recommended</option>
                <option value="time">Earliest time</option>
                <option value="lessPeople">Less people</option>
                <option value="rating">Top rated</option>
              </select>
            </div>
          </div>

          <div className="search-area">
            <div className="search-input-wrap">
              <span className="search-icon" aria-hidden>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79L20 21.49 21.49 20l-5.99-6zM9.5 14C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" fill="currentColor"/></svg>
              </span>
              <input className="search-input" placeholder="Search saloon" value={search} onChange={e => setSearch(e.target.value)} />
            </div>
          </div>
        </div>
      </section>

      {/* Salon list section */}
      <section className="saloon-list section-card">
        <div className="section-header">
          <span className="section-icon" aria-hidden>
            {/* list icon */}
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 13h8v-2H3v2zm0 4h8v-2H3v2zm0-8h8V7H3v2zm10 4h8v-2h-8v2zm0 4h8v-2h-8v2zm0-8h8V7h-8v2z" fill="currentColor"/></svg>
          </span>
          <h4 className="section-title">Saloons in {VILLAGES.find(v=>v.id===village).label}</h4>
        </div>

        <div className="sal-list-grid">
          {filtered.map(s => (
            <article className={"saloon-card " + (s.isOpen ? '' : 'closed')} key={s.id} onClick={() => window.location.hash = `#/salon/${s.id}`}>
              <div className="sal-img-wrap">
                <img className="sal-img" src={s.image} alt={s.name} />
                <div className={"open-tag " + (s.isOpen ? 'open' : 'closed')}>{s.isOpen ? 'Open' : 'Closed'}</div>
                <button className={"fav-heart big fav-overlay " + (favorites.includes(s.id) ? 'is-fav' : '')} onClick={(e) => { e.stopPropagation(); toggleFav(s.id); }} aria-label="toggle favorite">♥</button>
              </div>
              <div className="sal-details">
                <div className="sal-name">{s.name}</div>
                <div className="sal-sub">Rating {s.rating} • {s.queue} waiting</div>
                <div className="sal-meta">Est. {s.est} min</div>
                <div className="price-row">
                  <div className="price-chip primary">Haircut: ₹{s.hairBase ?? (s.hairPrices && s.hairPrices[0])}</div>
                  <div className="price-chip primary">Beard: ₹{s.beardBase ?? (s.beardPrices && s.beardPrices[0])}</div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {filtered.length === 0 && <div className="no-results">No saloons found</div>}
      </section>
    </main>
  );
}
