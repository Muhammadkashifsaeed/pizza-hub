import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Send } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-pizza-dark relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Get in <span className="text-pizza-red">Touch</span></h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Have a question or want to order? We're here to help.</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/3 space-y-8"
          >
            <div className="glass p-8 rounded-3xl flex items-start gap-4 hover:border-pizza-red/50 transition-colors">
              <div className="bg-pizza-red/20 p-4 rounded-full text-pizza-red">
                <MapPin size={24} />
              </div>
              <div>
                <h4 className="text-xl font-bold mb-2">Our Location</h4>
                <p className="text-gray-400">123 Pizza Street, Foodie City<br/>NY 10012, USA</p>
              </div>
            </div>

            <div className="glass p-8 rounded-3xl flex items-start gap-4 hover:border-pizza-orange/50 transition-colors">
              <div className="bg-pizza-orange/20 p-4 rounded-full text-pizza-orange">
                <Phone size={24} />
              </div>
              <div>
                <h4 className="text-xl font-bold mb-2">Phone Number</h4>
                <p className="text-gray-400">+1 (555) 123-4567<br/>+1 (555) 987-6543</p>
              </div>
            </div>

            <div className="glass p-8 rounded-3xl flex items-start gap-4 hover:border-white/50 transition-colors">
              <div className="bg-white/10 p-4 rounded-full text-white">
                <Mail size={24} />
              </div>
              <div>
                <h4 className="text-xl font-bold mb-2">Email Address</h4>
                <p className="text-gray-400">hello@pizzahub.com<br/>support@pizzahub.com</p>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-2/3 glass p-8 md:p-12 rounded-3xl"
          >
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Your Name</label>
                  <input type="text" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-pizza-red transition-colors" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Your Email</label>
                  <input type="email" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-pizza-red transition-colors" placeholder="john@example.com" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Subject</label>
                <input type="text" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-pizza-red transition-colors" placeholder="How can we help?" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Message</label>
                <textarea rows="4" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-pizza-red transition-colors resize-none" placeholder="Your message here..."></textarea>
              </div>
              <button className="bg-pizza-red hover:bg-red-600 text-white px-8 py-4 rounded-xl font-bold transition-all w-full flex items-center justify-center gap-2">
                Send Message <Send size={20} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
