
"use client";

import { Star, Quote } from "lucide-react";
import FadeIn from "./FadeIn";

const reviews = [
  {
    name: "Emma",
    text: "Fantastiskt resultat! Diana är otroligt noggrann och professionell. Jag kommer definitivt tillbaka.",
  },
  {
    name: "Sara",
    text: "Mina fransar blev precis som jag önskade. Lugn miljö och ett perfekt bemötande.",
  },
  {
    name: "Linda",
    text: "Bästa salongen i Linköping! Jag är supernöjd med både lash lift och brow lift.",
  },
];

export default function Reviews() {
  return (
    <section
      id="reviews"
      className="min-w-0 bg-[#FAF8F3] px-5 py-16 md:px-8 md:py-20"
    >
      <div className="mx-auto max-w-6xl">

        {/* Sektionsrubrik */}
        <FadeIn distance={14} duration={600}>
          <div className="mb-12 text-center">
            <div className="flex items-center justify-center gap-3">
              <span className="h-px w-8 bg-[#B18B38]" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#96732D]">
                Kundernas ord
              </p>
              <span className="h-px w-8 bg-[#B18B38]" />
            </div>

            <h2 className="mt-4 font-serif text-3xl leading-tight text-[#292521] sm:text-4xl md:text-5xl">
              Vad våra kunder säger
            </h2>

            <div className="mx-auto mt-5 h-px w-16 bg-[#B18B38]" />

            <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-[#81786D]">
              Varje kund är viktig. Här är några ord från kunder
              som har besökt Diana Beauty.
            </p>
          </div>
        </FadeIn>

        {/* Recensionskort */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6">
          {reviews.map((review, index) => (
            <FadeIn
              key={review.name}
              distance={14}
              duration={550}
            >
              <article className="group relative flex h-full min-h-[280px] flex-col overflow-hidden rounded-2xl border border-[#D4AF37]/25 bg-white p-6 shadow-[0_4px_20px_rgba(41,37,33,0.035)] transition-all duration-300 hover:-translate-y-1 hover:border-[#B18B38]/60 hover:shadow-[0_12px_30px_rgba(41,37,33,0.07)] md:p-7 motion-reduce:transform-none motion-reduce:transition-none">

                {/* Dekorativt citattecken */}
                <div className="absolute right-6 top-5 opacity-10 transition-opacity duration-300 group-hover:opacity-20">
                  <Quote
                    className="h-10 w-10 text-[#A8873E]"
                    strokeWidth={1.2}
                  />
                </div>

                {/* Stjärnor */}
                <div
                  className="flex items-center gap-1"
                  role="img"
                  aria-label="5 av 5 stjärnor"
                >
                  {Array.from({ length: 5 }).map((_, starIndex) => (
                    <Star
                      key={starIndex}
                      className="h-4 w-4 fill-[#B18B38] text-[#B18B38]"
                      strokeWidth={1.2}
                    />
                  ))}
                </div>

                {/* Recension */}
                <p className="mt-7 flex-1 text-[15px] leading-8 text-[#625B52] md:text-base">
                  ”{review.text}”
                </p>

                {/* Kundinformation */}
                <div className="mt-7 border-t border-[#EAE2D5] pt-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D4AF37]/35 bg-[#F2EBDD] font-serif text-lg text-[#96732D]">
                      {review.name.charAt(0)}
                    </div>

                    <div>
                      <p className="font-serif text-lg text-[#292521]">
                        {review.name}
                      </p>

                      <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.14em] text-[#96732D]">
                        Kund hos Diana Beauty
                      </p>
                    </div>
                  </div>
                </div>

                {/* Diskret gulddetalj */}
                <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#B18B38] transition-all duration-500 group-hover:w-full motion-reduce:transition-none" />
              </article>
            </FadeIn>
          ))}
        </div>

      </div>
    </section>
  );
}
