import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import ramen from '../assets/ramen.png';
import spicyRamen from '../assets/spicy_ramen.png';
import shioRamen from '../assets/shio_ramen.png';
import meal from '../assets/meal.png';
import shake from '../assets/shake.png';
import biryani from '../assets/biryani.png';
import wood_ring from '../assets/wood_ring.png';
import sushi from '../assets/sushi.png';
import chopsticks from '../assets/chopsticks.png';
import leaf from '../assets/leaf.png';
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';
import { menuData } from '../data/menuData';

export default function Home() {
  const menuItems = menuData.slice(0, 6);

  const [dishes, setDishes] = useState(menuItems);
  const [filter, setFilter] = useState("All");
  const categories = ["All", ...new Set(menuData.map(item => item.category))];
  const filteredData = filter === "All" ? menuData : menuData.filter(item => item.category === filter);

  // Automatically cycle through dishes every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setDishes((prev) => {
        const newArr = [...prev];
        const first = newArr.shift();
        newArr.push(first);
        return newArr;
      });
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Class positions for [Active Center, Top Left Next, Top Right Previous]
  const positions = [
    "absolute top-[52%] md:top-auto md:bottom-[10%] lg:bottom-[20%] left-1/2 -ml-[130px] md:-ml-[175px] lg:-ml-[210px] -mt-[130px] md:-mt-0 w-[260px] h-[260px] md:w-[350px] md:h-[350px] lg:w-[420px] lg:h-[420px] z-30 drop-shadow-[0_20px_35px_rgba(0,0,0,0.35)] lg:drop-shadow-[0_40px_60px_rgba(0,0,0,0.4)]", // Center (Active)
    "absolute top-[52%] md:top-[1%] lg:top-[3%] left-[-25%] md:left-[5%] lg:left-[22%] -mt-[80px] md:-mt-0 w-[160px] h-[160px] md:w-[220px] md:h-[220px] lg:w-[300px] lg:h-[300px] z-20 drop-shadow-xl lg:drop-shadow-2xl", // Top Left (Mobile Left Edge)
    "absolute top-[52%] md:top-[-2%] lg:top-[-2%] right-[-25%] md:right-[5%] lg:right-[15%] -mt-[80px] md:-mt-0 w-[160px] h-[160px] md:w-[250px] md:h-[250px] lg:w-[350px] lg:h-[350px] z-20 drop-shadow-xl lg:drop-shadow-2xl" // Top Right (Mobile Right Edge)
  ];

  return (
    <main className="w-full font-sans antialiased text-slate-800 bg-[#fdfdfd]">
      {/* --- HERO SECTION --- */}
      <div className="relative h-screen w-full overflow-hidden">
      
      {/* Floating Menu Button (Top Right) */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.8 }}
        className="absolute top-6 right-6 md:top-10 md:right-10 z-[100]"
      >
        <Link to="/menu" className="flex items-center gap-3 group focus:outline-none cursor-pointer">
          <span className="font-sans text-[10px] md:text-xs font-bold tracking-[0.2em] uppercase text-gray-600 group-hover:text-black transition-colors">Menu</span>
          <div className="flex flex-col gap-[5px] items-end">
            <span className="w-7 h-[1.5px] bg-gray-600 transition-all duration-300 group-hover:w-4 group-hover:bg-black"></span>
            <span className="w-4 h-[1.5px] bg-gray-600 transition-all duration-300 group-hover:w-7 group-hover:bg-black"></span>
          </div>
        </Link>
      </motion.div>

      {/* Foreground Blurred Leaves (Cinematic Bokeh effect) */}
      <motion.img 
        src={leaf} 
        alt="Foreground Leaf" 
        animate={{ y: [0, -12, 0], x: [0, 8, 0], rotate: [0, 3, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[-5%] left-[-15%] md:left-[-5%] w-[300px] md:w-[400px] lg:w-[500px] z-50 blur-[8px] md:blur-[10px] opacity-60 mix-blend-multiply pointer-events-none"
      />
      <motion.img 
        src={leaf} 
        alt="Foreground Leaf" 
        animate={{ y: [0, 15, 0], x: [0, -8, 0], rotate: [120, 115, 120] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-[-10%] right-[-15%] md:right-[5%] w-[250px] md:w-[350px] lg:w-[450px] z-50 blur-[12px] md:blur-[16px] opacity-40 mix-blend-multiply pointer-events-none"
      />

      {/* Soft Diagonal Window Shadows */}
      <div className="absolute inset-0 z-50 pointer-events-none mix-blend-multiply opacity-[0.14] hidden md:block">
        <div className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%] -rotate-[35deg] flex flex-col justify-around gap-20">
          {[...Array(8)].map((_, i) => (
            <div key={`shadow-${i}`} className="h-40 bg-black blur-[30px] w-full" />
          ))}
        </div>
      </div>

      {/* Drifting Sakura Petals */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={`petal-${i}`}
          className="absolute w-3 h-3 lg:w-4 lg:h-4 bg-pink-200 mix-blend-multiply blur-[0.5px] z-40 pointer-events-none"
          initial={{ 
            top: "-10%", 
            left: `${Math.random() * 100}%`, 
            opacity: Math.random() * 0.4 + 0.2,
            rotate: 0,
            scale: Math.random() * 0.5 + 0.5
          }}
          animate={{ 
            top: "110%", 
            left: `${Math.random() * 100}%`, 
            rotate: 360 
          }}
          transition={{ 
            duration: Math.random() * 15 + 15, 
            repeat: Infinity, 
            ease: "linear",
            delay: Math.random() * 15 
          }}
          style={{ borderRadius: '60% 0 60% 0' }}
        />
      ))}

      {/* Center Background Wood Ring */}
      <motion.div 
        initial={{ scale: 0.9, opacity: 0, rotate: -20 }}
        animate={{ scale: 1, opacity: 1, rotate: 0 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute top-[52%] md:top-[45%] lg:top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 lg:-translate-y-[54%] w-[380px] h-[380px] md:w-[600px] md:h-[600px] lg:w-[800px] lg:h-[800px] z-0 pointer-events-none drop-shadow-[0_15px_30px_rgba(0,0,0,0.1)] lg:drop-shadow-[0_30px_60px_rgba(0,0,0,0.12)]"
      >
        <img 
          src={wood_ring} 
          alt="Wood Ring" 
          className="w-full h-full object-cover rounded-full"
          style={{ 
            maskImage: 'radial-gradient(circle, black 68%, transparent 70%)', 
            WebkitMaskImage: 'radial-gradient(circle, black 68%, transparent 70%)' 
          }}
        />
        <div className="absolute inset-0 m-auto w-[65%] h-[65%] rounded-full bg-[#fdfdfd] shadow-[inset_0_10px_20px_rgba(0,0,0,0.2)] md:shadow-[inset_0_20px_40px_rgba(0,0,0,0.3)]" />
      </motion.div>

      {/* Central Typography Container */}
      <AnimatePresence mode="wait">
        <motion.div 
          key={dishes[0].id}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -20, opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute top-[18%] md:top-[28%] lg:top-[24%] left-1/2 -translate-x-1/2 text-center w-[92%] md:w-[450px] lg:w-[500px] z-10 flex flex-col items-center"
        >
          <span className="text-gray-500 tracking-[0.2em] text-[10px] md:text-[11px] uppercase font-semibold mb-2 md:mb-3 drop-shadow-[0_0_4px_rgba(255,255,255,1)]">Ramen Selection</span>
          <h1 className="text-4xl sm:text-5xl md:text-5xl lg:text-6xl font-sans text-gray-900 mb-3 md:mb-4 tracking-tight leading-none bg-clip-text [-webkit-text-stroke:1px_white] md:[-webkit-text-stroke:1.5px_white]">
            {dishes[0].name}
          </h1>
          <p className="text-gray-500 text-[11px] md:text-[13px] leading-relaxed max-w-[280px] sm:max-w-[300px] md:max-w-[320px] drop-shadow-[0_0_6px_rgba(255,255,255,1)] [-webkit-text-stroke:0.5px_white] md:[-webkit-text-stroke:0.8px_white]">
            {dishes[0].desc}
          </p>
        </motion.div>
      </AnimatePresence>

      {/* Spinning Ramen Bowl Carousel */}
      <AnimatePresence mode="popLayout">
        {dishes.slice(0, 3).map((dish, idx) => (
          <motion.div 
            key={dish.id}
            layout
            initial={{ 
              opacity: 0, 
              scale: 0.3, 
              x: (dish.id % 2 === 0 ? 1 : -1) * ((dish.id * 67) % 150), 
              y: (dish.id % 3 === 0 ? 1 : -1) * ((dish.id * 89) % 150)
            }}
            animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
            exit={{ opacity: 0, scale: 0.3 }}
            transition={{ duration: 1.4, type: "spring", bounce: 0.15 }}
            className={positions[idx]}
          >
            <img 
              src={dish.img} 
              alt={dish.name} 
              className="w-full h-full rounded-full" 
              style={{ maskImage: 'radial-gradient(circle, black 68%, transparent 70%)', WebkitMaskImage: 'radial-gradient(circle, black 68%, transparent 70%)' }} 
            />
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Left Prop: Stack of Napkins (CSS Drawn) */}
      <motion.div 
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 0.8 }}
        className="absolute top-[40%] left-[10%] z-10 hidden lg:block"
      >
        <div className="relative w-36 h-36">
          <div className="absolute top-4 left-4 w-full h-full bg-white rounded-md shadow-sm border border-gray-100 rotate-[-15deg]"></div>
          <div className="absolute top-2 left-2 w-full h-full bg-white rounded-md shadow-sm border border-gray-100 rotate-[-10deg]"></div>
          <div className="absolute top-0 left-0 w-full h-full bg-white rounded-md shadow-md border border-gray-100 rotate-[-5deg]"></div>
        </div>
      </motion.div>

      {/* Left Prop: Thick Chopsticks */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-[10%] left-[8%] z-10 w-[200px] md:w-[350px] -rotate-45 drop-shadow-[5px_5px_10px_rgba(0,0,0,0.15)] md:drop-shadow-[10px_10px_15px_rgba(0,0,0,0.15)] hidden md:block"
      >
        <img src={chopsticks} alt="Chopsticks" className="w-full mix-blend-multiply" />
      </motion.div>

      {/* Right Prop: Sushi Piece */}
      <motion.div 
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.9, type: "spring" }}
        className="absolute bottom-[35%] right-[5%] md:right-[15%] w-16 h-16 md:w-24 md:h-24 z-10 drop-shadow-xl hover:scale-125 transition-transform cursor-pointer pointer-events-auto hidden md:block"
      >
        <img src={sushi} alt="Sushi Roll Maki" className="w-full h-full rounded-full" style={{ maskImage: 'radial-gradient(circle, black 60%, transparent 63%)', WebkitMaskImage: 'radial-gradient(circle, black 60%, transparent 63%)' }} />
      </motion.div>

      {/* Vertical Japanese Typography stamp */}
      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.5, delay: 1.5 }}
        className="absolute top-[35%] right-[4%] lg:right-[6%] flex flex-col items-center gap-4 z-0 pointer-events-none hidden md:flex opacity-30 mix-blend-multiply"
      >
        <span className="font-serif text-sm tracking-[0.5em] text-gray-500" style={{ writingMode: 'vertical-rl' }}>
          最高品質の味
        </span>
        <div className="w-[1px] h-12 bg-gray-400 my-2"></div>
        <span className="font-sans text-lg tracking-[0.4em] font-bold text-gray-900" style={{ writingMode: 'vertical-rl' }}>
          桜ラーメン
        </span>
      </motion.div>

      {/* Right Prop: Thin Chopsticks */}
      <motion.div 
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 1.1 }}
        className="absolute bottom-[8%] right-[8%] z-10 w-[120px] md:w-[200px] rotate-[35deg] drop-shadow-[5px_5px_10px_rgba(0,0,0,0.1)] opacity-70 hidden md:block"
      >
        <img src={chopsticks} alt="Chopsticks" className="w-full h-4 mix-blend-multiply object-cover" />
      </motion.div>
      <motion.div 
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 1.15 }}
        className="absolute bottom-[10%] right-[10%] z-10 w-[120px] md:w-[200px] rotate-[35deg] drop-shadow-[5px_5px_10px_rgba(0,0,0,0.1)] opacity-70 hidden md:block"
      >
        <img src={chopsticks} alt="Chopsticks" className="w-full h-4 mix-blend-multiply object-cover" />
      </motion.div>

      {/* Bottom Navigation & Branding */}
      <div className="absolute bottom-6 sm:bottom-8 left-0 w-full z-40 flex flex-col items-center font-sans">
        {/* Sakura Signature Logo */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 1.2 }}
          className="font-cursive text-3xl sm:text-4xl md:text-5xl text-gray-800 mb-3 sm:mb-4 md:mb-6 drop-shadow-sm"
        >
          Sakura
        </motion.div>

        {/* Action Button & Hidden Links on Mobile */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.4 }}
          className="flex items-center gap-6 md:gap-16 text-[11px] md:text-sm text-gray-700 font-medium"
        >
          <Link to="/menu" className="hidden md:block hover:text-black transition-colors focus:outline-none tracking-wide">Menu</Link>
          <Link to="/menu" className="bg-[#111] hover:bg-black text-white px-5 py-2.5 sm:px-6 sm:py-3 md:px-8 md:py-3.5 rounded-full shadow-[0_8px_15px_rgba(0,0,0,0.2)] hover:shadow-[0_15px_25px_rgba(0,0,0,0.3)] transition-all hover:-translate-y-1 tracking-wide font-medium">
            Find a reservation
          </Link>
          <button className="hidden md:block hover:text-black transition-colors focus:outline-none tracking-wide">Contact</button>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        transition={{ duration: 1, delay: 2 }}
        className="absolute bottom-6 right-8 hidden lg:flex flex-col items-center gap-2 z-40 cursor-pointer"
      >
        <span className="text-[9px] uppercase tracking-[0.2em] font-bold text-gray-400 rotate-90 mb-4">Scroll</span>
        <div className="w-[1px] h-12 bg-gray-300 relative overflow-hidden">
          <motion.div 
            animate={{ y: [-30, 60] }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="absolute top-0 left-0 w-full h-[50%] bg-gray-600"
          />
        </div>
      </motion.div>

      </div>
      {/* --- END HERO SECTION --- */}

      {/* --- MENU CARDS SECTION --- */}
      <section className="w-full bg-[#fcfcfc] py-24 md:py-32 px-6 relative z-50">
        <div className="max-w-7xl mx-auto">
          {/* Section Heading */}
          <div className="flex flex-col items-center text-center mb-12 md:mb-24">
            <motion.span 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="text-gray-400 tracking-[0.3em] text-[10px] md:text-xs uppercase font-bold mb-3 md:mb-5 drop-shadow-sm"
            >
              Discover
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.2 }}
              className="text-3xl sm:text-4xl md:text-5xl font-sans font-medium text-gray-900 tracking-tight"
            >
              Our Best Delivered
            </motion.h2>
            <motion.div 
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="w-10 md:w-16 h-[2px] bg-gray-900 mt-6 md:mt-8 origin-left"
            ></motion.div>
          </div>

          {/* Dynamic Horizontal Filter Bar */}
          <div className="flex flex-wrap justify-center gap-3 md:gap-4 mb-20">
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

          {/* Cards Grid */}
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-24 gap-x-8 md:gap-x-12 mt-12 mb-16">
            <AnimatePresence>
            {filteredData.map((item, i) => (
              <motion.div 
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9, y: 50 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: -20 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6 }}
                className="relative bg-white rounded-3xl p-8 pt-28 pb-10 flex flex-col items-center text-center border border-gray-100 shadow-[0_20px_40px_rgba(0,0,0,0.03)] hover:shadow-[0_30px_60px_rgba(0,0,0,0.08)] transition-shadow duration-500 group"
              >
                {/* Floating Dish Image */}
                <motion.div 
                  className="absolute -top-16 md:-top-20 w-36 h-36 md:w-44 md:h-44"
                  whileHover={{ scale: 1.08, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  <img 
                    src={item.img} 
                    alt={item.name} 
                    className="w-full h-full object-contain drop-shadow-[0_15px_25px_rgba(0,0,0,0.2)]"
                  />
                </motion.div>

                {/* Card Content */}
                <h3 className="text-xl md:text-2xl font-bold font-sans text-gray-900 mt-2 mb-3">
                  {item.name}
                </h3>
                <p className="text-gray-500 text-xs md:text-sm leading-relaxed mb-6 flex-grow">
                  {item.desc.length > 80 ? `${item.desc.slice(0, 80)}...` : item.desc}
                </p>
                
                <div className="w-full flex justify-between items-center mt-auto border-t border-gray-50 pt-5">
                  <span className="font-bold text-lg font-sans text-gray-900">{item.price}</span>
                  <button className="bg-gray-50 text-gray-800 hover:bg-[#111] hover:text-white px-5 md:px-6 py-2 md:py-2.5 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-colors duration-300 shadow-sm hover:shadow-md">
                    Order Now
                  </button>
                </div>
              </motion.div>
            ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* --- FOOTER SECTION --- */}
      <Footer />
      
    </main>
  );
}
