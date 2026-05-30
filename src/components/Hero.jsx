import React from 'react';

export default function Hero() {
  return (
    <section id="home" className="hero-bg min-h-screen flex items-center pt-20 px-6 lg:px-20 text-white">
      <div className="max-w-xl">
        <p className="uppercase tracking-widest text-sm mb-4 font-medium">Welcome</p>
        <h1 className="text-5xl lg:text-7xl mb-6 leading-tight">We serve the richest coffee in the city!</h1>
        <p className="text-lg opacity-80 mb-8 max-w-md">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.</p>
        <button className="bg-white text-coffee-dark px-10 py-3 rounded-full font-semibold hover:bg-coffee-accent hover:text-white transition shadow-lg">
          Order Now
        </button>
      </div>
    </section>
  );
}
