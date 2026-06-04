import { motion } from "motion/react";
import { Phone, ChevronDown } from "lucide-react";

export default function Hero() {
  const scrollToAbout = () => {
    const element = document.getElementById("o-nas");
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="start"
      className="relative h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image with Dark Subtling Overlay */}
      <div className="absolute inset-0 z-0">
        <motion.img
          initial={{ scale: 1.15, opacity: 0 }}
          animate={{ scale: 1.03, opacity: 1 }}
          transition={{ duration: 2.5, ease: "easeOut" }}
          src="https://i.ibb.co/HfJ8nnww/539169975-17916057693164962-311540186530419075-n.jpg"
          alt="Gościniec pod Kłosem - Widok"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/45 to-brand-dark/40 z-10" />
        {/* Subtle noise canvas/texture overlay */}
        <div className="absolute inset-0 bg-noise opacity-15 mix-blend-overlay z-10" />
      </div>

      {/* Hero Content */}
      <div className="relative z-20 max-w-5xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
          className="flex flex-col items-center"
        >
          {/* Main Title */}
          <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white font-semibold leading-none tracking-tight mb-6">
            Gościniec pod Kłosem
          </h1>

          {/* Subheading */}
          <p className="font-serif text-xl sm:text-2xl md:text-3xl text-brand-secondary italic max-w-3xl mb-4 leading-relaxed font-light">
            Połączenie niewielkiego pensjonatu i domowej piekarni.
          </p>

          {/* Body Description */}
          <p className="font-sans text-sm sm:text-base md:text-lg text-brand-bg-light/90 max-w-2xl mb-12 tracking-wide font-light leading-relaxed">
            Domowa atmosfera, świeże wypieki i spokojny wypoczynek blisko morza.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="tel:+48509312144"
              className="flex items-center justify-center gap-3 w-full sm:w-56 px-8 py-4 rounded-full bg-brand-primary text-white font-sans text-sm font-semibold uppercase tracking-wider shadow-xl hover:bg-brand-primary/95 transition-all duration-300"
            >
              <Phone className="w-4 h-4 fill-white" />
              <span>Zadzwoń teraz</span>
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="https://www.facebook.com/podklosem"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 w-full sm:w-56 px-8 py-4 rounded-full bg-transparent border-2 border-white/90 text-white font-sans text-sm font-semibold uppercase tracking-wider backdrop-blur-sm hover:bg-white hover:text-brand-dark transition-all duration-300"
            >
              <svg
                className="w-4 h-4 fill-current"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z" />
              </svg>
              <span>Facebook</span>
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* Floating Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center">
        <span className="font-sans text-[10px] uppercase tracking-widest text-brand-secondary/80 mb-2 font-medium">
          Przewiń w dół
        </span>
        <button
          onClick={scrollToAbout}
          className="p-2 rounded-full border border-brand-secondary/30 text-brand-secondary hover:border-brand-secondary hover:text-white transition-all cursor-pointer animate-bounce"
        >
          <ChevronDown className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
}
