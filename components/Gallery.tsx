
import Image from "next/image";
import { AtSign, ArrowUpRight } from "lucide-react";
import FadeIn from "./FadeIn";

const instagramUrl = "https://www.instagram.com/dianabeauty.db";

const galleryImages = [
  { src: "/images/gallery1.jpg", alt: "Diana Beauty – behandlingsresultat 1" },
  { src: "/images/gallery2.jpg", alt: "Diana Beauty – behandlingsresultat 2" },
  { src: "/images/gallery3.jpg", alt: "Diana Beauty – behandlingsresultat 3" },
  { src: "/images/gallery4.jpg", alt: "Diana Beauty – behandlingsresultat 4" },
  { src: "/images/gallery5.jpg", alt: "Diana Beauty – behandlingsresultat 5" },
  { src: "/images/gallery6.jpg", alt: "Diana Beauty – behandlingsresultat 6" },
];

export default function Gallery() {
  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="relative overflow-hidden bg-[#FAF8F3] px-5 py-16 md:px-8 md:py-20"
    >
      <div className="mx-auto max-w-6xl">
        <FadeIn distance={14} duration={650}>
          <div className="mx-auto max-w-3xl text-center">
            <div className="flex items-center justify-center gap-3">
              <span className="h-px w-8 bg-[#B18B38]" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#96732D]">
                Diana Beauty
              </p>
              <span className="h-px w-8 bg-[#B18B38]" />
            </div>

            <h2
              id="gallery-heading"
              className="mt-5 font-serif text-3xl leading-tight text-[#292521] sm:text-4xl md:text-5xl"
            >
              Skönhet med känsla
              <span className="mt-1 block text-[#A8873E]">
                för detaljer
              </span>
            </h2>

            <div className="mx-auto mt-6 h-px w-16 bg-[#B18B38]" />

            <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-[#81786D] md:text-base">
              Varje behandling anpassas efter dina önskemål och
              förutsättningar. Vårt fokus är kvalitet, precision och
              ett resultat som framhäver din naturliga skönhet.
            </p>
          </div>
        </FadeIn>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5">
          {galleryImages.map((image, index) => (
            <FadeIn
              key={image.src}
              distance={18}
              duration={650}
              delay={index * 70}
            >
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Se fler bilder från Diana Beauty på Instagram, bild ${index + 1}`}
                className="group relative block aspect-[4/5] overflow-hidden rounded-xl border border-[#B18B38]/20 bg-[#E9E1D4] shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-xl motion-reduce:transition-none"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 33vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#21120C]/35 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/60 bg-black/20 text-white opacity-0 backdrop-blur-sm transition-all duration-500 group-hover:opacity-100">
                  <ArrowUpRight className="h-5 w-5" />
                </div>
              </a>
            </FadeIn>
          ))}
        </div>

        <FadeIn distance={14} duration={650}>
          <div className="mt-12 text-center">
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Följ Diana Beauty på Instagram"
              className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-[#B18B38] px-7 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#96732D] transition-all duration-300 hover:bg-[#B18B38] hover:text-white hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A8873E] motion-reduce:transition-none"
            >
              <AtSign className="h-4 w-4" />
              Följ Diana Beauty
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 motion-reduce:transition-none" />
            </a>

            <p className="mt-4 text-[10px] uppercase tracking-[0.16em] text-[#A69A88]">
              @dianabeauty.db
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
