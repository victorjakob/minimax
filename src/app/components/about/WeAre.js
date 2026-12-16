"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function WeAre({ title, members }) {
  return (
    <div className="w-full bg-white py-24">
      <div className="mx-auto w-[80%] xl:w-[90%]">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          data-edit="about:team.title"
          className="mb-20 text-center text-4xl font-extralight tracking-tight text-main lg:text-5xl"
        >
          {title}
        </motion.h2>

        <div
          data-edit-list="about:team.members"
          data-edit-kind="member"
          className="grid grid-cols-1 gap-x-10 gap-y-20 md:grid-cols-2 xl:grid-cols-4"
        >
          {members.map((member, index) => (
            <motion.div
              key={member.id}
              data-edit={`about:team.members.${index}`}
              data-edit-type="member"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="flex flex-col items-center"
            >
              <div className="relative mb-6 h-64 w-64 overflow-hidden rounded-full md:h-72 md:w-72 xl:h-56 xl:w-56 2xl:h-64 2xl:w-64">
                {member.image?.src ? (
                  <Image
                    src={member.image.src}
                    alt={member.image.alt || member.name}
                    fill
                    sizes="(min-width: 1280px) 256px, 288px"
                    className="object-cover"
                  />
                ) : (
                  <div
                    aria-hidden="true"
                    className="text-main/40 flex h-full w-full items-center justify-center bg-background text-7xl font-extralight"
                  >
                    {member.name.charAt(0)}
                  </div>
                )}
              </div>
              <h3 className="mb-3 text-2xl font-medium text-main">
                {member.name}
              </h3>
              <p className="text-lg text-gray-600">{member.title}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
