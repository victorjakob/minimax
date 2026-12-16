"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export default function WhoWeAre({ content }) {
  return (
    <div className="relative my-10 w-full overflow-hidden bg-background">
      <div className="container mx-auto grid gap-10 px-4 md:grid-cols-2 md:items-center">
        {/* Image Section */}
        <motion.div
          data-edit="home:whoWeAre.image"
          data-edit-type="image"
          className="relative h-[400px] overflow-hidden rounded-lg shadow-xl md:h-[700px]"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <Image
            src={content.image.src}
            alt={content.image.alt}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
          {/* Overlay */}
          <div className="absolute inset-0 bg-black/20" />
        </motion.div>

        {/* Text Content */}
        <motion.div
          className="space-y-6 text-main"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2
            data-edit="home:whoWeAre.title"
            className="text-3xl font-light md:text-4xl lg:text-5xl"
          >
            {content.title}
          </h2>
          <p
            data-edit="home:whoWeAre.text"
            data-edit-type="text"
            className="text-base font-light leading-relaxed md:text-lg"
          >
            {content.text}
          </p>
          <motion.div
            whileHover={{
              scale: 1.05,
              transition: { duration: 0.2 },
            }}
          >
            <Link
              href="/about"
              className="inline-block rounded border-2 border-main px-6 py-2 text-main transition-colors hover:bg-main hover:text-second"
            >
              Lesa meira
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
