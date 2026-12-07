
"use client";

import type { LucideIcon } from "lucide-react";
import {
  Phone,
  Mail,
  AtSign,
  MapPin,
  Clock,
  CalendarDays,
  ChevronRight,
} from "lucide-react";
import FadeIn from "./FadeIn";

type ContactItem = {
  icon: LucideIcon;
  label: string;
  value: string;
  href: string;
  external?: boolean;
};

const contactItems: ContactItem[] = [
  {
    icon: Phone,
    label: "Telefon",
    value: "070-047 52 04",
    href: "tel:+46700475204",
  },
  {
    icon: Mail,
    label: "E-post",
    value: "dianabeauty.db@gmail.com",
    href: "mailto:dianabeauty.db@gmail.com",
  },
  {
    icon: AtSign,
    label: "Instagram",
    value: "@dianabeauty.db",
    href: "https://www.instagram.com/dianabeauty.db",
    external: true,
  },
];

const bookingUrl =
  "https://www.bokadirekt.se/places/dianabeauty-52970";

const addressUrl =
  "https://www.google.com/maps/search/?api=1&query=Engelbrektsgatan+11%2C+582+21+Link%C3%B6ping";

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="h-full min-w-0 bg-[#FAF8F3] px-4 py-8 md:px-6 md:py-10"
    >
      <div className="min-w-0">
        <FadeIn distance={12} duration={600}>
          <div>
            <div className="flex items-center gap-2">
              <span className="h-px w-6 bg-[#B18B38]" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#96732D]">
                Kontakt
              </p>
            </div>

            <h2
              id="contact-heading"
              className="mt-3 font-serif text-2xl text-[#292521] md:text-3xl"
            >
              Kontakta oss
            </h2>

            <div className="mt-3 h-px w-10 bg-[#B18B38]" />

            <p className="mt-4 text-xs leading-6 text-[#625B52] md:text-sm">
              Har du frågor om våra behandlingar?
              Välkommen att kontakta Diana Beauty.
            </p>
          </div>
        </FadeIn>

        <div className="mt-8 space-y-6">
          {contactItems.map((item) => {
            const Icon = item.icon;

            return (
              <FadeIn key={item.label} distance={10} duration={450}>
                <div className="group flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D4AF37]/30 bg-[#B18B38]/5 transition-colors duration-300 group-hover:bg-[#B18B38]/15 motion-reduce:transition-none">
                    <Icon
                      aria-hidden="true"
                      className="h-4 w-4 text-[#A8873E]"
                      strokeWidth={1.6}
                    />
                  </span>

                  <div className="min-w-0">
                    <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#96732D]">
                      {item.label}
                    </p>

                    <a
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={
                        item.external
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="break-all text-xs leading-6 text-[#292521] transition-colors duration-200 hover:text-[#A8873E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A8873E] md:text-sm motion-reduce:transition-none"
                    >
                      {item.value}
                    </a>
                  </div>
                </div>
              </FadeIn>
            );
          })}

          <FadeIn distance={10} duration={450}>
            <div className="group flex items-start gap-3">
              <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D4AF37]/30 bg-[#B18B38]/5 transition-colors duration-300 group-hover:bg-[#B18B38]/15 motion-reduce:transition-none">
                <MapPin
                  aria-hidden="true"
                  className="h-4 w-4 text-[#A8873E]"
                  strokeWidth={1.6}
                />
              </span>

              <div className="min-w-0">
                <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#96732D]">
                  Besöksadress
                </p>

                <a
                  href={addressUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs leading-6 text-[#292521] transition-colors duration-200 hover:text-[#A8873E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A8873E] md:text-sm motion-reduce:transition-none"
                >
                  Engelbrektsgatan 11
                  <br />
                  582 21 Linköping
                </a>
              </div>
            </div>
          </FadeIn>

          <FadeIn distance={10} duration={450}>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D4AF37]/30 bg-[#B18B38]/5">
                <Clock
                  aria-hidden="true"
                  className="h-4 w-4 text-[#A8873E]"
                  strokeWidth={1.6}
                />
              </span>

              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#96732D]">
                  Öppettider
                </p>
                <p className="text-xs leading-6 text-[#292521] md:text-sm">
                  Enligt bokning
                </p>
              </div>
            </div>
          </FadeIn>
        </div>

        <FadeIn distance={10} duration={500}>
          <a
            href={bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-8 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-[#B18B38] px-4 py-3 text-xs font-bold uppercase tracking-[0.12em] text-white shadow-sm transition-all duration-300 hover:bg-[#96732D] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A8873E] motion-reduce:transition-none"
          >
            <CalendarDays className="h-4 w-4" />
            Boka en tid
            <ChevronRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none" />
          </a>
        </FadeIn>

        <p className="mt-3 text-center text-[10px] tracking-wide text-[#81786D]">
          Välkommen till Diana Beauty
        </p>
      </div>
    </section>
  );
}
