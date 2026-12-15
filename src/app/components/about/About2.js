"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function About2({ intro }) {
  return (
    <div className="container mx-auto px-4 py-12 md:py-20">
      <div className="flex flex-col items-center gap-8 md:gap-12 lg:flex-row lg:items-start">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="mx-auto w-[85%] space-y-4 md:w-full md:space-y-6 lg:flex-1"
        >
          <h2 className="font-libre-bodoni text-3xl font-light tracking-tight sm:text-4xl md:text-5xl">
            {intro.title}
          </h2>
          <p className="text-base leading-relaxed text-gray-700 sm:text-lg lg:leading-loose">
            {intro.text}
          </p>
          <h3 className="text-xl font-light tracking-tight sm:text-2xl md:text-3xl lg:pt-10">
            {intro.subtitle}
          </h3>
        </motion.div>

        {/* Image */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="mx-auto w-[85%] md:w-full lg:flex-1"
        >
          <div className="relative h-[300px] w-full overflow-hidden rounded-lg md:h-[400px]">
            <Image
              src={intro.image.src}
              alt={intro.image.alt}
              fill
              className="object-cover"
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
