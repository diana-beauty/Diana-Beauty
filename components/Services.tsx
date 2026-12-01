
"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ChevronDown,
  ChevronRight,
  Eye,
  Crown,
  RefreshCw,
  Sparkles,
  Heart,
  Clock3,
  ScanFace,
  WandSparkles,
} from "lucide-react";
import FadeIn from "./FadeIn";

const bookingUrl =
  "https://www.bokadirekt.se/places/dianabeauty-52970#services";

const categories = [
  {
    title: "Nytt set fransförlängning",
    subtitle: "Framhäv dina ögon med fransar anpassade efter din stil.",
    image: "/images/lash-extensions.webp",
    imageAlt: "Fransförlängning med fylliga fransar",
    icon: Eye,
    services: [
      {
        name: "Mega volymfransar – nytt set",
        price: "1 100 kr",
        time: "125 min",
        description:
          "Flera tunna fransar appliceras på varje naturlig frans för en extra fyllig och dramatisk look.",
      },
      {
        name: "Volymfransar – nytt set",
        price: "1 000 kr",
        time: "120 min",
        description:
          "Volym, längd och en intensivare blick. Anpassas efter önskad längd, tjocklek och böjning.",
      },
      {
        name: "Mixfransar – nytt set",
        price: "900 kr",
        time: "120 min",
        description:
          "En kombination av singel- och volymfransar för en naturlig men fyllig look.",
      },
      {
        name: "Singelfransar – nytt set",
        price: "800 kr",
        time: "90 min",
        description:
          "En syntetisk frans appliceras på varje naturlig frans för ett elegant och naturligt resultat.",
      },
      {
        name: "Wispy Lashes / Wet Look – nytt set",
        price: "1 050 kr",
        time: "120 min",
        description:
          "Markerad Wispy-effekt med volym- och singelfransar.",
      },
      {
        name: "Borttagning + nytt set volymfransar",
        price: "1 100 kr",
        time: "145 min",
      },
      {
        name: "Borttagning + nytt set mixfransar",
        price: "1 000 kr",
        time: "145 min",
      },
      {
        name: "Borttagning + nytt set singelfransar",
        price: "900 kr",
        time: "130 min",
      },
      {
        name: "Borttagning + Wispy Lashes",
        price: "1 150 kr",
        time: "145 min",
      },
      {
        name: "Borttagning + Mega volymfransar",
        price: "1 200 kr",
        time: "150 min",
      },
      {
        name: "Borttagning av fransar",
        price: "250 kr",
        time: "30 min",
      },
    ],
  },
  {
    title: "Paket – Fransförlängning + Brow Lift",
    subtitle: "Kombinera vackra fransar med välformade bryn.",
    image: "/images/lash-brow-package.webp",
    imageAlt: "Fransar och välformade bryn",
    icon: Crown,
    services: [
      {
        name: "Brow Lift + volymfransar",
        price: "1 500 kr",
        time: "145 min",
      },
      {
        name: "Brow Lift + nytt set mixfransar",
        price: "1 400 kr",
        time: "145 min",
      },
      {
        name: "Brow Lift + nytt set singelfransar",
        price: "1 300 kr",
        time: "125 min",
      },
    ],
  },
  {
    title: "Påfyllning av fransförlängning",
    subtitle: "Behåll dina fransar fina och fylliga mellan behandlingarna.",
    image: "/images/lash-refill.webp",
    imageAlt: "Applicering av fransförlängning",
    icon: RefreshCw,
    services: [
      {
        name: "Påfyllning inom 3 veckor – Mega volym",
        price: "800 kr",
        time: "75 min",
        description:
          "Stor påfyllning inom 3 veckor. Om du har tappat en större mängd räknas det som ett nytt set.",
      },
      {
        name: "Quickfix – fransförlängning",
        price: "450 kr",
        time: "30 min",
        description:
          "För mindre luckor inom max 10 dagar från senaste behandlingen. Ingen rensning av gamla fransar ingår.",
      },
      {
        name: "Påfyllning inom 3 veckor – Volymfransar",
        price: "700 kr",
        time: "60 min",
        description:
          "Stor påfyllning inom 3 veckor. Om du har tappat en större mängd räknas det som ett nytt set.",
      },
      {
        name: "Påfyllning inom 3 veckor – Mixfransar",
        price: "600 kr",
        time: "60 min",
        description:
          "Påfyllning inom 3 veckor. Om du har tappat en större mängd räknas det som ett nytt set.",
      },
      {
        name: "Wispy Lashes / Wet Look – påfyllning",
        price: "650 kr",
        time: "60 min",
        description: "Påfyllning inom 3 veckor.",
      },
      {
        name: "Påfyllning inom 3 veckor – Singelfransar",
        price: "550 kr",
        time: "50 min",
        description:
          "Stor påfyllning inom 3 veckor. Om du har tappat en större mängd räknas det som ett nytt set.",
      },
    ],
  },
  {
    title: "Korean Lash Lift & Brow Lift",
    subtitle: "Lyft fram dina naturliga fransar och bryn.",
    image: "/images/korean-lash-lift.webp",
    imageAlt: "Naturligt böjda och lyfta ögonfransar",
    icon: ScanFace,
    services: [
      {
        name: "Kombobehandling Lash & Brow Lift",
        price: "1 250 kr",
        time: "80 min",
        description:
          "Brow Lift och Lash Lift inklusive keratinbehandling, trådning av bryn och fransfärg.",
      },
      {
        name: "Lash Lift borttagning / avslappning",
        price: "200 kr",
        time: "15 min",
        description:
          "Korrigering av ett tidigare Lash Lift. Böjen kan tas bort helt eller mjukas upp efter bedömning.",
      },
      {
        name: "Korean Lash Lift inkl. färg av fransar",
        price: "850 kr",
        time: "80 min",
        description:
          "Definierat lyft, vacker böj och noggrann separation. Fransfärgning och vårdande avslutning ingår.",
      },
      {
        name: "Korean Lash Lift",
        price: "800 kr",
        time: "70 min",
        description:
          "Koreanskt Lash Lift med definierat lyft, vacker böj och vårdande avslutning.",
      },
      {
        name: "Korean Lash & Brow Lift inkl. färg och mask",
        price: "1 350 kr",
        time: "90 min",
        description:
          "Lash Lift och Brow Lift med färgning, brynformning och återfuktande mask.",
      },
      {
        name: "Brow Lift inkl. keratin och trådning",
        price: "700 kr",
        time: "45 min",
        description: "Brow Lift med keratinbehandling och trådning.",
      },
      {
        name: "Brow Lift inkl. trådning och färg av bryn",
        price: "750 kr",
        time: "60 min",
        description:
          "Brow Lift med trådning, färgning och keratinbehandling.",
      },
      {
        name: "Lash Lift inkl. keratin och fransfärg",
        price: "750 kr",
        time: "60 min",
        description: "Lash Lift med keratinbehandling och fransfärg.",
      },
      {
        name: "Lash Lift inkl. keratinbehandling",
        price: "700 kr",
        time: "60 min",
        description:
          "Ger ögonfransarna en naturlig böjning och ett lyft som vanligtvis håller i 6–8 veckor.",
      },
      {
        name: "Trådning av bryn inkl. färgning av bryn/fransar",
        price: "450 kr",
        time: "45 min",
      },
    ],
  },
  {
    title: "Brow Lift",
    subtitle: "Lyft, forma och ge dina bryn en fylligare och mer välvårdad look.",
    image: "/images/brow-lift.webp",
    imageAlt: "Välformade och naturliga ögonbryn",
    icon: ScanFace,
    services: [
      {
        name: "Brow Lift inkl. keratin och trådning",
        price: "700 kr",
        time: "45 min",
        description: "Brow Lift med keratinbehandling och trådning.",
      },
      {
        name: "Brow Lift inkl. trådning och färg av bryn",
        price: "750 kr",
        time: "60 min",
        description:
          "Brow Lift med trådning, färgning och keratinbehandling.",
      },
    ],
  },
  {
    title: "Trådning & färgning",
    subtitle: "Forma och framhäv dina bryn och fransar.",
    image: "/images/brow-threading.webp",
    imageAlt: "Trådning och formning av ögonbryn",
    icon: WandSparkles,
    services: [
      {
        name: "Trådning av bryn och färgning",
        price: "400 kr",
        time: "25 min",
      },
      {
        name: "Trådning av hela ansiktet",
        price: "350 kr",
        time: "30 min",
      },
      {
        name: "Trådning av bryn",
        price: "300 kr",
        time: "30 min",
      },
      {
        name: "Färgning av fransar",
        price: "200 kr",
        time: "20 min",
      },
      {
        name: "Kombobehandling – trådning och färgning",
        price: "400 kr",
        time: "40 min",
        description:
          "Trådning av hela ansiktet inklusive färgning av fransar och bryn.",
      },
      {
        name: "Trådning överläpp",
        price: "100 kr",
        time: "10 min",
      },
    ],
  },
  {
    title: "Massage",
    subtitle: "En stund för avkoppling och återhämtning.",
    image: "/images/facial-massage.webp",
    imageAlt: "Avkopplande ansiktsmassage",
    icon: Heart,
    services: [
      {
        name: "Skalp + ansiktsmassage",
        price: "600 kr",
        time: "45 min",
        description:
          "Massage av hårbotten med händer och redskap som stimulerar blodcirkulationen och löser upp spänningar. Avslutas med en lätt ansiktsmassage med olja.",
      },
    ],
  },
];

