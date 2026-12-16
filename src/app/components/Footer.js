import Link from "next/link";
import Image from "next/image";
import { LockClosedIcon } from "@heroicons/react/24/outline";
import { tel } from "../lib/contact";
import { getContent } from "../lib/content";

export default async function Footer() {
  const { email, phones, address } = await getContent("settings");
  return (
    <footer className="border-t border-black/10 bg-background text-main shadow">
      <div className="mx-auto w-full max-w-[90%] p-4 md:p-6 md:py-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          {/* Logo Section */}
          <Link href="/" className="flex justify-center md:justify-start">
            <Image
              src="/brand/minimax-larett-litur.svg"
              alt="MiniMax"
              width={748}
              height={160}
              className="h-9 w-auto md:h-10"
            />
          </Link>

          {/* Links Section */}
          <div className="flex flex-col items-center space-y-3 md:mb-0 md:space-y-2">
            <Link
              href="/services"
              className="text-base hover:underline md:text-sm"
            >
              Þjónusta
            </Link>
            <Link
              href="/about"
              className="text-base hover:underline md:text-sm"
            >
              Um okkur
            </Link>
            <Link
              href="/contact"
              className="text-base hover:underline md:text-sm"
            >
              Hafðu samband
            </Link>
            <Link
              href="/personuvernd"
              className="text-base hover:underline md:text-sm"
            >
              Persónuvernd
            </Link>
          </div>

          {/* Contact Information */}
          <div
            data-edit="settings:"
            data-edit-type="settings"
            className="flex flex-col items-center space-y-2 text-center md:items-end md:space-y-1 md:text-right"
          >
            <p className="text-sm md:text-xs">
              {address.place && (
                <>
                  {address.place}
                  <br />
                </>
              )}
              {address.street}
              <br />
              {address.postcode} {address.town}
            </p>
            {phones.map((p) => (
              <a
                key={p.number}
                href={tel(p.number)}
                className="text-sm hover:underline md:text-xs"
              >
                {p.label}: {p.number}
              </a>
            ))}

            <a
              href={`mailto:${email}`}
              className="text-sm hover:underline md:text-xs"
            >
              {email}
            </a>
          </div>
        </div>

        <hr className="my-6 border-gray-200 sm:mx-auto lg:my-8" />

        {/* Copyright Section */}
        <span className="block text-center text-sm md:text-xs">
          © 2003–{new Date().getFullYear()}{" "}
          <Link href="/" className="font-semibold hover:underline">
            MiniMax
          </Link>
          . Allur réttur áskilinn.
        </span>

        {/* Discreet way in for the owner: opens the admin login */}
        <div className="mt-4 flex justify-center">
          <Link
            href="/admin"
            aria-label="Innskráning fyrir stjórnendur"
            title="Innskráning"
            prefetch={false}
            rel="nofollow"
            className="text-main/25 hover:text-main/70 focus-visible:text-main/70 rounded-full p-2 transition-colors"
          >
            <LockClosedIcon className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
