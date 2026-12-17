import Image from "next/image";

export default function WeAre({ title, members }) {
  return (
    <section
      id="teymid"
      className="mx-auto w-[89%] max-w-6xl scroll-mt-28 py-14 md:py-20"
    >
      <h2
        data-edit="about:team.title"
        className="mb-9 text-4xl font-bold tracking-tight lg:text-5xl"
      >
        {title}
      </h2>
      <div
        data-edit-list="about:team.members"
        data-edit-kind="member"
        className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(215px,1fr))]"
      >
        {members.map((member, index) => (
          <article
            key={member.id}
            data-edit={`about:team.members.${index}`}
            data-edit-type="member"
            className="group text-center"
          >
            <div className="relative mx-auto mb-5 aspect-square w-[78%] max-w-56 overflow-hidden rounded-full bg-emerald-50 ring-1 ring-emerald-100 ring-offset-4">
              {member.image?.src ? (
                <Image
                  src={member.image.src}
                  alt={member.image.alt || member.name}
                  fill
                  sizes="224px"
                  className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
                />
              ) : (
                <div
                  aria-hidden="true"
                  className="flex h-full items-center justify-center text-6xl font-bold text-brand-dark"
                >
                  {member.name.charAt(0)}
                </div>
              )}
            </div>
            <h3 className="text-xl font-bold tracking-tight">{member.name}</h3>
            <p className="mt-1 text-sm text-emerald-950/75">{member.title}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
