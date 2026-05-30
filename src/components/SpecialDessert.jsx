import React, { useState, useEffect } from 'react';

const FALLBACK_IMG = 'https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=500&q=60';

export default function SpecialDessert() {
  const [desserts, setDesserts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/products.json?v=' + Date.now())
      .then(res => res.json())
      .then(data => {
        // Filter out any null/invalid items
        const valid = (data.desserts || []).filter(d => d && d.name && d.img);
        setDesserts(valid);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching desserts:", err);
        setLoading(false);
      });
  }, []);

  return (
    <section id="bakery" className="py-20 px-6 lg:px-20 bg-coffee-cream/30">
      <div className="text-center mb-16">
        <h2 className="text-3xl lg:text-4xl text-coffee-dark uppercase tracking-widest">Our Special Dessert</h2>
      </div>

      {loading ? (
        <div className="text-center py-10">Loading desserts...</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {desserts.map((dessert, idx) => (
            <div key={dessert.id || idx} className="product-card bg-white p-4 rounded-xl shadow-sm">
              <img
                alt={dessert.name}
                className="w-full aspect-square object-cover rounded-lg mb-4"
                src={dessert.img}
                onError={e => { e.target.onerror = null; e.target.src = FALLBACK_IMG; }}
              />
              <h3 className="text-lg font-bold mb-1">{dessert.name}</h3>
              <p className="text-xs text-gray-500 mb-4">{dessert.desc}</p>
              <div className="flex items-center justify-between">
                <span className="font-bold text-coffee-dark">{dessert.price}</span>
                <button className="bg-coffee-dark text-white text-[10px] uppercase font-bold px-4 py-2 rounded hover:bg-coffee-medium transition">Order Now</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
