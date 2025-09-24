import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import EventsSection from './components/EventsSection';
import bgImage from './assets/images/website-bg.png';

function App() {
  return (
    <div
      className="min-h-screen bg-cover bg-center"
      style={{ 
        backgroundImage: `url(${bgImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      <Header />
      <Hero />
      <EventsSection />
    </div>
  );
}

export default App;