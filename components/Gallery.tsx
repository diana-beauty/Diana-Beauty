
import { AtSign, ArrowUpRight } from "lucide-react";
import FadeIn from "./FadeIn";

const instagramUrl = "https://www.instagram.com/dianabeauty.db";

export default function Gallery() {
  return (
    <section
      id="gallery"
      className="relative overflow-hidden bg-[#FAF8F3] px-5 py-16 md:px-8 md:py-20"
    >
      <div className="mx-auto max-w-3xl text-center">
        <FadeIn distance={14} duration={650}>
          {/* Introduktion */}
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-[#B18B38]" />

            <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#96732D]">
              Diana Beauty
            </p>

            <span className="h-px w-8 bg-[#B18B38]" />
          </div>

          {/* Rubrik */}
          <h2 className="mt-5 font-serif text-3xl leading-tight text-[#292521] sm:text-4xl md:text-5xl">
            Skönhet med känsla
            <span className="mt-1 block text-[#A8873E]">
              för detaljer
            </span>
          </h2>

          <div className="mx-auto mt-6 h-px w-16 bg-[#B18B38]" />

          {/* Beskrivning */}
          <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-[#81786D] md:text-base">
            Varje behandling anpassas efter dina önskemål och
            förutsättningar. Vårt fokus är kvalitet, precision och
            ett resultat som framhäver din naturliga skönhet.
          </p>

          {/* Instagram */}
          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Följ Diana Beauty på Instagram"
            className="group mt-8 inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-[#B18B38] px-7 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#96732D] transition-all duration-300 hover:bg-[#B18B38] hover:text-white hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A8873E] motion-reduce:transition-none"
          >
            <AtSign className="h-4 w-4" />
            Följ Diana Beauty

            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 motion-reduce:transition-none" />
          </a>

          <p className="mt-4 text-[10px] uppercase tracking-[0.16em] text-[#A69A88]">
            @dianabeauty.db
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
