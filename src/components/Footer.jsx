import React from 'react';

export default function Footer() {
  return (
    <footer id="about" className="bg-coffee-dark text-white pt-20 pb-10 px-6 lg:px-20" data-purpose="site-footer">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-10 mb-20">
        <div className="md:col-span-1">
          <div className="text-2xl font-serif font-bold italic mb-6">COFFEE</div>
          <p className="text-xs text-gray-400 leading-loose">Making your mornings better one cup at a time. The finest coffee beans, artisanal roasting, and passionate baristas.</p>
        </div>
        <div>
          <h4 className="font-bold text-sm uppercase tracking-widest mb-6">Privacy</h4>
          <ul className="space-y-4 text-xs text-gray-400">
            <li><a className="hover:text-white transition" href="#">Terms of use</a></li>
            <li><a className="hover:text-white transition" href="#">Privacy policy</a></li>
            <li><a className="hover:text-white transition" href="#">Cookies</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-sm uppercase tracking-widest mb-6">Services</h4>
          <ul className="space-y-4 text-xs text-gray-400">
            <li><a className="hover:text-white transition" href="#">Shop</a></li>
            <li><a className="hover:text-white transition" href="#">Order ahead</a></li>
            <li><a className="hover:text-white transition" href="#">Menu</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-sm uppercase tracking-widest mb-6">About Us</h4>
          <ul className="space-y-4 text-xs text-gray-400">
            <li><a className="hover:text-white transition" href="#">Find a location</a></li>
            <li><a className="hover:text-white transition" href="#">About us</a></li>
            <li><a className="hover:text-white transition" href="#">Our story</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-sm uppercase tracking-widest mb-6">Social Media</h4>
          <div className="flex space-x-4">
            <a className="text-gray-400 hover:text-white transition" href="https://www.facebook.com/share/1bLrXFz4Tu/" target="_blank" rel="noopener noreferrer">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"></path></svg>
            </a>
            <a className="text-gray-400 hover:text-white transition" href="https://www.linkedin.com/in/md-ramjan-ali-dev" target="_blank" rel="noopener noreferrer">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"></path></svg>
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 pt-8 text-center text-[10px] text-gray-500 uppercase tracking-[0.2em]">
        © 2024 Coffea Roasters. All rights reserved.
      </div>
    </footer>
  );
}
