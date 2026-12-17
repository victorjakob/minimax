export const destinations = [
  ["/", "Forsíða"],
  ["/app", "MiniMax appið"],
  ["/#appid", "Forsíða · MiniMax appið"],
  ["/services", "Þjónusta"],
  ["/about", "Um okkur"],
  ["/about#teymid", "Um okkur · Teymið"],
  ["/contact", "Hafðu samband"],
  ["/personuvernd", "Persónuvernd"],
];

export const defaultLinks = {
  navHome: { label: "Heim", href: "/" },
  navApp: { label: "MiniMax appið", href: "/app" },
  appDetails: { label: "Nánar um appið", href: "/app" },
  navServices: { label: "Þjónusta", href: "/services" },
  navAbout: { label: "Um okkur", href: "/about" },
  navContact: { label: "Hafðu samband", href: "/contact" },
  navPrivacy: { label: "Persónuvernd", href: "/personuvernd" },
  heroServices: { label: "Skoða þjónustu", href: "/services" },
  heroApp: { label: "MiniMax appið", href: "/#appid" },
  apple: {
    label: "App Store",
    href: "https://apps.apple.com/app/id6823999344",
  },
  google: {
    label: "Google Play",
    href: "https://play.google.com/store/apps/details?id=is.minimax.app",
  },
  contact: { label: "Hafðu samband", href: "/contact" },
  services: { label: "Nánar um þjónustuna", href: "/services" },
  about: { label: "Lesa meira", href: "/about" },
  team: { label: "Kynnstu teyminu", href: "/about#teymid" },
  inquiry: { label: "Senda fyrirspurn", href: "/contact" },
  map: {
    label: "Opna í Google Maps",
    href: "https://maps.google.com/?q=Engihjalli+8,+200+K%C3%B3pavogur",
  },
};

export function validDestination(value) {
  if (destinations.some(([href]) => value === href)) return true;
  if (
    /^tel:\+?[0-9 -]{7,22}$/i.test(value) ||
    /^mailto:[^\s@?]+@[^\s@?]+\.[^\s@?]+$/i.test(value)
  )
    return true;
  if (!/^https:\/\//i.test(value) || /[\s\\]/.test(value)) return false;
  try {
    const url = new URL(value);
    return !!url.hostname && !url.username && !url.password;
  } catch {
    return false;
  }
}
