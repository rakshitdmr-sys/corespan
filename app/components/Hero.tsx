"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="h-screen flex items-center justify-center relative text-white">
      
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1503387762-592deb58ef4e"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black opacity-60"></div>
      </div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative text-center px-6 max-w-3xl"
      >
        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight tracking-tight">
          Engineering your dreams into reality
        </h1>
        <p className="text-lg md:text-xl opacity-80">
          Delivering innovative engineering solutions worldwide.
        </p>
      </motion.div>

    </section>
  );
}