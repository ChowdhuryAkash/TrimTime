import React from 'react';
import '../css/Welcome.css';

function Welcome() {
  return (
    <main className="welcome">
      <div className="welcome__bg" aria-hidden="true" />

      <div className="welcome__content">
        <h1 className="welcome__title">TrimTime</h1>
        <p className="welcome__subtitle">Effortless appointments — look good, feel great.</p>

        <div className="welcome__actions">
          <button
            className="btn btn--primary"
            aria-label="Let's start"
            onClick={() => (window.location.hash = '#/signup')}
          >
            Let&apos;s Start
          </button>
        </div>

        {/* <p className="welcome__note">Tap the button to begin.</p> */}
      </div>
    </main>
  );
}

export default Welcome;
