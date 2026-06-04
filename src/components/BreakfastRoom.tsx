import { motion } from "motion/react";

export default function BreakfastRoom() {
  return (
    <section
      id="pokoj-sniadan"
      className="py-24 sm:py-32 bg-brand-bg-light relative overflow-hidden"
    >
      {/* Delicate wheat spikes silhouettes or decorative elements */}
      <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-brand-secondary/15 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Big elegant photo with custom design border frame */}
          <div className="lg:col-span-6 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              className="relative group z-10"
            >
              {/* Decorative back border layout */}
              <div className="absolute -inset-4 rounded-3xl border-2 border-brand-primary/20 -translate-x-3 -translate-y-3 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-500 pointer-events-none" />
              
              {/* Main Photo */}
              <div className="relative overflow-hidden rounded-2xl shadow-xl aspect-[4/3] sm:aspect-[4/3]">
                <img
                  src="https://i.ibb.co/zTbxbwcc/544974067-17917955664164962-2037449711983401793-n.jpg"
                  alt="Nasz Pokój Śniadań w Gościńcu pod Kłosem"
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/30 to-transparent pointer-events-none" />
              </div>

              {/* Little elegant handwritten-style label overlay (No icons) */}
              <div className="absolute -bottom-6 -right-6 bg-brand-primary text-white px-7 py-4 rounded-xl shadow-xl hidden sm:block border border-brand-secondary/30 font-serif text-sm">
                <p className="italic font-light">"Zawsze ciepły chleb</p>
                <p className="text-right text-[10px] text-brand-secondary font-sans uppercase tracking-widest mt-1">codziennie rano"</p>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Luxurious typographic explanation panel */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, x: 35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              {/* Badge */}
              <div className="flex items-center gap-2 text-brand-primary font-sans text-xs font-semibold uppercase tracking-widest mb-4">
                <span className="w-8 h-[1px] bg-brand-primary" />
                <span>Rytuał każdego ranka</span>
              </div>

              <h2 className="font-serif text-4xl sm:text-5xl text-brand-dark font-semibold leading-tight mb-8">
                Nasz pokój śniadań
              </h2>

              <p className="font-serif text-lg text-brand-primary italic leading-relaxed mb-6">
                Domowa atmosfera, noclegi na wsi, jak w domu, piękne wnętrza i przytulne miejsce nad morzem.
              </p>

              <p className="font-sans text-brand-dark/85 text-base font-light leading-relaxed mb-10">
                To tutaj każdy poranek zaczyna się od aromatu świeżego, rumianego pieczywa wypiekanego na miejscu, zapachu mielonej gorącej kawy oraz kojącej, spokojnej atmosfery sprzyjającej doskonałemu wypoczynkowi. To idealny moment, by w promieniach porannego słońca zaplanować spokojny dzień.
              </p>

              {/* Breakfast service details as a elegant list (No Icons) */}
              <div className="space-y-6 border-t border-brand-secondary/40 pt-10">
                <div className="flex items-start gap-4">
                  <span className="font-serif text-brand-primary text-lg font-bold select-none">•</span>
                  <div>
                    <h5 className="font-serif font-bold text-brand-dark text-base mb-1">
                      Lokalne smaki
                    </h5>
                    <p className="font-sans text-sm text-brand-dark/75 font-light leading-relaxed">
                      Sery od lokalnych dostawców, jaja od wiejskich kurek i domowe przetwory gospodarzy.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="font-serif text-brand-primary text-lg font-bold select-none">•</span>
                  <div>
                    <h5 className="font-serif font-bold text-brand-dark text-base mb-1">
                      Blisko morza
                    </h5>
                    <p className="font-sans text-sm text-brand-dark/75 font-light leading-relaxed">
                      Zjedz niespieszny posiłek, a potem udaj się na klimatyczny spacer po urokliwej plaży.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
