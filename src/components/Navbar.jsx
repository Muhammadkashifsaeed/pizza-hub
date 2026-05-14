import React, { useState, useEffect } from 'react';
import { ShoppingCart, Menu, X, Pizza } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { cartCount, setIsCartOpen } = useCart();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'glass py-4' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2 cursor-pointer">
          <Pizza className="text-pizza-red w-8 h-8 animate-float" />
          <span className="text-2xl font-bold tracking-tighter">Pizza<span className="text-pizza-red">Hub</span></span>
        </div>
        
        <div className="hidden md:flex items-center gap-8">
          <a href="#home" className="hover:text-pizza-red transition-colors font-medium">Home</a>
          <a href="#menu" className="hover:text-pizza-red transition-colors font-medium">Menu</a>
          <a href="#about" className="hover:text-pizza-red transition-colors font-medium">About</a>
          <a href="#deals" className="hover:text-pizza-red transition-colors font-medium">Deals</a>
          <a href="#contact" className="hover:text-pizza-red transition-colors font-medium">Contact</a>
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={() => setIsCartOpen(true)}
            className="relative p-2 hover:text-pizza-red transition-colors"
          >
            <ShoppingCart className="w-6 h-6" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-pizza-orange text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
          <button 
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full glass flex flex-col items-center py-6 gap-6 border-t border-white/10">
          <a href="#home" onClick={() => setMobileMenuOpen(false)} className="hover:text-pizza-red transition-colors text-lg">Home</a>
          <a href="#menu" onClick={() => setMobileMenuOpen(false)} className="hover:text-pizza-red transition-colors text-lg">Menu</a>
          <a href="#about" onClick={() => setMobileMenuOpen(false)} className="hover:text-pizza-red transition-colors text-lg">About</a>
          <a href="#deals" onClick={() => setMobileMenuOpen(false)} className="hover:text-pizza-red transition-colors text-lg">Deals</a>
          <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="hover:text-pizza-red transition-colors text-lg">Contact</a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
