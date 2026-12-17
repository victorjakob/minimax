import { ActionLink } from "@/app/components/SiteLink";
import Image from "next/image";

export default function WhoWeAre({ content }) {
  return (
    <div className="relative my-10 w-full overflow-hidden bg-background">
      <div className="mx-auto grid w-[89%] max-w-6xl gap-12 py-12 md:grid-cols-2 md:items-center">
        {/* Image Section */}
        <div
          data-edit="home:whoWeAre.image"
          data-edit-type="image"
          className="relative h-[400px] overflow-hidden rounded-[2rem] md:h-[480px]"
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
        </div>

        {/* Text Content */}
        <div className="space-y-6 text-main">
          <h2
            data-edit="home:whoWeAre.title"
            className="text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl"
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

          <ActionLink
            id="about"
            className="mm-cta inline-block rounded-full border-2 border-main px-6 py-2 text-main transition-colors hover:bg-main hover:text-second"
          />
        </div>
      </div>
    </div>
  );
}
