"use client";

import Image from "next/image";
import { useState, useEffect } from "react"; // useEffect'i ekledik!

export default function UrunlerSayfasi() {
    const [sepetSayisi, setSepetSayisi] = useState(0);

    // 1. ADIM: Sayfa ilk açıldığında tarayıcı hafızasına (LocalStorage) bak
    useEffect(() => {
        const kayitliSepet = localStorage.getItem("tesbihSepeti");
        // Eğer hafızada daha önceden kaydedilmiş bir sepet varsa, onu al ve state'e yaz
        if (kayitliSepet) {
            setSepetSayisi(parseInt(kayitliSepet));
        }
    }, []); // Sondaki boş köşeli parantez: "Bunu sadece sayfa ilk açıldığında 1 kere yap" demek.

    // 2. ADIM: Sepete tıklandığında hem sayıyı artır hem de hafızaya kaydet
    const sepeteEkle = () => {
        const yeniSayi = sepetSayisi + 1;
        setSepetSayisi(yeniSayi); // Ekranda anında güncelle
        localStorage.setItem("tesbihSepeti", yeniSayi.toString()); // Tarayıcının hafızasına kalıcı olarak yaz
    };

    return (
        <main className="flex min-h-screen flex-col items-center p-24 bg-stone-100">

            {/* Sepet Göstergesi */}
            <div className="w-full max-w-5xl flex justify-end mb-8">
                <div className="bg-amber-600 text-white px-6 py-3 rounded-full font-bold shadow-md text-lg">
                    🛒 Sepetim: {sepetSayisi} Ürün
                </div>
            </div>

            <h1 className="text-4xl font-bold text-stone-800 mb-12">
                Tesbih Koleksiyonumuz
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                {/* 1. Ürün Kartı */}
                <div className="p-6 bg-white shadow-lg rounded-xl flex flex-col items-center hover:shadow-2xl transition-shadow">
                    <Image src="/oltu.jpg" alt="Oltu Taşı Tesbih" width={250} height={250} className="rounded-lg mb-4 object-cover h-[250px] w-[250px]" />
                    <h2 className="text-xl font-bold text-stone-800">Oltu Taşı Tesbih</h2>
                    <p className="text-amber-600 font-medium mt-2">1.500 TL</p>
                    <button onClick={sepeteEkle} className="mt-4 w-full bg-stone-800 text-white py-2 rounded-md hover:bg-stone-700 active:scale-95 transition-all">
                        Sepete Ekle
                    </button>
                </div>

                {/* 2. Ürün Kartı */}
                <div className="p-6 bg-white shadow-lg rounded-xl flex flex-col items-center hover:shadow-2xl transition-shadow">
                    <Image src="/kehribar.jpg" alt="Kehribar Tesbih" width={250} height={250} className="rounded-lg mb-4 object-cover h-[250px] w-[250px]" />
                    <h2 className="text-xl font-bold text-stone-800">Kehribar Tesbih</h2>
                    <p className="text-amber-600 font-medium mt-2">2.450 TL</p>
                    <button onClick={sepeteEkle} className="mt-4 w-full bg-stone-800 text-white py-2 rounded-md hover:bg-stone-700 active:scale-95 transition-all">
                        Sepete Ekle
                    </button>
                </div>

                {/* 3. Ürün Kartı */}
                <div className="p-6 bg-white shadow-lg rounded-xl flex flex-col items-center hover:shadow-2xl transition-shadow">
                    <Image src="/kuka.jpg" alt="Kuka Tesbih" width={250} height={250} className="rounded-lg mb-4 object-cover h-[250px] w-[250px]" />
                    <h2 className="text-xl font-bold text-stone-800">Kuka Tesbih</h2>
                    <p className="text-amber-600 font-medium mt-2">850 TL</p>
                    <button onClick={sepeteEkle} className="mt-4 w-full bg-stone-800 text-white py-2 rounded-md hover:bg-stone-700 active:scale-95 transition-all">
                        Sepete Ekle
                    </button>
                </div>

            </div>
        </main>
    );
}