import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { menuData } from '../data/menuData';
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';

export default function Menu() {
  const [filter, setFilter] = useState("All");
  const categories = ["All", ...new Set(menuData.map(item => item.category))];

  const filteredData = filter === "All" ? menuData : menuData.filter(item => item.category === filter);

  return (
    <main className="w-full min-h-screen bg-[#fcfcfc] text-slate-800 font-sans flex flex-col">
      {/* Floating Header */}
      <header className="fixed top-0 left-0 w-full p-6 md:p-10 z-[100] flex justify-between items-center pointer-events-none bg-gradient-to-b from-white/80 to-transparent backdrop-blur-[2px]">
        <Link to="/" className="font-cursive text-3xl text-gray-900 pointer-events-auto drop-shadow-sm hover:opacity-70 transition-opacity">Sakura</Link>
        <button className="flex items-center gap-3 pointer-events-auto group focus:outline-none bg-white/80 backdrop-blur-md px-6 py-2 rounded-full border border-gray-100 shadow-sm">
          <span className="font-sans text-[10px] font-bold tracking-[0.2em] uppercase text-gray-900">Cart</span>
          <span className="bg-black text-white text-[9px] w-5 h-5 flex items-center justify-center rounded-full">3</span>
        </button>
      </header>

      <div className="flex-grow max-w-7xl mx-auto px-6 md:px-12 pt-40 pb-24 w-full">
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-16">
          <span className="text-gray-400 tracking-[0.3em] text-[10px] md:text-xs uppercase font-bold mb-3 md:mb-5 drop-shadow-sm">Exclusive</span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-sans font-medium text-gray-900 tracking-tight">Full Menu</h1>
          <div className="w-10 md:w-16 h-[2px] bg-gray-900 mt-6 md:mt-8"></div>
        </div>

        {/* Dynamic Horizontal Filter Bar */}
        <div className="flex flex-wrap justify-center gap-3 md:gap-4 mb-24">
          {categories.map(cat => (
            <button 
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2.5 rounded-full text-[10px] md:text-xs font-bold tracking-[0.15em] uppercase transition-all duration-300 border ${
                filter === cat 
                  ? "bg-[#111] text-white border-[#111] shadow-[0_8px_15px_rgba(0,0,0,0.15)] scale-105"
                  : "bg-white text-gray-500 border-gray-200 hover:border-gray-400 hover:text-gray-900 shadow-sm hover:shadow-md"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Animated Filtering Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-24 gap-x-8 md:gap-x-12 mb-16">
          <AnimatePresence>
            {filteredData.map((item) => (
              <motion.div 
                layout
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: -20 }}
                transition={{ duration: 0.4 }}
                key={item.id}
                className="relative bg-white rounded-3xl p-8 pt-24 pb-10 flex flex-col items-center text-center border border-gray-100 shadow-[0_15px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_30px_60px_rgba(0,0,0,0.08)] transition-shadow duration-500 group"
              >
                <div className="absolute -top-16 w-36 h-36">
                  <img 
                    src={item.img} 
                    alt={item.name} 
                    className="w-full h-full object-contain drop-shadow-[0_15px_25px_rgba(0,0,0,0.15)] group-hover:scale-105 group-hover:rotate-[8deg] transition-all duration-500" 
                  />
                </div>
                <span className="text-[9px] font-bold tracking-[0.2em] uppercase text-gray-400 mb-3">{item.category}</span>
                <h3 className="text-xl md:text-2xl font-bold font-sans text-gray-900 mb-3">{item.name}</h3>
                <p className="text-gray-500 text-xs md:text-sm leading-relaxed mb-6 flex-grow">
                  {item.desc.length > 70 ? `${item.desc.slice(0, 70)}...` : item.desc}
                </p>
                <div className="w-full flex justify-between items-center mt-auto border-t border-gray-50 pt-5">
                  <span className="font-bold text-lg font-sans text-gray-900">{item.price}</span>
                  <button className="bg-gray-50 text-gray-800 hover:bg-[#111] hover:text-white px-5 md:px-6 py-2 md:py-2.5 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-colors duration-300 shadow-sm hover:shadow-md">
                    Add to Cart
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <Footer />
    </main>
  );
}
