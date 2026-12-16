import Image from "next/image";

export default function HeroHome({ hero }) {
  return (
    <div className="relative h-screen">
      <div className="relative mx-auto h-[95%] w-[95%] overflow-hidden">
        <Image
          src={hero.image.src}
          alt={hero.image.alt}
          fill
          priority
          sizes="95vw"
          className="object-cover object-center"
        />
      </div>
      <div
        data-edit="home:hero.image"
        data-edit-type="image"
        className="absolute inset-0 flex flex-col items-center justify-center space-y-10 px-4 text-main"
      >
        <h1
          data-edit="home:hero.title"
          className="text-center text-3xl text-second sm:text-4xl md:text-5xl"
        >
          {hero.title}
        </h1>
      </div>
    </div>
  );
}
