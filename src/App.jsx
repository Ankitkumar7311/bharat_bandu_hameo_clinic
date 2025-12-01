// src/App.js
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About'; // <--- Import the new component
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Header />
      <main>
        <Hero />
        <Services />
        <About /> {/* <--- Insert the About component here */}
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;