import { SiteNavigation } from "@/app/components/SiteLink";
import Script from "next/script";
import Topbar from "@/app/components/Topbar";
import Footer from "@/app/components/Footer";
import EditorGate from "@/app/components/editor/EditorGate";
import { getContent } from "@/app/lib/content";

const SITE = "https://www.minimax.is";

// Business details for Google (shown in search results and on Maps)
const businessJsonLd = ({ email, phones, address }) => ({
  "@context": "https://schema.org",
  "@type": "AccountingService",
  name: "MiniMax",
  url: SITE,
  image: `${SITE}/opengraph-image.jpg`,
  logo: `${SITE}/brand/minimax-larett-litur-email.png`,
  email,
  telephone: `+354 ${phones[0].number}`,
  address: {
    "@type": "PostalAddress",
    streetAddress: address.street,
    postalCode: address.postcode,
    addressLocality: address.town,
    addressCountry: "IS",
  },
  areaServed: "IS",
});

// The public website: top bar, footer, business details for Google and analytics.
// The admin area (/admin) has its own layout without these.
export default async function SiteLayout({ children }) {
  const settings = await getContent("settings");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(businessJsonLd(settings)),
        }}
      />
      <SiteNavigation links={settings.links}>
        <Topbar />
        {children}
        <Footer />
      </SiteNavigation>
      <EditorGate />
      {/* Cloudflare Web Analytics: cookieless page views, read by the Victory Studio dashboard */}
      <Script
        id="cf-web-analytics"
        src="https://static.cloudflareinsights.com/beacon.min.js"
        strategy="afterInteractive"
        data-cf-beacon='{"token": "27abc0f2aa9445beb025a634eee8d2b7"}'
      />
    </>
  );
}
