import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedPizzas from './components/FeaturedPizzas';
import FullMenu from './components/FullMenu';
import About from './components/About';
import SpecialOffers from './components/SpecialOffers';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Cart from './components/Cart';

function App() {
  return (
    <div className="min-h-screen bg-pizza-dark font-sans overflow-x-hidden">
      <Navbar />
      <Cart />
      
      <main>
        <Hero />
        <FeaturedPizzas />
        <FullMenu />
        <About />
        <SpecialOffers />
        <Testimonials />
        <Contact />
      </main>
      
      <Footer />
    </div>
  );
}

export default App;
