import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const REVIEWS = [
  {
    id: 1,
    name: "Sarah Jenkins",
    text: "The best pizza I've ever had! The crust is perfectly crispy and the toppings are so fresh. Highly recommend the Mushroom Truffle.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop"
  },
  {
    id: 2,
    name: "Mike Rodriguez",
    text: "Delivery was super fast and the pizza was still piping hot. The garlic bread is a must-try alongside their BBQ Chicken pizza.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop"
  },
  {
    id: 3,
    name: "Emily Chen",
    text: "Amazing vegan options! Finally a pizza place that knows how to make a great veggie pizza without compromising on taste.",
    rating: 4,
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=150&auto=format&fit=crop"
  }
];

const Testimonials = () => {
  return (
    <section className="py-20 bg-pizza-dark relative border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Customer <span className="text-pizza-orange">Reviews</span></h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Don't just take our word for it. Here's what our customers have to say.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="glass p-8 rounded-3xl relative"
            >
              <div className="flex text-pizza-yellow mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={20} fill={i < review.rating ? "currentColor" : "none"} className={i < review.rating ? "" : "text-gray-600"} />
                ))}
              </div>
              <p className="text-gray-300 italic mb-8 relative z-10">"{review.text}"</p>
              
              <div className="flex items-center gap-4">
                <img src={review.avatar} alt={review.name} className="w-12 h-12 rounded-full object-cover border-2 border-pizza-red/50" />
                <div>
                  <h4 className="font-bold text-white">{review.name}</h4>
                  <p className="text-sm text-gray-500">Verified Buyer</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
