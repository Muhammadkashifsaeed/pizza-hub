import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Tag } from 'lucide-react';

const SpecialOffers = () => {
  // Countdown Timer Logic
  const [timeLeft, setTimeLeft] = useState({ hours: 12, minutes: 45, seconds: 30 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 24, minutes: 0, seconds: 0 }; // Reset
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="deals" className="py-20 relative bg-[#0a0a0a] overflow-hidden">
      {/* Decorative Blob */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-pizza-red/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-8 items-stretch">
          
          {/* Main Deal */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex-1 bg-gradient-to-br from-pizza-red to-red-900 rounded-3xl p-8 md:p-12 text-white relative overflow-hidden"
          >
            <div className="absolute right-[-50px] bottom-[-50px] opacity-20">
              <Tag size={300} />
            </div>
            
            <div className="relative z-10">
              <span className="bg-white text-pizza-red text-sm font-bold px-4 py-1 rounded-full uppercase tracking-wider mb-6 inline-block">Limited Time</span>
              <h2 className="text-4xl md:text-6xl font-black mb-4 leading-tight">Buy 1 Get 1 <br/> FREE</h2>
              <p className="text-red-100 text-lg mb-8 max-w-md">On all medium and large premium pizzas. Use code <span className="font-bold bg-white/20 px-2 py-1 rounded">BOGO50</span> at checkout.</p>
              
              {/* Timer */}
              <div className="flex gap-4 mb-8">
                <div className="bg-black/30 backdrop-blur-sm rounded-xl p-3 text-center min-w-[70px]">
                  <span className="block text-2xl font-bold">{String(timeLeft.hours).padStart(2, '0')}</span>
                  <span className="text-xs text-red-200">HOURS</span>
                </div>
                <span className="text-3xl font-bold self-center">:</span>
                <div className="bg-black/30 backdrop-blur-sm rounded-xl p-3 text-center min-w-[70px]">
                  <span className="block text-2xl font-bold">{String(timeLeft.minutes).padStart(2, '0')}</span>
                  <span className="text-xs text-red-200">MINS</span>
                </div>
                <span className="text-3xl font-bold self-center">:</span>
                <div className="bg-black/30 backdrop-blur-sm rounded-xl p-3 text-center min-w-[70px]">
                  <span className="block text-2xl font-bold">{String(timeLeft.seconds).padStart(2, '0')}</span>
                  <span className="text-xs text-red-200">SECS</span>
                </div>
              </div>
              
              <button className="bg-white text-pizza-red hover:bg-gray-100 px-8 py-3 rounded-full font-bold transition-colors">
                Claim Offer
              </button>
            </div>
          </motion.div>

          {/* Secondary Deals */}
          <div className="w-full lg:w-1/3 flex flex-col gap-8">
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex-1 glass rounded-3xl p-8 relative overflow-hidden group"
            >
              <h3 className="text-2xl font-bold mb-2">Combo Feast</h3>
              <p className="text-pizza-orange text-3xl font-black mb-4">$29.99</p>
              <p className="text-gray-400 mb-6">2 Medium Pizzas + Garlic Bread + 1L Beverage</p>
              <button className="border border-pizza-orange text-pizza-orange hover:bg-pizza-orange hover:text-white px-6 py-2 rounded-full font-bold transition-all w-full">
                Order Now
              </button>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="flex-1 glass rounded-3xl p-8 relative overflow-hidden group"
            >
              <h3 className="text-2xl font-bold mb-2">Lunch Special</h3>
              <p className="text-white text-3xl font-black mb-4">-20% Off</p>
              <p className="text-gray-400 mb-6">Every weekday from 11 AM to 3 PM.</p>
              <button className="border border-white hover:bg-white hover:text-black px-6 py-2 rounded-full font-bold transition-all w-full">
                Order Now
              </button>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default SpecialOffers;
