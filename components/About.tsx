
"use client";

import { Check, ChevronRight } from "lucide-react";
import FadeIn from "./FadeIn";

const features = [
  "Certifierad fransstylist sedan 2018",
  "Behandlingar anpassade efter dig",
  "Noggrannhet och kvalitetsprodukter",
  "Personligt bemötande och omtanke",
];

const bookingUrl =
  "https://www.bokadirekt.se/places/dianabeauty-52970";

export default function About() {
  return (
    <section
      id="about"
      className="w-full overflow-hidden bg-[#FAF8F3] px-5 py-20 md:px-8 md:py-24"
    >
      <div className="mx-auto w-full max-w-4xl">
        <FadeIn distance={20} duration={800}>
          <div className="mx-auto w-full min-w-0">
            {/* Erfarenhetsmärke */}
            <div className="mb-8 flex justify-center">
              <div className="flex h-24 w-24 items-center justify-center rounded-full border border-[#D4AF37]/60 bg-white shadow-sm">
                <div className="text-center">
                  <span className="block font-serif text-2xl text-[#A8873E]">
                    2018
                  </span>
                  <span className="text-[8px] uppercase tracking-[0.16em] text-[#81786D]">
                    Sedan
                  </span>
                </div>
              </div>
            </div>

            {/* Presentation */}
            <div className="mx-auto max-w-3xl">
              <div className="flex items-center justify-center gap-3">
                <span className="h-px w-9 bg-[#B18B38]" />
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#96732D]">
                  Personlig omtanke
                </p>
                <span className="h-px w-9 bg-[#B18B38]" />
              </div>

              <h2 className="mt-5 text-center font-serif text-3xl leading-tight text-[#292521] sm:text-4xl md:text-5xl">
                Skönhet med omtanke
                <span className="block text-[#A8873E]">
                  och precision
                </span>
              </h2>

              <div className="mx-auto mt-6 h-px w-16 bg-[#B18B38]" />

              <p className="mt-7 text-center text-[15px] leading-8 text-[#625B52] md:text-base md:leading-9">
                Jag heter Diana och har varit certifierad
                fransstylist sedan 2018. För mig handlar varje
                behandling om mer än bara ett vackert resultat.
                Jag vill att du ska känna dig trygg, uppskattad
                och väl omhändertagen. Med noggrannhet och ett
                personligt bemötande anpassar jag varje behandling
                efter dina önskemål och din naturliga skönhet.
              </p>

              {/* Fördelar */}
              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {features.map((feature) => (
                  <div
                    key={feature}
                    className="flex min-w-0 items-start gap-3"
                  >
                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#D4AF37]/35 bg-[#B18B38]/10">
                      <Check className="h-4 w-4 text-[#A8873E]" />
                    </span>

                    <span className="text-sm leading-7 text-[#625B52] md:text-[15px]">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

              {/* Signatur */}
              <div className="mt-9 text-center">
                <p className="font-serif text-3xl italic text-[#A8873E]">
                  Diana
                </p>
                <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.2em] text-[#81786D]">
                  Diana Beauty
                </p>
              </div>

              {/* Bokningsknapp */}
              <div className="mt-8 flex justify-center">
                <a
                  href={bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-3 rounded-full border border-[#C7A45B] bg-gradient-to-b from-[#302419] to-[#100D09] px-7 py-3.5 text-white shadow-[0_2px_12px_rgba(177,139,56,0.16)] transition-all duration-300 hover:border-[#E3C77F] hover:from-[#403020] hover:to-[#191109] hover:shadow-[0_3px_18px_rgba(177,139,56,0.3)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C7A45B] motion-reduce:transition-none"
                >
                  <span className="flex flex-col items-center text-[10px] font-semibold uppercase leading-[1.35] tracking-[0.13em]">
                    <span>Boka behandling</span>
                    <span className="font-normal tracking-[0.12em]">
                      via Bokadirekt
                    </span>
                  </span>

                  <ChevronRight className="h-5 w-5 text-[#D8B96E] transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none" />
                </a>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
