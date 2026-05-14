import React from 'react';
import { motion } from 'framer-motion';
import { PIZZA_DATA } from '../data/pizzas';
import { useCart } from '../context/CartContext';
import { ShoppingCart } from 'lucide-react';

const FeaturedPizzas = () => {
  const { addToCart } = useCart();
  const featured = PIZZA_DATA.filter(pizza => pizza.featured);

  return (
    <section className="py-20 bg-pizza-dark relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            Chef's <span className="text-pizza-red">Recommendations</span>
          </motion.h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Our most loved signature pizzas crafted with premium ingredients.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {featured.map((pizza, index) => (
            <motion.div
              key={pizza.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass rounded-2xl overflow-hidden group hover:-translate-y-2 transition-all duration-300"
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={pizza.image} 
                  alt={pizza.name} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-pizza-orange text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
                  Featured
                </div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold">{pizza.name}</h3>
                </div>
                <p className="text-gray-400 text-sm mb-4 line-clamp-2">{pizza.description}</p>
                <div className="flex justify-between items-center mt-4 pt-4 border-t border-white/10">
                  <span className="text-2xl font-bold text-pizza-red">${pizza.price}</span>
                  <button 
                    onClick={() => addToCart(pizza)}
                    className="bg-white/10 hover:bg-pizza-red text-white p-3 rounded-full transition-colors"
                  >
                    <ShoppingCart size={20} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedPizzas;
