import Link from "next/link"; // Link bileşenini içeri aktarıyoruz

export default function AnaSayfa() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-50 p-24">
      <h1 className="text-5xl font-bold text-amber-800">
        Tesbih Vitrinine Hoş Geldiniz!
      </h1>
      <p className="mt-6 text-xl text-gray-600">
        İlk Next.js sayfamız başarıyla çalışıyor. 📿
      </p>
      {/* button etiketini Link etiketiyle değiştirdik ve href="/urunler" ekledik */}
      <Link
        href="/urunler"
        className="mt-8 inline-block rounded-lg bg-amber-700 px-6 py-3 text-white transition-colors hover:bg-amber-800"
      >
        Koleksiyonu İncele
      </Link>
    </main>
  );
}
