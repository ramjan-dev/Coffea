import React from 'react';

export default function Newsletter() {
  return (
    <section className="py-16 px-6 lg:px-20">
      <div className="max-w-4xl mx-auto bg-coffee-cream rounded-3xl p-10 lg:p-16 text-center shadow-xl border-4 border-white">
        <h2 className="text-3xl font-serif text-coffee-dark mb-4">Join in and get 15% off!</h2>
        <p className="text-gray-600 mb-8">Subscribe to our newsletter to get 15% off discount code.</p>
        <form className="flex flex-col sm:flex-row max-w-md mx-auto gap-3">
          <input className="flex-1 px-6 py-3 rounded-full border-none focus:ring-2 focus:ring-coffee-accent" placeholder="Email address" type="email" />
          <button className="bg-coffee-dark text-white px-8 py-3 rounded-full font-bold hover:bg-black transition">Subscribe</button>
        </form>
      </div>
    </section>
  );
}
