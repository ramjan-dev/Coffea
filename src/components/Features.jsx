import React from 'react';

export default function Features() {
  return (
    <section id="shop" className="py-16 bg-coffee-cream/60">
      <div className="max-w-7xl mx-auto px-6 lg:px-20 flex flex-col md:flex-row items-center justify-between gap-10">
        <div className="flex-1">
          <img alt="Coffee Beans" className="rounded-2xl shadow-2xl" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC69KP_XaYzDu2MIH4_IFI1TpXYnCBTbH16l9hUH6bkibr7wEgaSy3p_bZ9DUsSSi4CPO0rm24IMWjs6YCw1x3wvxtpL7EXQP35Tt8S3vngTiMEZjyLhScRMRORdTj96hrqtl3b4pS1-lt44fgxkpdBGPzqLvH_POhsEtMjynEqgyZf7rv-92oeynccnPT_ynfvRA84yLAnbndJslBXcrxQ-S43y0HRpgRronFsMNPvJ2JxNvxQlzO7D15iIrxU-uNSfJcZdCNvQYs" />
        </div>
        <div className="flex-1 text-center md:text-left">
          <h2 className="text-4xl font-serif text-coffee-dark mb-6">Check Out Our Best Coffee Beans</h2>
          <p className="text-gray-600 mb-8">We source the finest beans globally, roasted daily to ensure the perfect profile for your morning brew.</p>
          <button className="bg-coffee-dark text-white px-8 py-3 rounded-full hover:bg-coffee-medium transition">Explore All Products</button>
        </div>
      </div>
    </section>
  );
}
