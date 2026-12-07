
import Image from "next/image";
import {
  CalendarDays,
  ChevronRight,
} from "lucide-react";
import FadeIn from "./FadeIn";

const bookingUrl =
  "https://www.bokadirekt.se/places/dianabeauty-52970";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative isolate flex min-h-[600px] items-center overflow-hidden bg-[#21120C] text-white md:min-h-[640px] lg:min-h-[660px]"
    >
      <div className="absolute inset-0 -z-30">
        <Image
          src="/images/hero-premium.webp"
          alt="Diana Beauty – naturlig skönhet och elegans"
          fill
          priority
          sizes="(min-width: 1536px) calc(100vw - 360px), 100vw"
          className="object-cover object-[55%_35%]"
        />
      </div>

      <div className="absolute inset-0 -z-20 bg-gradient-to-r from-[#1B0D07]/95 via-[#28150D]/75 via-45% to-[#28150D]/15" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/10 via-transparent to-[#21120C]/40" />

      <div className="mx-auto flex w-full max-w-7xl items-center px-5 py-12 sm:px-10 md:px-14 lg:py-14">
        <FadeIn className="w-full max-w-[700px]" duration={700} distance={18}>
          <h1 className="font-serif text-[2rem] leading-[1.15] text-white sm:text-5xl md:text-[3.1rem]">
            <span className="block sm:whitespace-nowrap">
              Framhäv din skönhet
            </span>
            <span className="block sm:whitespace-nowrap">
              på ett{" "}
              <span className="italic text-[#E9BD58]">
                naturligt sätt.
              </span>
            </span>
          </h1>

          <div className="mt-5 h-[2px] w-28 rounded-full bg-[#D4AF37]" />

          <p className="mt-5 max-w-[430px] text-sm leading-7 text-white/95 sm:text-base">
            Professionella frans- och brynbehandlingar i Linköping.
          </p>

          <div className="mt-6 flex w-full max-w-[390px] flex-col gap-3">
            <a
              href={bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[52px] items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#F4D47A] to-[#C99524] px-4 text-sm font-bold text-[#21120C] shadow-lg transition hover:brightness-110 sm:gap-4 sm:px-6 sm:text-base"
            >
              <CalendarDays className="h-5 w-5 shrink-0" />
              Boka din tid online
              <ChevronRight className="h-5 w-5 shrink-0" />
            </a>

            <a
              href="#services"
              className="inline-flex min-h-[48px] items-center justify-center gap-4 rounded-full border-2 border-[#E9BD58] px-6 text-sm text-white transition hover:bg-[#D4AF37]/15 sm:text-base"
            >
              Våra behandlingar
              <ChevronRight className="h-5 w-5 text-[#E9BD58]" />
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
