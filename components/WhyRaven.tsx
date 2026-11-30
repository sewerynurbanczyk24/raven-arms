export default function WhyRaven() {
  const stats = [
    {
      value: "7075",
      label: "AEROSPACE GRADE ALUMINIUM",
    },
    {
      value: "CNC",
      label: "PRECISION MACHINED",
    },
    {
      value: "PL",
      label: "DESIGNED & MADE IN POLAND",
    },
    {
      value: "FIT",
      label: "PERFECT FIT & FUNCTION",
    },
  ];

  return (
    <section className="border-t border-zinc-900 bg-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 py-32">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* LEWA STRONA */}

          <div>
            <p className="text-red-600 uppercase tracking-[6px] text-sm animate-fade-up">
              About Raven Arms
            </p>

            <h2
              className="
                mt-8
                text-6xl
                md:text-7xl
                xl:text-8xl
                font-black
                uppercase
                leading-none
                animate-fade-up
              "
              style={{ animationDelay: "0.1s" }}
            >
              Born From
              <br />
              Precision
            </h2>

            <div
              className="w-24 h-[2px] bg-red-600 mt-10 animate-fade-up"
              style={{ animationDelay: "0.2s" }}
            />

            <p
              className="
                mt-12
                text-2xl
                text-zinc-200
                leading-relaxed
                max-w-2xl
                animate-fade-up
              "
              style={{ animationDelay: "0.3s" }}
            >
              Raven Arms narodziło się z pasji do precyzji,
              nowoczesnej inżynierii i bezkompromisowej jakości wykonania.
            </p>

            <p
              className="
                mt-8
                text-zinc-400
                text-lg
                leading-relaxed
                max-w-2xl
                animate-fade-up
              "
              style={{ animationDelay: "0.4s" }}
            >
              Projektujemy i produkujemy komponenty, które poprawiają
              ergonomię, funkcjonalność i komfort użytkowania
              najpopularniejszych platform broni.
            </p>

            <p
              className="
                mt-8
                text-zinc-500
                text-lg
                leading-relaxed
                max-w-2xl
                animate-fade-up
              "
              style={{ animationDelay: "0.5s" }}
            >
              Łącząc nowoczesną obróbkę CNC z dbałością o najmniejsze detale,
              tworzymy produkty dla użytkowników oczekujących niezawodności,
              trwałości i najwyższej jakości wykończenia.
            </p>

            <div
              className="
                mt-12
                border-l-2
                border-red-600
                pl-6
                animate-fade-up
              "
              style={{ animationDelay: "0.6s" }}
            >
              <p className="text-xl text-zinc-300 italic leading-relaxed">
                „Każdy detal ma znaczenie. Każda linia, każde frezowanie i każdy
                gram materiału powinny mieć swoje uzasadnienie.”
              </p>
            </div>

            {/* STATYSTYKI */}

            <div className="grid grid-cols-2 gap-8 mt-20">
              {stats.map((stat) => (
                <div
                  key={stat.value}
                  className="
                    border-t
                    border-zinc-800
                    pt-6
                    transition-all
                    duration-300
                    hover:-translate-y-1
                    hover:border-red-800
                  "
                >
                  <div className="text-5xl lg:text-6xl font-black text-red-600">
                    {stat.value}
                  </div>

                  <div
                    className="
                      mt-3
                      text-sm
                      tracking-[2px]
                      text-zinc-500
                      uppercase
                    "
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* PRAWA STRONA */}

          <div className="relative animate-fade-up">
            <div
              className="
                absolute
                -inset-6
                bg-red-950/20
                blur-3xl
                animate-[pulse_6s_ease-in-out_infinite]
              "
            />

            <div
              className="
                relative
                overflow-hidden
                border
                border-zinc-800
                bg-zinc-950
              "
            >
              <img
                src="/images/raven-logo.png"
                alt="Raven Arms"
                className="
                  w-full
                  h-full
                  object-cover
                  transition-all
                  duration-700
                  hover:scale-[1.02]
                "
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

              <div className="absolute bottom-10 left-10">
                <p className="text-zinc-400 uppercase tracking-[6px] text-xs">
                  Precision
                </p>

                <p className="text-zinc-400 uppercase tracking-[6px] text-xs mt-2">
                  Engineering
                </p>

                <p className="text-red-600 uppercase tracking-[6px] text-xs mt-2">
                  Raven Arms
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}