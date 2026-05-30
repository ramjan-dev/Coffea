import React, { useState, useEffect } from 'react';

export default function Header() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [products, setProducts] = useState([]);
  const [scrolled, setScrolled] = useState(false);

  // Fetch all products for searching
  useEffect(() => {
    fetch('/products.json')
      .then(res => res.json())
      .then(data => {
        setProducts([...data.coffees, ...data.desserts]);
      })
      .catch(err => console.error("Error fetching for search:", err));
  }, []);

  // Sticky header on scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const filteredProducts = searchQuery.trim() === ''
    ? []
    : products.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 px-6 py-4 lg:px-20 transition-all duration-300 ${
        scrolled
          ? 'bg-coffee-dark/95 backdrop-blur-md shadow-lg'
          : 'bg-transparent'
      }`}
      data-purpose="site-navigation"
    >
      <nav className="flex items-center justify-between relative">
        <div className="text-white text-2xl font-serif font-bold italic" data-purpose="logo">
          coffea
        </div>

        <div className="hidden md:flex items-center space-x-8 text-white text-sm font-medium uppercase tracking-wider">
          <a className="hover:text-coffee-accent transition" href="#home">Home</a>
          <a className="hover:text-coffee-accent transition" href="#coffee">Coffee</a>
          <a className="hover:text-coffee-accent transition" href="#bakery">Bakery</a>
          <a className="hover:text-coffee-accent transition" href="#shop">Shop</a>
          <a className="hover:text-coffee-accent transition" href="#about">About</a>
          <a className="hover:text-coffee-accent transition" href="#">Login</a>
        </div>

        <div className="flex items-center relative">
          <button
            onClick={() => setIsSearchOpen(!isSearchOpen)}
            className="text-white p-2 bg-white/20 rounded-full hover:bg-white/40 transition"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
            </svg>
          </button>

          {isSearchOpen && (
            <div className="absolute top-full right-0 mt-2 w-72 bg-white rounded-xl shadow-2xl p-4 text-coffee-dark border border-coffee-cream/50">
              <div className="relative">
                <input
                  type="text"
                  autoFocus
                  placeholder="Search for coffee or dessert..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-4 pr-10 py-2 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-coffee-accent text-sm"
                />
                <button onClick={() => setIsSearchOpen(false)} className="absolute right-2 top-1.5 text-gray-400 hover:text-coffee-dark">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                  </svg>
                </button>
              </div>

              {searchQuery && (
                <div className="mt-4 max-h-60 overflow-y-auto">
                  {filteredProducts.length > 0 ? (
                    <ul className="space-y-2">
                      {filteredProducts.map(product => (
                        <li key={`${product.id}-${product.name}`} className="flex items-center space-x-3 p-2 hover:bg-coffee-cream/30 rounded-lg cursor-pointer transition">
                          <img src={product.img} alt={product.name} className="w-10 h-10 object-cover rounded-md" />
                          <div>
                            <p className="text-sm font-bold text-coffee-dark">{product.name}</p>
                            <p className="text-xs text-coffee-medium">{product.price}</p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm text-gray-500 text-center py-2">No products found.</p>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}
