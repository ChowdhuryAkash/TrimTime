import React, { useState } from 'react';
import '../css/auth.css';

export default function SignUp() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [village, setVillage] = useState('kshirgram');

  function handleSubmit(e) {
    e.preventDefault();
    // For now just log — you can replace with API call
    console.log({ name, phone: '+91' + phone, email, password, village });
    alert('Signed up (demo). Check console for payload.');
    window.location.hash = '#/login';
  }

  return (
    <main className="auth-page">
      <div className="auth-card">
        <h2 className="auth-title">Create account</h2>
        <p className="auth-sub">Join TrimTime — quick booking, no fuss.</p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label className="field">
            <span className="field-label">Full name</span>
            <input className="field-input" value={name} onChange={e=>setName(e.target.value)} placeholder="Your full name" required />
          </label>

          <label className="field">
            <span className="field-label">Phone</span>
            <div className="phone-row">
              <span className="phone-code">+91</span>
              <input className="field-input phone-input" value={phone} onChange={e=>setPhone(e.target.value)} placeholder="9876543210" inputMode="numeric" required />
            </div>
          </label>

          <label className="field">
            <span className="field-label">Email</span>
            <input className="field-input" type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" required />
          </label>

          <label className="field">
            <span className="field-label">Password</span>
            <input className="field-input" type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Choose a secure password" required />
          </label>

          <label className="field">
            <span className="field-label">Village</span>
            <select className="field-input" value={village} onChange={e=>setVillage(e.target.value)}>
              <option value="kshirgram">Kshirgram</option>
              <option value="kaichar">Kaichar</option>
              <option value="itta">Itta</option>
            </select>
          </label>

          <div className="btn-row">
            <button className="btn btn--primary" type="submit">Sign up</button>
          </div>
        </form>

        <p className="auth-foot">Already have an account? <a href="#/login" className="link">Log in</a></p>
      </div>
    </main>
  );
}
