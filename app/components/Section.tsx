"use client";

import { motion } from "framer-motion";

type Props = {
  title: string;
  text: string;
  image: string;
  reverse?: boolean;
};

export default function Section({ title, text, image, reverse }: Props) {
  return (
    <section className="py-20 px-6 max-w-7xl mx-auto">
      <div className={`flex flex-col md:flex-row items-center gap-12 ${reverse ? "md:flex-row-reverse" : ""}`}>
        
        {/* Image */}
       <motion.img
  src={image}
  className="w-full md:w-1/2 rounded-2xl shadow-lg hover:scale-105 transition duration-500"
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}
  viewport={{ once: true }}
/>

        {/* Text */}
        <motion.div
  className="md:w-1/2"
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}
  viewport={{ once: true }}
>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
            {title}
          </h2>
          <p className="text-gray-600 text-lg">
            {text}
          </p>
        </motion.div>

      </div>
    </section>
  );
}