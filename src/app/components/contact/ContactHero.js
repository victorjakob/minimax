"use client";

import { motion } from "framer-motion";

export default function ContactHero({ title, text }) {
  return (
    <section className="max-w[80%] relative overflow-hidden bg-background pt-24">
      <div className="container mx-auto border-b border-black px-4 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mx-auto max-w-3xl text-center"
        >
          <h1
            data-edit="contact:hero.title"
            className="mb-6 text-4xl font-light tracking-tight text-main md:text-5xl lg:text-6xl"
          >
            {title}
          </h1>
          <p
            data-edit="contact:hero.text"
            data-edit-type="text"
            className="mx-auto mb-8 max-w-2xl text-lg font-light leading-relaxed text-gray-600"
          >
            {text}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
