import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Fatima's Blog",
  description: "This is my First Blog.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <header>
          <h2>Fatima's Blog</h2>
          <nav>
            <Link href="/">Home</Link>
            <Link href="/blog">Blogs</Link>
          </nav>
        </header>

        <main>{children}</main>

        <footer>
          <p>© 2025 Fatima's Blog - All Rights Reserved.</p>
        </footer>
      </body>
    </html>
  );
}
