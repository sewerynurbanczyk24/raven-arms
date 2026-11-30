export default function About() {
  return (
    <section className="py-24 bg-black">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="text-center">
          <span className="text-red-600 uppercase tracking-[0.3em] text-sm font-semibold">
            O Raven Arms
          </span>

          <h2 className="mt-4 text-4xl md:text-5xl font-bold text-white">
            Precyzja bez kompromisów.
          </h2>

          <div className="w-24 h-1 bg-red-600 mx-auto mt-6 rounded-full" />

          <p className="mt-8 text-lg text-gray-300 leading-relaxed max-w-3xl mx-auto">
            W Raven Arms wierzymy, że doskonałość tkwi w detalach.
          </p>

          <p className="mt-4 text-gray-400 leading-relaxed max-w-3xl mx-auto">
            Tworzymy precyzyjnie obrabiane komponenty CNC dla strzelców,
            którzy oczekują najwyższej jakości, niezawodności i wyjątkowego
            wykończenia. Każdy produkt jest efektem połączenia nowoczesnej
            technologii, inżynierskiej precyzji oraz pasji do perfekcji.
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-6 mt-16">
          <div className="border border-zinc-800 bg-zinc-900/50 rounded-xl p-6 text-center">
            <h3 className="text-red-500 font-semibold mb-2">
              CNC Precision
            </h3>
            <p className="text-gray-400 text-sm">
              Produkcja oparta o nowoczesną obróbkę CNC.
            </p>
          </div>

          <div className="border border-zinc-800 bg-zinc-900/50 rounded-xl p-6 text-center">
            <h3 className="text-red-500 font-semibold mb-2">
              Premium Quality
            </h3>
            <p className="text-gray-400 text-sm">
              Najwyższa jakość materiałów i wykonania.
            </p>
          </div>

          <div className="border border-zinc-800 bg-zinc-900/50 rounded-xl p-6 text-center">
            <h3 className="text-red-500 font-semibold mb-2">
              Functional Design
            </h3>
            <p className="text-gray-400 text-sm">
              Projektowane z myślą o realnym użytkowaniu.
            </p>
          </div>

          <div className="border border-zinc-800 bg-zinc-900/50 rounded-xl p-6 text-center">
            <h3 className="text-red-500 font-semibold mb-2">
              Built to Perform
            </h3>
            <p className="text-gray-400 text-sm">
              Niezawodność, ergonomia i trwałość.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}