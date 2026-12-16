import Link from "next/link";
import Topbar from "./components/Topbar";
import Footer from "./components/Footer";

export const metadata = { title: "Síða fannst ekki" };

export default function NotFound() {
  return (
    <>
      <Topbar />
      <main className="flex min-h-[70vh] flex-col items-center justify-center px-6 pt-28 text-center text-main">
        <p className="text-main/50 text-sm font-light tracking-widest">404</p>
        <h1 className="mt-4 text-4xl font-light md:text-5xl">
          Þessi síða fannst ekki
        </h1>
        <p className="text-main/80 mt-4 max-w-md font-light leading-relaxed">
          Hlekkurinn gæti verið úreltur eða slóðin rangt slegin inn.
        </p>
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
      </main>
      <Footer />
    </>
  );
}
