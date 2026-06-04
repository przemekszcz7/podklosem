export default function Contact() {
  return (
    <section
      id="kontakt"
      className="py-24 sm:py-32 bg-brand-bg-light relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <div className="flex justify-center items-center gap-2 text-brand-primary font-sans text-xs font-semibold uppercase tracking-widest mb-4">
            <span className="w-8 h-[1px] bg-brand-primary" />
            <span>Skontaktuj się z nami</span>
            <span className="w-8 h-[1px] bg-brand-primary" />
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl text-brand-dark font-semibold leading-tight mb-4">
            Ustalmy szczegóły Twojej wizyty
          </h2>
          <p className="font-sans text-base text-brand-dark/70 font-light">
            Masz pytania dotyczące rezerwacji pokoi, dostępności świeżego chleba lub organizowanych śniadań? Chętnie odpowiemy na każdą wiadomość i telefon.
          </p>
        </div>

        {/* Flat Contact Layout (No Cards, No Generic Icons) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Details Column: Elegant, minimalist textual list */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-12">
            <div>
              <h3 className="font-serif text-3xl sm:text-4xl text-brand-dark font-semibold mb-2">
                Gościniec pod Kłosem
              </h3>
              <p className="font-serif text-base text-brand-primary italic mb-10">
                Pokój śniadań i rzemieślnicza piekarnia na wsi
              </p>

              {/* Text-Based Minimalist List */}
              <div className="space-y-8">
                {/* Physical Location */}
                <div className="flex items-start gap-4 pb-6 border-b border-brand-secondary/35">
                  <span className="font-serif text-brand-primary font-bold text-lg select-none">•</span>
                  <div>
                    <span className="font-sans text-xs text-brand-dark/50 block font-light uppercase tracking-wider mb-1">
                      Adres Gościńca
                    </span>
                    <strong className="font-sans text-lg text-brand-dark font-semibold block">
                      Kłos 22a
                    </strong>
                    <span className="font-sans text-base text-brand-dark/80 font-light block">
                      76-004 Sianów, Polska
                    </span>
                  </div>
                </div>

                {/* Telephone */}
                <div className="flex items-start gap-4 pb-6 border-b border-brand-secondary/35">
                  <span className="font-serif text-brand-primary font-bold text-lg select-none">•</span>
                  <div>
                    <span className="font-sans text-xs text-brand-dark/50 block font-light uppercase tracking-wider mb-1">
                      Numer telefonu
                    </span>
                    <a
                      href="tel:+48509312144"
                      className="font-sans text-xl text-brand-primary font-bold hover:underline block"
                    >
                      509 312 144
                    </a>
                    <span className="font-sans text-xs text-brand-dark/60 font-light block mt-1">
                      Odpowiadamy najszybciej jak to możliwe
                    </span>
                  </div>
                </div>

                {/* Email Address */}
                <div className="flex items-start gap-4">
                  <span className="font-serif text-brand-primary font-bold text-lg select-none">•</span>
                  <div>
                    <span className="font-sans text-xs text-brand-dark/50 block font-light uppercase tracking-wider mb-1">
                      Adres E-mail
                    </span>
                    <a
                      href="mailto:ebiliczak@gmail.com"
                      className="font-sans text-lg text-brand-dark font-semibold hover:text-brand-primary transition-colors block"
                    >
                      ebiliczak@gmail.com
                    </a>
                    <span className="font-sans text-xs text-brand-dark/60 font-light block mt-1">
                      Napisz do nas bezpośrednią wiadomość
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct typographic call items */}
            <div className="pt-8 border-t border-brand-secondary/40">
              <span className="font-sans text-xs font-semibold uppercase tracking-widest text-brand-dark/70 mb-4 block">
                Bezpośrednie połączenie:
              </span>
              <div className="flex flex-wrap gap-4">
                <a
                  href="tel:+48509312144"
                  className="px-6 py-3 rounded-full bg-brand-primary text-white font-sans text-xs font-bold uppercase tracking-wider text-center hover:bg-brand-primary/95 shadow-md transition-all duration-300"
                >
                  Zadzwoń teraz
                </a>
                
                <a
                  href="mailto:ebiliczak@gmail.com"
                  className="px-6 py-3 rounded-full bg-white text-brand-dark border border-brand-secondary/40 font-sans text-xs font-bold uppercase tracking-wider text-center hover:bg-brand-bg-warm transition-all duration-300"
                >
                  Wyślij E-mail
                </a>

                <a
                  href="https://www.facebook.com/podklosem"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-full bg-[#1877F2]/10 text-[#1877F2] font-sans text-xs font-bold uppercase tracking-wider text-center hover:bg-[#1877F2]/20 transition-all duration-300"
                >
                  Facebook profil
                </a>
              </div>
            </div>
          </div>

          {/* Map Column: Simplified layout wrap */}
          <div className="lg:col-span-7 relative w-full h-[450px] lg:h-[550px] rounded-2xl overflow-hidden border border-brand-secondary/30 shadow-md">
            <div className="absolute inset-0 w-full h-full">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2332.661535975372!2d16.278502977194627!3d54.22147970888476!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4701d2100e592bed%3A0x1df7673938e05ffd!2zS8WCb3MgMjJhLCA3Ni0wMDQgS8WCb3M!5e0!3m2!1spl!2spl!4v1780570014202!5m2!1spl!2spl"
                className="w-full h-full border-0"
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Gościniec pod Kłosem - Mapa"
              ></iframe>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
