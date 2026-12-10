import Image from "next/image";

export default function About() {
  return (
    <section
      id="about"
      className="py-24 bg-black border-t border-zinc-900"
    >
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEWA KOLUMNA */}
          <div>
            <span className="text-red-600 uppercase tracking-[0.35em] text-sm font-semibold">
              O RAVEN ARMS
            </span>

            <h2 className="mt-6 text-5xl md:text-7xl font-black text-white leading-none">
              PRECYZJA
              <br />
              BEZ
              <br />
              KOMPROMISÓW
            </h2>

            <div className="w-24 h-1 bg-red-600 mt-8 rounded-full" />

            <p className="mt-10 text-2xl text-white leading-relaxed">
              Raven Arms to polska marka tworząca precyzyjne
              komponenty i akcesoria obrabiane CNC.
            </p>

            <p className="mt-8 text-gray-400 text-lg leading-relaxed">
              Projektujemy i produkujemy rozwiązania, które poprawiają
              ergonomię, funkcjonalność oraz komfort użytkowania.
            </p>

            <p className="mt-6 text-gray-400 text-lg leading-relaxed">
              Łącząc nowoczesną obróbkę CNC z dbałością o najmniejsze detale,
              tworzymy produkty dla wymagających użytkowników oczekujących
              najwyższej jakości, trwałości i niezawodności.
            </p>

            <blockquote className="mt-12 border-l-2 border-red-600 pl-6">
              <p className="text-white italic text-xl leading-relaxed">
                „Każdy detal ma znaczenie. Każda linia, każde frezowanie
                i każdy gram materiału powinny mieć swoje uzasadnienie.”
              </p>
            </blockquote>

            <p className="mt-8 text-red-500 uppercase tracking-[0.3em] text-sm">
              Projektowane w Polsce • Tworzone dla wymagających
            </p>
          </div>

          {/* PRAWA KOLUMNA */}
          <div className="relative">
            <div className="absolute inset-0 bg-red-600/10 blur-3xl rounded-full" />

            <Image
              src="/images/about/raven-about.png"
              alt="Raven Arms"
              width={900}
              height={900}
              priority
              className="relative z-10 w-full h-auto object-contain"
            />
          </div>
        </div>

        {/* KAFELKI */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-24">

          <div className="border-t border-zinc-800 pt-6">
            <h3 className="text-red-600 text-6xl font-black">
              7075
            </h3>

            <p className="text-zinc-400 uppercase tracking-[0.15em] mt-4">
              Aluminium 7075-T6
            </p>
          </div>

          <div className="border-t border-zinc-800 pt-6">
            <h3 className="text-red-600 text-6xl font-black">
              CNC
            </h3>

            <p className="text-zinc-400 uppercase tracking-[0.15em] mt-4">
              Precyzyjna Obróbka CNC
            </p>
          </div>

          <div className="border-t border-zinc-800 pt-6">
            <h3 className="text-red-600 text-6xl font-black">
              PL
            </h3>

            <p className="text-zinc-400 uppercase tracking-[0.15em] mt-4">
              Projektowane i Produkowane w Polsce
            </p>
          </div>

          <div className="border-t border-zinc-800 pt-6">
            <h3 className="text-red-600 text-6xl font-black">
              QA
            </h3>

            <p className="text-zinc-400 uppercase tracking-[0.15em] mt-4">
              Kontrola Jakości
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}