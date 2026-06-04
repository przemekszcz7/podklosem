import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Maximize2, X, ChevronLeft, ChevronRight } from "lucide-react";

interface GalleryPhoto {
  url: string;
  title: string;
  categoryLabel: string;
  description: string;
}

export default function Gallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const photos: GalleryPhoto[] = [
    {
      url: "https://i.ibb.co/kVrQGw1f/512689873-1243806997534479-2483147786700916795-n.jpg",
      title: "Ciepłe, drewniane detale",
      categoryLabel: "Pensjonat",
      description: "Nasze przytulne, wykończone naturalnym drewnem sypialnie tworzące sielski klimat."
    },
    {
      url: "https://i.ibb.co/zTfhkBpF/511371983-1243807017534477-2147446766334359302-n.jpg",
      title: "Tradycyjne polskie śniadania",
      categoryLabel: "Piekarnia & Kuchnia",
      description: "Poczęstunek przygotowywany codziennie rano z wiejskich, lokalnych produktów."
    },
    {
      url: "https://i.ibb.co/21B2kH8P/518282639-1258947076020471-4515441577559373827-n.jpg",
      title: "Aromatyczne, chrupiące bochenki",
      categoryLabel: "Piekarnia & Kuchnia",
      description: "Nasz tradycyjny rzemieślniczy chleb, wyrabiany na naturalnym zakwasie."
    },
    {
      url: "https://i.ibb.co/HfJ8nnww/539169975-17916057693164962-311540186530419075-n.jpg",
      title: "Spokój i wiejska sielanka",
      categoryLabel: "Pensjonat",
      description: "Otoczenie sprzyjające głębokiemu wyciszeniu, z dala od zgiełku miast."
    },
    {
      url: "https://i.ibb.co/zTbxbwcc/544974067-17917955664164962-2037449711983401793-n.jpg",
      title: "Nasz pokój śniadań",
      categoryLabel: "Pensjonat",
      description: "Klimatyczne, pełne rustykalnej elegancji wnętrze jadalni."
    },
    {
      url: "https://i.ibb.co/F42vK3jy/499578382-1217391026842743-7357972100257039584-n.jpg",
      title: "Domowy kącik relaksu",
      categoryLabel: "Pensjonat",
      description: "Ciepłe światło, stylowe meble i detale tworzące niepowtarzalny nastrój."
    },
    {
      url: "https://i.ibb.co/pjQSqF4T/499197743-1217391050176074-6708149681111742591-n.jpg",
      title: "Rzemiosło z pasją",
      categoryLabel: "Piekarnia & Kuchnia",
      description: "Ręczny proces formowania pieczywa przez doświadczonego piekarza."
    },
    {
      url: "https://i.ibb.co/Y4KGhTKC/500366912-1217390996842746-8430200531618108057-n.jpg",
      title: "Słodkie i wytrawne domowe specjały",
      categoryLabel: "Piekarnia & Kuchnia",
      description: "Tradycyjne drożdżówki, ciasta i rzemieślnicze przysmaki z naszej pracowni."
    }
  ];

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + photos.length) % photos.length);
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % photos.length);
    }
  };

  return (
    <section
      id="galeria"
      className="py-24 sm:py-32 bg-brand-bg-warm relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="flex justify-center items-center gap-2 text-brand-primary font-sans text-xs font-semibold uppercase tracking-widest mb-4">
            <span className="w-8 h-[1px] bg-brand-primary" />
            <span>Klimat uchwycony w kadrze</span>
            <span className="w-8 h-[1px] bg-brand-primary" />
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl text-brand-dark font-semibold leading-tight mb-4">
            Galeria Gościńca
          </h2>
          <p className="font-sans text-base text-brand-dark/70 font-light">
            Naciskasz na dowolny kadr, aby poznać jego naturalną historię i poczuć przytulne piękno naszych wnętrz.
          </p>
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {photos.map((photo, index) => (
            <motion.div
              key={photo.url}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.05 }}
              whileHover={{ y: -6, scale: 1.01 }}
              className="relative aspect-square group overflow-hidden rounded-2xl border border-brand-secondary/20 shadow-sm cursor-pointer bg-brand-dark"
              onClick={() => setLightboxIndex(index)}
            >
              {/* Image */}
              <img
                src={photo.url}
                alt={photo.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 group-hover:opacity-90"
                referrerPolicy="no-referrer"
              />

              {/* Minimal Warm Color Light Overlay instead of textual overlay */}
              <div className="absolute inset-0 bg-brand-primary/10 mix-blend-color opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              {/* Simple Zoom Overlay without text */}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-10">
                <div className="bg-white/95 backdrop-blur-sm text-brand-primary p-3 rounded-full shadow-lg scale-90 group-hover:scale-100 transition-transform duration-300">
                  <Maximize2 className="w-5 h-5" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 lightbox-backdrop flex items-center justify-center p-4"
            onClick={() => setLightboxIndex(null)}
          >
            {/* Close Button */}
            <button
              onClick={() => setLightboxIndex(null)}
              className="absolute top-6 right-6 z-55 p-3 rounded-full bg-brand-dark/60 text-white hover:bg-brand-primary hover:text-white transition-all cursor-pointer border border-white/10"
              title="Zamknij (Esc)"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Left navigation arrow */}
            <button
              onClick={handlePrev}
              className="absolute left-4 sm:left-8 z-55 p-3 rounded-full bg-brand-dark/60 text-white hover:bg-brand-primary transition-all cursor-pointer border border-white/10"
              title="Poprzednie zdjęcie"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Main content container */}
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full flex flex-col items-center justify-center"
            >
              {/* Active Image */}
              <div className="relative aspect-video max-h-[70vh] w-full bg-black/40 rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
                <img
                  src={photos[lightboxIndex].url}
                  alt={photos[lightboxIndex].title}
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Caption and index bar */}
              <div className="w-full mt-5 text-center text-white px-4">
                <span className="text-[10px] uppercase tracking-widest text-brand-secondary font-bold block mb-1.5">
                  {photos[lightboxIndex].categoryLabel} ( {lightboxIndex + 1} / {photos.length} )
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-semibold mb-2">
                  {photos[lightboxIndex].title}
                </h3>
                <p className="text-sm text-brand-bg-light/85 max-w-2xl mx-auto font-light leading-relaxed">
                  {photos[lightboxIndex].description}
                </p>
              </div>
            </motion.div>

            {/* Right navigation arrow */}
            <button
              onClick={handleNext}
              className="absolute right-4 sm:right-8 z-55 p-3 rounded-full bg-brand-dark/60 text-white hover:bg-brand-primary transition-all cursor-pointer border border-white/10"
              title="Następne zdjęcie"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