type Service = {
  name: string;
  price: string;
  time: string;
  description?: string;
};

function BookingButton({
  label = "Boka din tid",
}: {
  label?: string;
}) {
  return (
    <a
      href={bookingUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group inline-flex items-center justify-center gap-2 rounded-full border border-[#C7A45B] bg-gradient-to-b from-[#302419] to-[#100D09] px-4 py-2.5 text-white shadow-[0_2px_12px_rgba(177,139,56,0.16)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#E3C77F] hover:from-[#403020] hover:to-[#191109] hover:shadow-[0_3px_18px_rgba(177,139,56,0.3)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#C7A45B] motion-reduce:transition-none"
    >
      <span className="flex flex-col items-center text-[9px] font-semibold uppercase leading-[1.35] tracking-[0.12em] sm:text-[10px]">
        <span>{label}</span>
        <span className="font-normal tracking-[0.1em]">
          via Bokadirekt
        </span>
      </span>

      <ChevronRight className="h-4 w-4 shrink-0 text-[#D8B96E] transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none" />
    </a>
  );
}

function ServiceCard({ service }: { service: Service }) {
  return (
    <article className="group flex h-full flex-col rounded-xl border border-[#D4AF37]/30 bg-white p-5 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#B18B38] hover:shadow-lg motion-reduce:transform-none motion-reduce:transition-none">
      <div className="flex-1">
        <div className="flex items-start gap-2">
          <Sparkles className="mt-1 h-5 w-5 shrink-0 text-[#B18B38] transition-transform duration-300 group-hover:rotate-12 motion-reduce:transform-none motion-reduce:transition-none" />
          <h3 className="text-base font-semibold leading-7 text-[#292521] md:text-lg">
            {service.name}
          </h3>
        </div>

        {service.description && (
          <p className="mt-3 text-sm leading-7 text-[#625B52] md:text-base">
            {service.description}
          </p>
        )}
      </div>

      <div className="mt-5 flex flex-wrap items-end justify-between gap-3 border-t border-[#E5DCCB] pt-4">
        <div>
          <p className="flex items-center gap-2 text-sm text-[#625B52]">
            <Clock3 className="h-4 w-4 shrink-0 text-[#B18B38]" />
            {service.time}
          </p>

          <div className="mt-2">
            <span className="text-lg font-bold text-[#A8873E]">
              {service.price}
            </span>
          </div>
        </div>

        <BookingButton label="Boka" />
      </div>
    </article>
  );
}

export default function Services() {
  const [openCategory, setOpenCategory] = useState<number | null>(null);

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#FAF8F3] px-4 py-12 md:px-6 md:py-16"
    >
      <div className="pointer-events-none absolute -left-40 top-40 h-80 w-80 rounded-full bg-[#E8D5B4]/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-40 bottom-20 h-96 w-96 rounded-full bg-[#E8D5B4]/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        <FadeIn>
          <div className="mb-10 text-center">
            <div className="mx-auto mb-4 h-px w-16 bg-[#B18B38]" />

            <h2 className="font-serif text-3xl leading-tight text-[#292521] md:text-5xl">
              Våra behandlingar
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-[#625B52] md:text-lg">
              Välj en kategori för att se behandlingar, priser och behandlingstider.
            </p>

            <div className="mx-auto mt-5 h-px w-16 bg-[#B18B38]" />
          </div>
        </FadeIn>

        <div className="space-y-3 md:space-y-4">
          {categories.map((category, index) => {
            const isOpen = openCategory === index;
            const CategoryIcon = category.icon;
            const panelId = `service-category-${index}`;

            return (
              <FadeIn key={category.title} distance={12} duration={500}>
                <div
                  id={index === 0 ? "lash-extensions" : undefined}
                  className="overflow-hidden rounded-2xl border border-[#D4AF37]/40 bg-gradient-to-r from-[#FFFDF9] via-[#F8F1E6] to-[#F2E6D3] shadow-[0_3px_12px_rgba(90,65,35,0.06)] transition-all duration-300 hover:border-[#B18B38]/70 hover:shadow-[0_6px_20px_rgba(90,65,35,0.10)] motion-reduce:transition-none"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() =>
                      setOpenCategory(isOpen ? null : index)
                    }
                    className="group flex w-full items-center gap-3 p-3 text-left transition-colors duration-300 hover:bg-[#F0E5D3]/50 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#A8873E] sm:gap-4 sm:p-4 md:gap-6 md:p-5 motion-reduce:transition-none"
                  >
                    <span className="relative h-[88px] w-[104px] shrink-0 overflow-hidden rounded-xl border border-[#D4AF37]/40 shadow-sm sm:h-[100px] sm:w-[150px] md:h-[110px] md:w-[250px]">
                      <Image
                        src={category.image}
                        alt={category.imageAlt}
                        fill
                        sizes="(max-width: 640px) 104px, (max-width: 768px) 150px, 250px"
                        className="object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
                      />
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="block font-serif text-base font-semibold leading-snug text-[#292521] sm:text-lg md:text-2xl">
                        {category.title}
                      </span>

                      <span className="mt-1.5 block text-xs leading-5 text-[#625B52] sm:text-sm md:text-base md:leading-6">
                        {category.subtitle}
                      </span>

                      <span className="mt-1.5 block text-[10px] font-medium uppercase tracking-[0.08em] text-[#A8873E] sm:text-xs">
                        {category.services.length} behandlingar
                      </span>
                    </span>

                    <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#C7A45B] bg-white/70 text-[#A8873E] transition-transform duration-300 group-hover:scale-105 sm:flex md:h-14 md:w-14">
                      <CategoryIcon className="h-6 w-6 md:h-7 md:w-7" />
                    </span>

                    <ChevronDown
                      aria-hidden="true"
                      className={`h-5 w-5 shrink-0 text-[#6D4821] transition-transform duration-300 ease-out motion-reduce:transition-none ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <div
                    id={panelId}
                    aria-hidden={!isOpen}
                    inert={!isOpen}
                    className={`grid transition-[grid-template-rows] duration-500 ease-in-out motion-reduce:transition-none ${
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <div className="border-t border-[#D4AF37]/30 bg-white/40 p-3 md:p-5">
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                          {category.services.map((service) => (
                            <ServiceCard
                              key={service.name}
                              service={service}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>

        <FadeIn>
          <div className="mt-10 rounded-2xl border border-[#D4AF37]/40 bg-gradient-to-r from-[#FFFDF9] to-[#F2E6D3] px-5 py-9 text-center shadow-sm transition-shadow duration-300 hover:shadow-md motion-reduce:transition-none">
            <h3 className="font-serif text-2xl text-[#292521] md:text-3xl">
              Hittar du inte det du söker?
            </h3>

            <p className="mt-4 text-base leading-7 text-[#625B52]">
              Se hela tjänsteutbudet och lediga tider på Bokadirekt.
            </p>

            <div className="mt-6 flex justify-center">
              <BookingButton label="Se alla behandlingar" />
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
