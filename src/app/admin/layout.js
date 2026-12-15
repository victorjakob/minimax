export const metadata = {
  title: { default: "Stjórnborð", template: "%s · Stjórnborð MiniMax" },
  robots: { index: false, follow: false },
};

// The admin area uses a plain, highly legible system font instead of the site's display font.
export default function AdminLayout({ children }) {
  return (
    <div className="min-h-screen bg-background font-sans text-main">
      {children}
    </div>
  );
}
