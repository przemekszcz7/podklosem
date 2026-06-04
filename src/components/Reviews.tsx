import { motion } from "motion/react";
import { Star, Heart } from "lucide-react";
import { GuestReview } from "../types";

export default function Reviews() {
  const reviews: GuestReview[] = [
    {
      id: "1",
      author: "Anna",
      rating: 5,
      text: "Klimatyczne miejsce z przemiłą obsługą i pysznym śniadankiem 🙂",
      stayType: "Pobyt rodzinny",
      date: "Sierpień 2025"
    },
    {
      id: "2",
      author: "Tomasz",
      rating: 5,
      text: "Bardzo fajna miejscówka z domową atmosferą, pysznymi śniadaniami i serdeczną atmosferą 😊😊😊",
      stayType: "Wypoczynek we dwoje",
      date: "Lipiec 2025"
    },
    {
      id: "3",
      author: "Marek",
      rating: 5,
      text: "Fantastycznie! Przemiła atmosfera, super klimat, pyszne jedzenie i wspaniała atmosfera. A pierogi Pani Ela to mistrzostwo świata. POLECAM GORĄCO!!! ❤",
      stayType: "Urlop wakacyjny",
      date: "Czerwiec 2025"
    }
  ];

  return (
    <section
      id="opinie"
      className="py-24 sm:py-32 bg-brand-bg-warm relative overflow-hidden"
    >
      {/* Background shape */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] rounded-full bg-brand-secondary/15 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="flex justify-center items-center gap-2 text-brand-primary font-sans text-xs font-semibold uppercase tracking-widest mb-4">
            <span className="w-8 h-[1px] bg-brand-primary" />
            <span>Słowa, które dają nam radość</span>
            <span className="w-8 h-[1px] bg-brand-primary" />
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl text-brand-dark font-semibold leading-tight mb-8">
            Opinie naszych Gości
          </h2>
          
          {/* Rating Badge */}
          <div className="inline-flex flex-col sm:flex-row items-center justify-center gap-3 bg-white/70 backdrop-blur-sm px-6 py-3 rounded-2xl border border-brand-secondary/30 shadow-sm">
            <div className="flex items-center gap-1 text-amber-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-current" />
              ))}
            </div>
            <span className="font-sans text-sm font-semibold text-brand-dark">
              Średnia ocena <strong className="text-brand-primary font-bold text-base">5.0 / 5.0</strong> na podstawie opinii
            </span>
          </div>
        </div>

        {/* Reviews List Layout (No Cards, No Generic Watermarks) */}
        <div className="max-w-4xl mx-auto space-y-12 mb-16">
          {reviews.map((rev, index) => (
            <motion.div
              key={rev.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="pb-12 border-b border-brand-secondary/40 last:border-b-0 last:pb-0 flex flex-col md:flex-row md:items-start md:gap-8 justify-between relative group"
            >
              <div className="flex-grow space-y-3">
                {/* Review Text */}
                <p className="font-serif text-brand-dark/95 text-xl italic leading-relaxed group-hover:text-brand-primary transition-colors duration-300">
                  "{rev.text}"
                </p>
              </div>

              {/* Author area flat indicator */}
              <div className="mt-4 md:mt-0 shrink-0 md:text-right">
                <span className="font-sans font-semibold text-lg text-brand-dark block">
                  Zadowolony Gość
                </span>
                <span className="font-sans text-xs text-brand-primary font-medium tracking-wider uppercase block mt-1">
                  Opinia z Facebooka
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA to Facebook Review Site */}
        <div className="text-center">
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="https://www.facebook.com/podklosem/reviews/?id=100057155722417&sk=reviews"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-brand-primary text-white font-sans text-sm font-bold uppercase tracking-wider shadow-lg hover:bg-brand-primary/95 transition-all duration-300"
          >
            <Heart className="w-4 h-4 fill-current animate-pulse text-brand-secondary" />
            <span>Zobacz więcej opinii na Facebooku</span>
          </motion.a>
        </div>

      </div>
    </section>
  );
}
