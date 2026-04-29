import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "BrightSide",
  description: "Motivational Content Website",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {/* Navbar */}
        <nav className="border-b p-4 flex justify-between items-center">
          <h1 className="text-xl font-bold">BrightSide</h1>

          <div className="space-x-6 text-sm">
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </nav>

        {/* Content */}
        <main className="max-w-3xl mx-auto p-6 text-center">
          {children}
        </main>

        {/* Footer */}
        <footer className="border-t text-center p-4 text-sm text-gray-500">
          © 2026 BrightSide
        </footer>
      </body>
    </html>
  );
}