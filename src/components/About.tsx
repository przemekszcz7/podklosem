import { motion } from "motion/react";

export default function About() {
  const highlights = [
    {
      num: "01",
      title: "Domowa atmosfera",
      description: "Poczuj się u nas swobodnie, jak w rodzinnym domu, otoczony życzliwością, ciepłym uśmiechem i szczerym wsparciem naszych gospodarzy.",
    },
    {
      num: "02",
      title: "Komfortowe noclegi",
      description: "Oferujemy przytulne, pięknie zaaranżowane pokoje łączące nowoczesną funkcjonalność z tradycyjnym urokiem wiejskiej sielanki.",
    },
    {
      num: "03",
      title: "Świeże wypieki",
      description: "Naszą pasją jest tradycyjne, rzemieślnicze piekarnictwo. Codziennie rano budzi Gości kojący aromat chrupiącego bochenka z pieca.",
    },
    {
      num: "04",
      title: "Bliskość natury",
      description: "Kojąca lokalizacja na wsi, zaledwie krok od morskich fal, dająca nieograniczone możliwości pieszych wycieczek i głębokiego relaksu.",
    },
  ];

  return (
    <section
      id="o-nas"
      className="py-24 sm:py-32 bg-brand-bg-light relative overflow-hidden"
    >
      {/* Decorative organic blur shape */}
      <div className="absolute top-1/4 -left-64 w-96 h-96 rounded-full bg-brand-secondary/25 blur-3xl opacity-50 pointer-events-none" />
      <div className="absolute bottom-1/4 -right-64 w-96 h-96 rounded-full bg-brand-primary/5 blur-3xl opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Column Left: High-end Typography and Text info */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              {/* Over title */}
              <div className="flex items-center gap-2 text-brand-primary font-sans text-xs font-semibold uppercase tracking-widest mb-4">
                <span className="w-8 h-[1px] bg-brand-primary" />
                <span>Oto nasza filozofia</span>
              </div>

              {/* Section Header */}
              <h2 className="font-serif text-4xl sm:text-5xl text-brand-dark leading-tight font-semibold mb-8">
                Witaj w Gościńcu <br />pod Kłosem
              </h2>

              {/* Description */}
              <div className="space-y-6 text-brand-dark/80 font-sans text-base leading-relaxed font-light">
                <p>
                  Gościniec pod Kłosem to unikalne połączenie niewielkiego, kameralnego pensjonatu i rzemieślniczej, domowej piekarni. To miejsce stworzone z pasji dla osób szukających autentycznego spokoju, polskiej gościnności oraz sielankowego klimatu wiejskiego domu.
                </p>
                <p className="border-l-2 border-brand-primary/40 pl-4 py-1 italic font-serif text-brand-dark/95 text-lg">
                  "U nas czas płynie znacznie wolniej, a każdy niespieszny dzień rozpoczynamy od wspólnego celebrowania prostych chwil."
                </p>
                <p>
                  Zapraszamy do przestrzeni, w której każdy poranek pachnie chrupiącym chlebem wypiekanym na miejscu przez rodowitego piekarza rzemieślnika.
                </p>
              </div>
            </motion.div>
          </div>

          {/* Column Right: Beautiful, Minimal Editorial List (No Cards, No Icons) */}
          <div className="lg:col-span-7">
            <div className="space-y-12">
              {highlights.map((item, index) => {
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.7, delay: index * 0.15 }}
                    className="flex flex-col sm:flex-row gap-6 sm:gap-10 pb-10 border-b border-brand-secondary/40 last:border-0 group"
                  >
                    {/* Editorial Number */}
                    <div className="font-serif text-4xl sm:text-5xl font-extralight text-brand-primary/60 group-hover:text-brand-primary transition-colors duration-300 pointer-events-none select-none tracking-tight shrink-0 sm:pt-1">
                      {item.num}
                    </div>

                    {/* Content */}
                    <div className="space-y-2">
                      <h3 className="font-serif text-2xl font-bold text-brand-dark group-hover:text-brand-primary transition-colors duration-300">
                        {item.title}
                      </h3>
                      <p className="font-sans text-base text-brand-dark/75 font-light leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
