import React from 'react';
import { Search, ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full py-4 sm:py-5 flex items-center justify-between px-4 sm:px-12 z-50 bg-white/40 backdrop-blur-xl border-b border-black/5 shadow-[0_10px_30px_rgba(0,0,0,0.03)] text-gray-800 font-sans">
      <div className="flex items-center gap-2 sm:gap-3">
        <div className="text-xl sm:text-2xl">💮</div>
        <span className="font-cursive text-2xl sm:text-3xl font-bold tracking-wide mt-1 text-black">Sakura</span>
      </div>
      
      <ul className="hidden lg:flex items-center gap-12 text-[11px] font-bold tracking-[0.2em] uppercase text-gray-500">
        <li><Link to="/" className="text-black border-b border-black pb-1">Home</Link></li>
        <li><Link to="/menu" className="hover:text-black transition-colors">Menu</Link></li>
        <li><Link to="/about" className="hover:text-black transition-colors">About</Link></li>
        <li><Link to="/contact" className="hover:text-black transition-colors">Contact</Link></li>
      </ul>

      <div className="flex items-center gap-3 sm:gap-6">
        <button className="text-gray-500 hover:text-black transition-colors"><Search size={18} className="sm:w-[20px] sm:h-[20px]" /></button>
        <button className="bg-black hover:bg-gray-800 text-white px-4 py-2 sm:px-7 sm:py-2.5 rounded-full flex items-center gap-2 text-[10px] sm:text-[11px] font-bold tracking-[0.1em] uppercase shadow-[0_5px_15px_rgba(0,0,0,0.2)] transition-transform hover:-translate-y-0.5">
          <ShoppingCart size={14} className="sm:w-[16px] sm:h-[16px]" /> Order
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
