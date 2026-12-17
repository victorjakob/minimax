import PageHero from "./components/PageHero";
import Link from "next/link";
import Topbar from "./components/Topbar";
import Footer from "./components/Footer";

export const metadata = { title: "Síða fannst ekki" };

export default function NotFound() {
  return (
    <>
      <Topbar />
      <main className="pb-16">
        <PageHero
          label="404"
          title="Þessi síða fannst ekki"
          text="Hlekkurinn gæti verið úreltur eða slóðin rangt slegin inn."
        >
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/"
              className="rounded-full bg-main px-8 py-3 text-white transition-colors hover:bg-brand-darker"
            >
              Á forsíðu
            </Link>
            <Link
              href="/contact"
              className="rounded-full border border-main px-8 py-3 transition-colors hover:bg-main hover:text-second"
            >
              Hafðu samband
            </Link>
          </div>
        </PageHero>
      </main>
      <Footer />
    </>
  );
}
