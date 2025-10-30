import React, { useEffect, useState } from 'react';
import './App.css';
import Welcome from './pages/Welcome';
import SignUp from './pages/SignUp';
import Login from './pages/Login';
import Home from './pages/Home';
import SalonDetails from './pages/SalonDetails';

function App() {
  const [route, setRoute] = useState(window.location.hash || '#/');

  useEffect(() => {
    const onHash = () => setRoute(window.location.hash || '#/');
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const render = () => {
    if (route === '#/signup') return <SignUp />;
    if (route === '#/login') return <Login />;
    if (route === '#/home') return <Home />;
    if (route.startsWith('#/salon/')) {
      const id = route.replace('#/salon/', '');
      return <SalonDetails id={id} />;
    }
    return <Welcome />;
  };

  return (
    <div className="App">
      {render()}
    </div>
  );
}

export default App;
