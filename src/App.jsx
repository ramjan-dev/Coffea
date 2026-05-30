import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Categories from './components/Categories';
import SpecialCoffee from './components/SpecialCoffee';
import SpecialDessert from './components/SpecialDessert';
import Features from './components/Features';
import Testimonials from './components/Testimonials';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';

function App() {
  return (
    <div className="antialiased">
      <Header />
      <Hero />
      <Categories />
      <SpecialCoffee />
      <SpecialDessert />
      <Features />
      <Testimonials />
      <Newsletter />
      <Footer />
    </div>
  );
}

export default App;
