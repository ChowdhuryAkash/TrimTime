import React, { useState } from 'react';
import '../css/auth.css';

export default function Login(){
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  function handleSubmit(e){
    e.preventDefault();
    console.log({ email, password });
    // demo: navigate to home after login
    window.location.hash = '#/home';
  }

  return (
    <main className="auth-page">
      <div className="auth-card">
        <h2 className="auth-title">Welcome back</h2>
        <p className="auth-sub">Log in to manage your bookings.</p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label className="field">
            <span className="field-label">Email</span>
            <input className="field-input" type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" required />
          </label>

          <label className="field">
            <span className="field-label">Password</span>
            <input className="field-input" type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Your password" required />
          </label>

          <div className="btn-row">
            <button className="btn btn--primary" type="submit">Log in</button>
          </div>
        </form>

        <p className="auth-foot">New here? <a href="#/signup" className="link">Create an account</a></p>
      </div>
    </main>
  );
}
