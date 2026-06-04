/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Gallery from "./components/Gallery";
import BreakfastRoom from "./components/BreakfastRoom";
import Reviews from "./components/Reviews";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { NavItem } from "./types";

export default function App() {
  const [activeSection, setActiveSection] = useState<string>("start");

  const navItems: NavItem[] = [
    { label: "Start", id: "start" },
    { label: "O nas", id: "o-nas" },
    { label: "Galeria", id: "galeria" },
    { label: "Pokój śniadań", id: "pokoj-sniadan" },
    { label: "Opinie", id: "opinie" },
    { label: "Kontakt", id: "kontakt" },
  ];

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "-30% 0px -50% 0px", // triggers when section is in active view focus
      threshold: 0,
    };

    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, observerOptions);

    navItems.forEach((item) => {
      const element = document.getElementById(item.id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div className="min-h-screen bg-brand-bg-light text-brand-dark flex flex-col font-sans selection:bg-brand-primary/20 selection:text-brand-primary">
      {/* Scroll-tracked sticky navigation */}
      <Navbar navItems={navItems} activeSection={activeSection} />

      {/* Main One-Page content stream */}
      <main className="flex-grow">
        
        {/* HERO SECTION */}
        <Hero />

        {/* O NAS SECTION */}
        <About />

        {/* GALERIA SECTION (Grid with Lightbox) */}
        <Gallery />

        {/* SEKCJA SPECJALNA (Pokój śniadań) */}
        <BreakfastRoom />

        {/* OPINIE GOŚCI */}
        <Reviews />

        {/* KONTAKT & MAPA */}
        <Contact />

      </main>

      {/* FOOTER */}
      <Footer />
    </div>
  );
}
