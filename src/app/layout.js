import "./globals.css";
import "./(site)/polish.css";

const SITE = "https://www.minimax.is";

export const metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: "MiniMax · Bókhaldsþjónusta í Kópavogi",
    template: "%s · MiniMax",
  },
  description:
    "Fagleg og áreiðanleg bókhaldsþjónusta, skattskil og ráðgjöf fyrir einstaklinga og fyrirtæki. MiniMax, Engihjalli 8, Kópavogi.",
  keywords: [
    "bókhald",
    "bókhaldsþjónusta",
    "skattskil",
    "MiniMax",
    "fjármál",
    "reikningsskil",
    "bókhaldsstofa",
    "fyrirtækjaþjónusta",
  ],
  authors: [{ name: "MiniMax", url: SITE }],
  creator: "MiniMax",
  publisher: "MiniMax",
  openGraph: {
    siteName: "MiniMax",
    locale: "is_IS",
    type: "website",
    title: "MiniMax · Fagleg bókhaldsþjónusta",
    description:
      "Fagleg og áreiðanleg bókhaldsþjónusta fyrir einstaklinga og fyrirtæki",
    // The share image is app/opengraph-image.jpg (picked up automatically).
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#00aa63",
};

export default function RootLayout({ children }) {
  return (
    <html lang="is" data-scroll-behavior="smooth">
      <body className="antialiased">{children}</body>
    </html>
  );
}
