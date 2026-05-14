import React from 'react';
import { motion } from 'framer-motion';
import { Flame, Clock, Award } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-pizza-dark overflow-hidden relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          
          {/* Image Side */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
              <img 
                src="https://images.unsplash.com/photo-1590947132387-155cc3b28b52?q=80&w=1000&auto=format&fit=crop" 
                alt="Pizza Chef" 
                className="w-full h-[500px] object-cover"
              />
            </div>
            
            {/* Floating badge */}
            <div className="absolute -bottom-6 -right-6 glass p-6 rounded-2xl z-20 hidden md:block">
              <p className="text-4xl font-bold text-pizza-orange mb-1">20+</p>
              <p className="text-sm text-gray-300">Years of<br/>Excellence</p>
            </div>
          </motion.div>

          {/* Text Side */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              The Art of <span className="text-pizza-red">Perfect Pizza</span>
            </h2>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              Since 2004, PizzaHub has been crafting authentic, wood-fired pizzas using recipes passed down through generations. We source only the freshest organic ingredients, hand-knead our dough daily, and bake each pizza to perfection at 800 degrees.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex items-start gap-4">
                <div className="bg-pizza-red/20 p-3 rounded-xl text-pizza-red">
                  <Flame size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-1">Wood Fired</h4>
                  <p className="text-sm text-gray-400">Authentic smoky flavor from traditional ovens.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-pizza-orange/20 p-3 rounded-xl text-pizza-orange">
                  <Award size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-1">Premium Quality</h4>
                  <p className="text-sm text-gray-400">100% real mozzarella and fresh local produce.</p>
                </div>
              </div>

              <div className="flex items-start gap-4 mt-4">
                <div className="bg-white/10 p-3 rounded-xl text-white">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-1">Fast Delivery</h4>
                  <p className="text-sm text-gray-400">Hot and fresh to your door in 30 minutes.</p>
                </div>
              </div>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
};

export default About;
