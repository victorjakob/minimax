"use client";

import { motion } from "framer-motion";

export default function ServicesHero({ title, text }) {
  return (
    <div className="relative my-20 bg-background pt-28">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-12 text-center"
        >
          <h1
            data-edit="services:hero.title"
            className="font-libre-bodoni text-4xl font-light tracking-wide text-main md:text-5xl lg:text-6xl"
          >
            {title}
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mx-auto max-w-[70%] space-y-6 text-center text-lg leading-relaxed text-gray-700"
        >
          <p data-edit="services:hero.text" data-edit-type="text">
            {text}
          </p>
        </motion.div>
      </div>
    </div>
  );
}
