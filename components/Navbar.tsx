
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Menu, X, ChevronRight } from "lucide-react";

const links = [
  { title: "Hem", href: "#hero" },
  { title: "Om Diana", href: "#about" },
  { title: "Behandlingar", href: "#services" },
  { title: "Galleri", href: "#gallery" },
  { title: "Omdömen", href: "#reviews" },
  { title: "Kontakt", href: "#contact" },
];

const bookingUrl =
  "https://www.bokadirekt.se/places/dianabeauty-52970";

function BrandLogo() {
  return (
    <Image
      src="/images/diana-beauty-new-logo.webp"
      alt="Diana Beauty"
      width={1254}
      height={1254}
      priority
      sizes="(max-width: 640px) 76px, (max-width: 1024px) 84px, 96px"
      className="h-[76px] w-[76px] object-contain sm:h-[84px] sm:w-[84px] lg:h-[96px] lg:w-[96px]"
    />
  );
}

function BookingButton({ mobile = false }: { mobile?: boolean }) {
  return (
    <a
      href={bookingUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex items-center justify-center gap-3 rounded-full border border-[#C7A45B] bg-gradient-to-b from-[#302419] to-[#100D09] text-white shadow-[0_2px_12px_rgba(177,139,56,0.18)] transition-all duration-300 hover:border-[#E3C77F] hover:from-[#403020] hover:to-[#191109] hover:shadow-[0_3px_18px_rgba(177,139,56,0.3)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C7A45B] motion-reduce:transition-none ${
        mobile ? "w-full px-5 py-3.5" : "px-5 py-2.5"
      }`}
    >
      <span className="flex flex-col items-center text-[10px] font-semibold uppercase leading-[1.35] tracking-[0.13em] sm:text-[11px]">
        <span>Boka din tid</span>
        <span className="font-normal tracking-[0.12em]">
          via Bokadirekt
        </span>
      </span>

      <ChevronRight className="h-5 w-5 shrink-0 text-[#D8B96E] transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none" />
    </a>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const isScrolled = window.scrollY > 30;
      setScrolled((current) =>
        current === isScrolled ? current : isScrolled
      );
    };

    const onResize = () => {
      if (window.innerWidth >= 1024) {
        setMenuOpen(false);
      }
    };

    onScroll();

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <header
      className={`sticky top-0 z-40 w-full border-b border-[#D4AF37]/30 transition-all duration-300 motion-reduce:transition-none ${
        scrolled
          ? "bg-[#F2EBDD]/95 shadow-md backdrop-blur-xl"
          : "bg-[#FAF8F3]"
      }`}
    >
      <nav
        aria-label="Huvudmeny"
        className="mx-auto flex h-[84px] w-full items-center justify-between gap-3 px-4 transition-all duration-300 sm:h-[92px] lg:h-[104px] lg:px-8"
      >
        <a
          href="#hero"
          aria-label="Diana Beauty – startsida"
          className="flex h-full shrink-0 items-center rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A8873E]"
          onClick={() => setMenuOpen(false)}
        >
          <BrandLogo />
        </a>

        <ul className="hidden items-center gap-5 text-[12px] font-semibold uppercase tracking-[0.10em] text-[#292521] lg:flex xl:gap-7 xl:text-[13px]">
          {links.map((link) => (
            <li key={link.title}>
              <a
                href={link.href}
                className="group relative inline-flex py-3 transition-colors duration-300 hover:text-[#A8873E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A8873E]"
              >
                {link.title}
                <span className="absolute bottom-1 left-0 h-px w-0 bg-[#B18B38] transition-all duration-300 group-hover:w-full group-focus-visible:w-full motion-reduce:transition-none" />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex shrink-0 items-center gap-3">
          <div className="hidden md:block">
            <BookingButton />
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((current) => !current)}
            className="flex h-11 w-11 items-center justify-center rounded-full text-[#292521] transition-colors duration-300 hover:bg-[#D4AF37]/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A8873E] lg:hidden motion-reduce:transition-none"
            aria-label={menuOpen ? "Stäng meny" : "Öppna meny"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            {menuOpen ? (
              <X size={25} strokeWidth={1.7} />
            ) : (
              <Menu size={25} strokeWidth={1.7} />
            )}
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
        className={`overflow-hidden border-t border-[#D4AF37]/25 bg-[#F2EBDD] transition-[max-height,opacity] duration-300 ease-in-out lg:hidden motion-reduce:transition-none ${
          menuOpen
            ? "max-h-[600px] opacity-100"
            : "max-h-0 opacity-0"
        }`}
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-5">
          {links.map((link) => (
            <a
              key={link.title}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="group flex items-center justify-between rounded-lg px-4 py-3 text-base font-medium text-[#292521] transition-colors duration-200 hover:bg-[#D4AF37]/15 hover:text-[#96732D] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#A8873E] motion-reduce:transition-none"
            >
              {link.title}
              <ChevronRight className="h-4 w-4 text-[#B18B38] opacity-0 transition-all duration-200 group-hover:translate-x-1 group-hover:opacity-100 motion-reduce:transition-none" />
            </a>
          ))}

          <div className="mt-4">
            <BookingButton mobile />
          </div>
        </div>
      </div>
    </header>
  );
}
