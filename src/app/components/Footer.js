import NextLink from "next/link";
import Link, { ActionLink } from "@/app/components/SiteLink";
import Image from "next/image";
import { LockClosedIcon } from "@heroicons/react/24/outline";
import { tel } from "../lib/contact";
import { getContent } from "../lib/content";

export default async function Footer() {
  const { email, phones, address } = await getContent("settings");
  return (
    <footer className="border-t border-emerald-900/10 bg-[#f1faf6] text-main">
      <div className="mx-auto w-[89%] max-w-6xl py-10">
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
            {[
              "navApp",
              "navServices",
              "navAbout",
              "navContact",
              "navPrivacy",
            ].map((id) => (
              <ActionLink
                key={id}
                id={id}
                className="text-base hover:underline md:text-sm"
              />
            ))}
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
                className="text-sm hover:underline"
              >
                {p.label}: {p.number}
              </a>
            ))}

            <a href={`mailto:${email}`} className="text-sm hover:underline">
              {email}
            </a>
          </div>
        </div>

        <hr className="my-6 border-gray-200 sm:mx-auto lg:my-8" />

        {/* Copyright, with a discreet way in for the owner (opens the admin login) */}
        <div className="flex items-center justify-center gap-1 text-sm md:text-xs">
          <span>
            © 2003–{new Date().getFullYear()}{" "}
            <Link href="/" className="font-semibold hover:underline">
              MiniMax
            </Link>
            . Allur réttur áskilinn.
          </span>
          <NextLink
            href="/admin"
            aria-label="Innskráning fyrir stjórnendur"
            title="Innskráning"
            prefetch={false}
            rel="nofollow"
            className="rounded-full p-1 text-brand-darker transition-colors hover:text-main focus-visible:text-main"
          >
            <LockClosedIcon className="h-3.5 w-3.5" aria-hidden="true" />
          </NextLink>
        </div>
      </div>
    </footer>
  );
}
