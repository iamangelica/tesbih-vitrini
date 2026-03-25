import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Link from "next/link"; // Next.js'in özel Link bileşenini içeri aktarıyoruz
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

// Task 5.3'te öğrendiğimiz SEO ve Meta Data kısmı
export const metadata: Metadata = {
  title: "Tesbih Vitrini",
  description: "Özel yapım oltu ve kehribar tesbihler",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body className={inter.className}>

        {/* Sitenin her yerinde görünecek olan Ortak Menü (Navbar) */}
        <nav className="bg-stone-900 text-stone-100 p-4 shadow-md">
          <div className="max-w-5xl mx-auto flex justify-between items-center">
            <Link href="/" className="text-xl font-bold text-amber-500">
              Tesbih Vitrini
            </Link>
            <div className="flex gap-6 font-medium">
              <Link href="/" className="hover:text-amber-400 transition-colors">Ana Sayfa</Link>
              <Link href="/urunler" className="hover:text-amber-400 transition-colors">Koleksiyon</Link>
            </div>
          </div>
        </nav>

        {/* Sayfaların (page.tsx'lerin) içeriği bu 'children' kısmının içine yerleşir */}
        {children}

      </body>
    </html>
  );
}
