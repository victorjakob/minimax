import { defaultLinks, validDestination } from "./links";
import { z } from "zod";

// The shape of every editable area. Saves are checked against these on the server,
// and anything read from the database is checked again before the site shows it.

const text = (max) =>
  z.string().trim().min(1, "Má ekki vera tómt").max(max, "Of langt");
const line = text(200);
const paragraph = text(3000);

// A photo is either a file in /public ("/office.jpg") or one uploaded to Supabase Storage.
const image = z.object({
  src: z
    .string()
    .trim()
    .refine(
      (s) =>
        s.startsWith("/") ||
        /^https:\/\/[a-z0-9-]+\.supabase\.co\/storage\/v1\/object\/public\//.test(
          s,
        ),
      "Ógild mynd",
    ),
  alt: z.string().trim().max(200).default(""),
});

const id = z
  .string()
  .trim()
  .regex(/^[a-z0-9-]{1,60}$/, "Ógilt auðkenni");

const settings = z.object({
  links: z.object(
    Object.fromEntries(
      Object.keys(defaultLinks).map((key) => [
        key,
        z.object({
          label: text(key.startsWith("nav") ? 22 : 48),
          href: text(2048)
            // Preserve links saved before the dedicated app page existed.
            .transform((href) => (href === "/#appid" ? "/app" : href))
            .refine(
              validDestination,
              "Veldu síðu eða sláðu inn gilda https://, mailto: eða tel: slóð.",
            ),
        }),
      ]),
    ),
  ),
  buttons: z.object({ submit: text(48), reset: text(48), map: text(48) }),
  email: z.email("Ógilt netfang").max(200),
  phones: z
    .array(
      z.object({
        label: line,
        number: z
          .string()
          .trim()
          .regex(/^[0-9 ]{7,15}$/, "Ógilt símanúmer"),
      }),
    )
    .min(1)
    .max(6),
  address: z.object({
    place: z.string().trim().max(100),
    street: line,
    postcode: line,
    town: line,
  }),
});

const home = z.object({
  hero: z.object({ title: line, description: paragraph, eyebrow: line, image }),
  services: z.object({ title: line }),
  app: z.object({ title: line, text: paragraph }),
  appPage: z.object({
    intro: paragraph,
    guide: line,
    steps: z.array(z.object({ title: line, text: paragraph })).length(3),
    faqTitle: line,
    faq: z.array(z.object({ title: line, text: paragraph })).length(3),
  }),
  whoWeAre: z.object({ title: line, text: paragraph, image }),
});

const services = z.object({
  hero: z.object({ title: line, text: paragraph }),
  items: z
    .array(
      z.object({
        id,
        title: line,
        summary: paragraph,
        description: paragraph,
        image,
      }),
    )
    .max(20),
});

const about = z.object({
  hero: z.object({ title: line, text: paragraph, image }),
  intro: z.object({ title: line, text: paragraph, subtitle: line, image }),
  history: z.object({
    title: line,
    paragraphs: z.array(paragraph).min(1).max(10),
    image,
  }),
  team: z.object({
    title: line,
    members: z
      .array(z.object({ id, name: line, title: line, image: image.nullable() }))
      .max(20),
  }),
});

const contact = z.object({
  hero: z.object({ title: line, text: paragraph }),
  form: z.object({ title: line, text: paragraph }),
  visit: z.object({ title: line, text: paragraph }),
});

export const CONTENT_SCHEMAS = { settings, home, services, about, contact };
