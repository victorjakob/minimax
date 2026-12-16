"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const ServiceCard = ({ service, index }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-20px" });

  return (
    <motion.div
      ref={ref}
      data-edit={`services:items.${index}`}
      data-edit-type="service"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.8, delay: index * 0.3 }}
      className="flex w-full flex-col md:w-[calc(50%-24px)] lg:w-[calc(33.333%-32px)]"
    >
      <div className="relative mb-6 h-64 w-full overflow-hidden rounded-2xl">
        <Image
          src={service.image.src}
          alt={service.image.alt}
          fill
          className="object-cover transition-transform duration-300 hover:scale-105"
        />
      </div>

      <h3 className="font-libre-bodoni mb-4 text-2xl font-light tracking-wide text-main">
        {service.title}
      </h3>

      <p className="mb-6 text-gray-600">{service.description}</p>

      <Link
        href="/contact"
        className="self-start border border-main px-8 py-2.5 text-sm text-main transition-all duration-300 hover:bg-main hover:text-white"
      >
        Fyrirspurn
      </Link>
    </motion.div>
  );
};

export default function Services({ items }) {
  return (
    <div className="py-20">
      <div className="container mx-auto px-4">
        <div
          data-edit-list="services:items"
          data-edit-kind="service"
          className="flex flex-wrap justify-center gap-12"
        >
          {items.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
}
