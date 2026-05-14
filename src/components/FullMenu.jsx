import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PIZZA_DATA } from '../data/pizzas';
import { useCart } from '../context/CartContext';

const FullMenu = () => {
  const [filter, setFilter] = useState('All');
  const { addToCart } = useCart();
  
  const categories = ['All', 'Veg', 'Chicken', 'Cheese', 'Special'];
  
  const filteredPizzas = filter === 'All' 
    ? PIZZA_DATA 
    : PIZZA_DATA.filter(pizza => pizza.category === filter);

  return (
    <section id="menu" className="py-20 bg-[#0a0a0a]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Explore Our <span className="text-pizza-orange">Menu</span></h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Choose from our wide variety of handcrafted pizzas.</p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                filter === category 
                  ? 'bg-pizza-red text-white shadow-[0_0_15px_rgba(229,57,53,0.5)]' 
                  : 'glass text-gray-300 hover:text-white hover:bg-white/10'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredPizzas.map(pizza => (
              <motion.div
                key={pizza.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="bg-pizza-card rounded-2xl p-4 flex gap-4 border border-white/5 hover:border-pizza-red/30 transition-colors"
              >
                <img 
                  src={pizza.image} 
                  alt={pizza.name} 
                  className="w-32 h-32 rounded-xl object-cover"
                />
                <div className="flex flex-col justify-between flex-1">
                  <div>
                    <h3 className="text-lg font-bold mb-1">{pizza.name}</h3>
                    <p className="text-sm text-gray-400 line-clamp-2">{pizza.description}</p>
                  </div>
                  <div className="flex justify-between items-center mt-2">
                    <span className="font-bold text-pizza-red">${pizza.price}</span>
                    <button 
                      onClick={() => addToCart(pizza)}
                      className="text-sm bg-white/10 hover:bg-pizza-red px-4 py-2 rounded-full transition-colors"
                    >
                      Add
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default FullMenu;
