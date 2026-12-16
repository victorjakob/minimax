"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function About3({ history }) {
  return (
    <div className="container mx-auto px-4 py-12 md:py-20">
      <div className="flex flex-col-reverse items-center gap-8 md:gap-12 lg:flex-row lg:items-start">
        {/* Image */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full lg:flex-1"
        >
          <div
            data-edit="about:history.image"
            data-edit-type="image"
            className="relative h-[300px] w-full overflow-hidden rounded-lg md:h-[500px]"
          >
            <Image
              src={history.image.src}
              alt={history.image.alt}
              fill
              className="object-cover"
            />
          </div>
        </motion.div>

        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          data-edit-list="about:history.paragraphs"
          data-edit-kind="paragraph"
          data-edit-min="1"
          className="mx-auto w-[85%] space-y-4 md:w-full md:space-y-6 lg:flex-1"
        >
          <h2
            data-edit="about:history.title"
            className="text-3xl font-light leading-tight tracking-tighter sm:text-4xl md:text-5xl"
          >
            {history.title}
          </h2>
          {history.paragraphs.map((p, i) => (
            <p
              key={i}
              data-edit={`about:history.paragraphs.${i}`}
              data-edit-type="text"
              className="text-base leading-relaxed text-gray-700 sm:text-lg lg:leading-loose"
            >
              {p}
            </p>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
