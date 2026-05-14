import React from 'react';
import { Pizza, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#050505] pt-20 pb-10 border-t border-white/10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <Pizza className="text-pizza-red w-8 h-8" />
              <span className="text-2xl font-bold tracking-tighter text-white">Pizza<span className="text-pizza-red">Hub</span></span>
            </div>
            <p className="text-gray-400 mb-6">
              Delivering the best wood-fired, handcrafted pizzas directly to your door since 2004. Quality you can taste.
            </p>
            <div className="flex gap-4">
              <a href="#" className="bg-white/10 p-3 rounded-full hover:bg-pizza-red hover:text-white transition-colors text-gray-400">
                <Facebook size={20} />
              </a>
              <a href="#" className="bg-white/10 p-3 rounded-full hover:bg-pizza-red hover:text-white transition-colors text-gray-400">
                <Twitter size={20} />
              </a>
              <a href="#" className="bg-white/10 p-3 rounded-full hover:bg-pizza-red hover:text-white transition-colors text-gray-400">
                <Instagram size={20} />
              </a>
              <a href="#" className="bg-white/10 p-3 rounded-full hover:bg-pizza-red hover:text-white transition-colors text-gray-400">
                <Youtube size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><a href="#home" className="text-gray-400 hover:text-pizza-red transition-colors">Home</a></li>
              <li><a href="#about" className="text-gray-400 hover:text-pizza-red transition-colors">About Us</a></li>
              <li><a href="#menu" className="text-gray-400 hover:text-pizza-red transition-colors">Full Menu</a></li>
              <li><a href="#deals" className="text-gray-400 hover:text-pizza-red transition-colors">Special Offers</a></li>
              <li><a href="#contact" className="text-gray-400 hover:text-pizza-red transition-colors">Contact Us</a></li>
            </ul>
          </div>

          {/* Menu */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Our Menu</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-400 hover:text-pizza-red transition-colors">Classic Pizzas</a></li>
              <li><a href="#" className="text-gray-400 hover:text-pizza-red transition-colors">Premium Pizzas</a></li>
              <li><a href="#" className="text-gray-400 hover:text-pizza-red transition-colors">Vegan Options</a></li>
              <li><a href="#" className="text-gray-400 hover:text-pizza-red transition-colors">Side Dishes</a></li>
              <li><a href="#" className="text-gray-400 hover:text-pizza-red transition-colors">Beverages</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Newsletter</h4>
            <p className="text-gray-400 mb-4">Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.</p>
            <div className="flex bg-white/5 rounded-xl p-1 border border-white/10">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-transparent text-white px-4 py-2 w-full focus:outline-none"
              />
              <button className="bg-pizza-red text-white px-4 py-2 rounded-lg font-bold hover:bg-red-600 transition-colors">
                Subscribe
              </button>
            </div>
          </div>

        </div>

        <div className="text-center pt-8 border-t border-white/10 text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} PizzaHub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
