import { Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CONTACT_EMAIL, CONTACT_PHONE_TEL } from "@/lib/contact";

const CTASection = () => {
  return (
    <section id="kontakt" className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          {/* Headline */}
          <h2 className="font-script text-3xl md:text-4xl lg:text-5xl text-primary mb-8 md:mb-12 px-2">
            Vereinbare gleich einen Termin!
          </h2>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-4">
            <Button
              asChild
              size="lg"
              className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground px-6 md:px-8 py-5 md:py-6 text-sm md:text-base"
            >
              <a href={`tel:${CONTACT_PHONE_TEL}`}>
                <Phone size={16} className="mr-2 md:w-[18px] md:h-[18px]" />
                Anrufen
              </a>
            </Button>

            <Button
              asChild
              variant="outline"
              size="lg"
              className="w-full sm:w-auto border-primary text-primary hover:bg-primary/10 px-6 md:px-8 py-5 md:py-6 text-sm md:text-base"
            >
              <a href={`mailto:${CONTACT_EMAIL}`}>
                <Mail size={16} className="mr-2 md:w-[18px] md:h-[18px]" />
                E-Mail schreiben
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
