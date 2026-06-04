export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer 
      className="bg-brand-primary text-white pt-16 pb-8 border-t border-brand-primary/20 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-white/10 items-start">
          
          {/* Col 1: Brand & Description */}
          <div className="md:col-span-5 space-y-6">
            <div className="flex items-center gap-3">
              <img
                src="https://i.ibb.co/1fNYmzxZ/304994354-576658167582702-5082972715557152567-n.png"
                alt="Gościniec pod Kłosem Logo"
                className="h-10 w-10 rounded-full object-cover border border-white/20"
                referrerPolicy="no-referrer"
              />
              <div>
                <h4 className="font-serif font-bold text-xl leading-tight">
                  Gościniec pod Kłosem
                </h4>
                <p className="font-sans text-[10px] tracking-widest text-brand-secondary uppercase">
                  Pensjonat i Piekarnia Rzemieślnicza
                </p>
              </div>
            </div>
            
            <p className="font-sans text-sm text-white/80 font-light leading-relaxed max-w-sm">
              Sielski pensjonat na pomorskiej wsi połączony z domową piekarnią rzemieślniczą premium. Domowa gościnność, świeże wypieki i spokój blisko morza.
            </p>

            {/* Flat Social media link */}
            <div className="flex gap-3">
              <a
                href="https://www.facebook.com/podklosem"
                target="_blank"
                rel="noopener noreferrer"
                className="font-sans text-xs uppercase tracking-widest text-brand-secondary hover:text-white transition-colors py-1.5"
                aria-label="Odwiedź nas na Facebooku"
              >
                Odwiedź nasz Facebook →
              </a>
            </div>
          </div>

          {/* Col 2: Navigation shortcuts */}
          <div className="md:col-span-3 space-y-6">
            <h5 className="font-serif font-semibold text-lg text-brand-secondary">
              Na skróty
            </h5>
            <ul className="space-y-3 font-sans text-sm text-white/85 font-light">
              <li>
                <a href="#start" className="hover:text-brand-secondary transition-colors">Start</a>
              </li>
              <li>
                <a href="#o-nas" className="hover:text-brand-secondary transition-colors">O nas</a>
              </li>
              <li>
                <a href="#galeria" className="hover:text-brand-secondary transition-colors">Galeria zdjęć</a>
              </li>
              <li>
                <a href="#pokoj-sniadan" className="hover:text-brand-secondary transition-colors">Pokój śniadań</a>
              </li>
              <li>
                <a href="#opinie" className="hover:text-brand-secondary transition-colors">Opinie Gości</a>
              </li>
              <li>
                <a href="#kontakt" className="hover:text-brand-secondary transition-colors">Kontakt i mapa</a>
              </li>
            </ul>
          </div>

          {/* Col 3: Direct Address & Contact */}
          <div className="md:col-span-4 space-y-6">
            <h5 className="font-serif font-semibold text-lg text-brand-secondary">
              Dane kontaktowe
            </h5>
            <address className="space-y-4 not-italic font-sans text-sm text-white/85 font-light">
              <div className="flex gap-1.5 flex-col">
                <span className="text-[10px] text-brand-secondary/80 uppercase tracking-widest font-semibold">Adres:</span>
                <span>Kłos 22a, 76-004 Sianów</span>
              </div>
              
              <div className="flex gap-1.5 flex-col">
                <span className="text-[10px] text-brand-secondary/80 uppercase tracking-widest font-semibold">Telefon:</span>
                <a href="tel:+48509312144" className="hover:text-brand-secondary transition-colors text-base font-medium">
                  509 312 144
                </a>
              </div>

              <div className="flex gap-1.5 flex-col">
                <span className="text-[10px] text-brand-secondary/80 uppercase tracking-widest font-semibold">E-mail:</span>
                <a href="mailto:ebiliczak@gmail.com" className="hover:text-brand-secondary transition-colors">
                  ebiliczak@gmail.com
                </a>
              </div>
            </address>
          </div>

        </div>

        {/* Outer bottom copyright and to Top Arrow */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-sans text-xs text-white/60 font-light text-center sm:text-left">
            &copy; {new Date().getFullYear()} Gościniec pod Kłosem. Wszelkie prawa zastrzeżone. Strona stworzona z sercem do tradycji.
          </p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 p-2 px-5 rounded-full bg-white/5 hover:bg-white text-white hover:text-brand-primary font-sans text-xs font-semibold tracking-wider transition-all duration-300 border border-white/10 shadow-sm cursor-pointer"
            title="Przewiń na górę strony"
          >
            <span>Przewiń do góry ↑</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
