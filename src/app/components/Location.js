"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ActionLink } from "./SiteLink";
import { tel } from "../lib/contact";

// Google Maps sets tracking cookies, so the map only loads when the visitor asks for it.
const MAP_SRC =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1787.5132740553195!2d-21.85818489999999!3d64.10981519999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48d6735b5b6a54db%3A0xea55745367827c1f!2sStudio%20E8!5e1!3m2!1sen!2sis!4v1736613372641!5m2!1sen!2sis";

export default function Location({ settings, visit }) {
  const { email, phones, address } = settings;
  const where = [
    address.place,
    address.street,
    `${address.postcode} ${address.town}`,
  ].filter(Boolean);
  const [showMap, setShowMap] = useState(false);
  return (
    <section className="pb-20">
      <div className="mx-auto w-[89%] max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="grid items-center gap-8 rounded-[2rem] bg-foreground p-5 sm:p-10 md:grid-cols-2"
        >
          <div className="h-80 w-full overflow-hidden rounded-2xl md:h-[400px]">
            {showMap ? (
              <iframe
                src={MAP_SRC}
                title="Kort: Studio E8, Engihjalli 8, Kópavogi"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="rounded-lg"
              ></iframe>
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-4 rounded-2xl bg-emerald-50 p-6 text-center text-main">
                <p className="text-lg">{where.join(", ")}</p>
                <button
                  data-edit="settings:buttons.map"
                  type="button"
                  onClick={() => setShowMap(true)}
                  className="rounded-full border border-main px-8 py-2.5 text-sm transition-all duration-300 hover:bg-main hover:text-white"
                >
                  {settings.buttons.map}
                </button>
                <p className="max-w-xs text-xs text-gray-500">
                  Kortið er frá Google Maps, sem notar vafrakökur.{" "}
                  <ActionLink
                    id="map"
                    className="underline"
                    target="_blank"
                    rel="noreferrer"
                  />
                </p>
              </div>
            )}
          </div>

          <div className="text-white">
            <h2
              data-edit="contact:visit.title"
              className="mb-8 text-3xl font-bold tracking-tight"
            >
              {visit.title}
            </h2>

            <div className="space-y-6">
              <p
                data-edit="contact:visit.text"
                data-edit-type="text"
                className="text-lg"
              >
                {visit.text}
              </p>
              <div
                data-edit="settings:"
                data-edit-type="settings"
                className="space-y-2"
              >
                {phones.map((p) => (
                  <p key={p.number}>
                    {p.label}:{" "}
                    <a
                      href={tel(p.number)}
                      className="text-emerald-200 hover:underline"
                    >
                      {p.number}
                    </a>
                  </p>
                ))}
                <p>
                  Netfang:{" "}
                  <a
                    href={`mailto:${email}`}
                    className="text-emerald-200 hover:underline"
                  >
                    {email}
                  </a>
                </p>
                <p className="pt-6">
                  {where.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
