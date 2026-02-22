import { MapPin, Phone, Mail } from "lucide-react";
import SectionDivider from "./SectionDivider";
import logoImage from "@/assets/lotus-logo.png";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_TEL,
  CONTACT_PHONE_DISPLAY,
  ADDRESS_STREET,
  ADDRESS_ZIP,
  ADDRESS_CITY,
} from "@/lib/contact";

const HeroSection = () => {
  return (
    <section
      id="start"
      className="min-h-screen flex items-center justify-center pt-16"
    >
      <div className="container mx-auto px-4 py-12 md:py-20">
        <div className="max-w-2xl mx-auto text-center">
          {/* Logo */}
          <div className="flex justify-center -mb-8 md:-mb-10">
            <img src={logoImage} alt="Sabine Holland Kinesiologie Logo" className="w-64 md:w-80 lg:w-96 h-auto object-contain" />
          </div>

          {/* Life Coach Label */}
          <p className="text-xs md:text-sm tracking-[0.25em] md:tracking-[0.3em] uppercase text-muted-foreground mb-3 md:mb-4">
            Life Coach
          </p>

          {/* Main Headline */}
          <h1 className="font-script text-5xl md:text-7xl lg:text-8xl text-primary mb-3 md:mb-4">
            Kinesiologie
          </h1>

          {/* Name */}
          <p className="font-script text-2xl md:text-3xl lg:text-4xl text-primary/80 mb-8 md:mb-12">
            Sabine Holland
          </p>

          {/* Divider */}
          <SectionDivider className="mb-8 md:mb-12" />

          {/* Contact Info */}
          <div className="space-y-3 md:space-y-4 text-foreground/80 text-sm md:text-base">
            <a
              href={`https://maps.google.com/?q=${encodeURIComponent(`${ADDRESS_STREET}, ${ADDRESS_ZIP} Hofheim`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 md:gap-3 hover:text-primary transition-colors group"
            >
              <MapPin size={16} className="text-primary flex-shrink-0 md:w-[18px] md:h-[18px]" />
              <span className="group-hover:underline">
                {ADDRESS_STREET}, {ADDRESS_ZIP} Hofheim
              </span>
            </a>

            <a
              href={`tel:${CONTACT_PHONE_TEL}`}
              className="flex items-center justify-center gap-2 md:gap-3 hover:text-primary transition-colors group"
            >
              <Phone size={16} className="text-primary flex-shrink-0 md:w-[18px] md:h-[18px]" />
              <span className="group-hover:underline">{CONTACT_PHONE_DISPLAY}</span>
            </a>

            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="flex items-center justify-center gap-2 md:gap-3 hover:text-primary transition-colors group break-all"
            >
              <Mail size={16} className="text-primary flex-shrink-0 md:w-[18px] md:h-[18px]" />
              <span className="group-hover:underline">
                {CONTACT_EMAIL}
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
