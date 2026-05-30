import React, { useState, useEffect } from 'react';

export default function SpecialCoffee() {
  const [coffees, setCoffees] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/products.json')
      .then(res => res.json())
      .then(data => {
        setCoffees(data.coffees);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching coffees:", err);
        setLoading(false);
      });
  }, []);

  return (
    <section id="coffee" className="py-20 px-6 lg:px-20 bg-coffee-light">
      <div className="text-center mb-16">
        <h2 className="text-3xl lg:text-4xl text-coffee-dark uppercase tracking-widest">Our Special Coffee</h2>
      </div>
      
      {loading ? (
        <div className="text-center py-10">Loading products...</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {coffees.map((coffee, idx) => (
            <div key={idx} className="product-card bg-white p-4 rounded-xl shadow-sm border border-coffee-cream/30">
              <div className="relative mb-4">
                <img alt={coffee.name} className="w-full aspect-square object-cover rounded-lg" src={coffee.img} />
                {idx === 0 && (
                  <button className="absolute top-2 right-2 text-white bg-black/20 p-2 rounded-full hover:bg-red-400">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z"></path></svg>
                  </button>
                )}
              </div>
              <h3 className="text-lg font-bold mb-1">{coffee.name}</h3>
              <p className="text-xs text-gray-500 mb-4">{coffee.desc}</p>
              <div className="flex items-center justify-between">
                <span className="font-bold text-coffee-dark">{coffee.price}</span>
                <button className="bg-coffee-dark text-white text-[10px] uppercase font-bold px-4 py-2 rounded hover:bg-coffee-medium transition">Order Now</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
