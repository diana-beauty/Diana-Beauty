
"use client";

import {
  CalendarDays,
  ArrowRight,
  Sparkles,
  Clock,
  CheckCircle2,
} from "lucide-react";

const bookingUrl =
  "https://www.bokadirekt.se/places/dianabeauty-52970#services";

const categories = [
  {
    title: "Nytt set fransförlängning",
    description: "Singel, mix, volym, mega volym och wispy.",
  },
  {
    title: "Påfyllning",
    description: "Påfyllning och Quickfix.",
  },
  {
    title: "Lash Lift & Brow Lift",
    description: "Lyft, färgning och keratinbehandlingar.",
  },
  {
    title: "Paketbehandlingar",
    description: "Kombinera fransförlängning och Brow Lift.",
  },
  {
    title: "Trådning & färgning",
    description: "Forma och framhäv bryn och fransar.",
  },
  {
    title: "Massage",
    description: "Skalp- och ansiktsmassage.",
  },
];

export default function BookingPanel() {
  return (
    <section
      id="booking"
      aria-labelledby="booking-heading"
      className="w-full rounded-2xl border border-[#D4AF37]/25 bg-gradient-to-b from-[#111111] to-[#080808] p-4 text-[#F5F0E6] shadow-[0_8px_30px_rgba(0,0,0,0.3)] sm:p-5"
    >
      {/* Rubrik */}
      <div className="mb-6 text-center">
        <div className="mb-3 flex items-center justify-center gap-2">
          <span className="h-px w-7 bg-[#B18B38]" />
          <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#D4AF37]">
            Diana Beauty
          </p>
          <span className="h-px w-7 bg-[#B18B38]" />
        </div>

        <h2
          id="booking-heading"
          className="font-serif text-2xl font-medium leading-tight text-white"
        >
          Boka din behandling
        </h2>

        <p className="mx-auto mt-3 max-w-xs text-xs leading-6 text-gray-400">
          Hitta behandlingen som passar dig och boka din tid enkelt online.
        </p>
      </div>

      {/* Bokningssteg */}
      <div className="mb-5 grid grid-cols-3 gap-2">
        <div className="rounded-xl border border-[#D4AF37]/20 bg-white/[0.035] p-3 text-center transition-colors duration-300 hover:border-[#D4AF37]/50 motion-reduce:transition-none">
          <Sparkles
            className="mx-auto h-5 w-5 text-[#D4AF37]"
            strokeWidth={1.5}
          />
          <p className="mt-2 text-[10px] font-medium text-gray-200">
            Behandling
          </p>
        </div>

        <div className="rounded-xl border border-[#D4AF37]/20 bg-white/[0.035] p-3 text-center transition-colors duration-300 hover:border-[#D4AF37]/50 motion-reduce:transition-none">
          <CalendarDays
            className="mx-auto h-5 w-5 text-[#D4AF37]"
            strokeWidth={1.5}
          />
          <p className="mt-2 text-[10px] font-medium text-gray-200">
            Datum & tid
          </p>
        </div>

        <div className="rounded-xl border border-[#D4AF37]/20 bg-white/[0.035] p-3 text-center transition-colors duration-300 hover:border-[#D4AF37]/50 motion-reduce:transition-none">
          <CheckCircle2
            className="mx-auto h-5 w-5 text-[#D4AF37]"
            strokeWidth={1.5}
          />
          <p className="mt-2 text-[10px] font-medium text-gray-200">
            Bekräftelse
          </p>
        </div>
      </div>

      {/* Behandlingskategorier */}
      <div className="rounded-xl border border-[#D4AF37]/25 bg-[#101010] p-3 sm:p-4">
        <div className="mb-4 flex items-center gap-2">
          <span className="h-5 w-[2px] bg-[#B18B38]" />
          <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-white">
            Våra behandlingar
          </h3>
        </div>

        <div className="space-y-2">
          {categories.map((category) => (
            <div
              key={category.title}
              className="group rounded-lg border border-white/[0.06] bg-white/[0.025] p-3 transition-all duration-300 hover:border-[#D4AF37]/35 hover:bg-[#B18B38]/[0.06] motion-reduce:transition-none"
            >
              <div className="flex items-center gap-2">
                <Sparkles
                  className="h-3.5 w-3.5 shrink-0 text-[#B18B38] transition-transform duration-300 group-hover:rotate-12 motion-reduce:transition-none"
                  strokeWidth={1.6}
                />

                <p className="text-xs font-semibold leading-5 text-gray-100">
                  {category.title}
                </p>
              </div>

              <p className="ml-[22px] mt-1 text-[11px] leading-5 text-gray-400">
                {category.description}
              </p>
            </div>
          ))}
        </div>

        {/* Information */}
        <div className="mt-4 rounded-lg border border-[#D4AF37]/20 bg-[#242016]/60 p-3">
          <div className="flex items-center gap-2">
            <Clock
              className="h-4 w-4 shrink-0 text-[#D4AF37]"
              strokeWidth={1.5}
            />

            <p className="text-xs font-semibold text-white">
              Boka när det passar dig
            </p>
          </div>

          <p className="mt-2 text-[11px] leading-5 text-gray-300">
            Se aktuella priser, behandlingstider och lediga tider
            direkt i bokningssystemet.
          </p>
        </div>

        {/* Bokningsknapp */}
        <a
          href={bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Boka din behandling hos Diana Beauty via Bokadirekt"
          className="group mt-5 flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#B18B38] px-5 py-3 text-xs font-bold uppercase tracking-[0.12em] text-white shadow-[0_4px_15px_rgba(177,139,56,0.15)] transition-all duration-300 hover:bg-[#D4AF37] hover:shadow-[0_6px_22px_rgba(177,139,56,0.25)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37] motion-reduce:transition-none"
        >
          Boka din tid

          <ArrowRight
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
            strokeWidth={2}
          />
        </a>

        <p className="mt-3 text-center text-[10px] tracking-wide text-gray-500">
          Bokningen hanteras säkert via Bokadirekt.
        </p>
      </div>

      {/* Dekorativ avslutning */}
      <div className="mt-5 flex items-center justify-center gap-3">
        <span className="h-px w-8 bg-[#D4AF37]/30" />
        <Sparkles className="h-3 w-3 text-[#B18B38]" />
        <span className="h-px w-8 bg-[#D4AF37]/30" />
      </div>
    </section>
  );
}
