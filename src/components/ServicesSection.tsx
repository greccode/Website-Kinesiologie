import { Brain, GraduationCap, Heart, Smile, Sparkles, Wind } from "lucide-react";
import SectionDivider from "./SectionDivider";

const services = [
  {
    icon: Wind,
    title: "Stress bewältigen & abbauen",
    description: "Wirksame Techniken, um Stress zu reduzieren und dauerhaft abzubauen.",
  },
  {
    icon: Smile,
    title: "Wohlfühl-Ich finden",
    description: "Zu dir selbst finden und inneres Gleichgewicht erleben.",
  },
  {
    icon: Brain,
    title: "Konzentration stärken",
    description: "Besser fokussieren – im Alltag, Beruf und Studium.",
  },
  {
    icon: GraduationCap,
    title: "Schulische Schwierigkeiten",
    description:
      "Unterstützung beim Zuhören, Lesen, Schreiben sowie bei Stress und Unwohlsein vor Prüfungen.",
  },
  {
    icon: Heart,
    title: "Emotionale Balance",
    description: "Verarbeitung von Emotionen und Stärkung der Selbstheilungskräfte.",
  },
  {
    icon: Sparkles,
    title: "Ganzheitliche Methoden",
    description: "TFH, Brain Gym und Methoden aus der pädagogischen Kinesiologie.",
  },
];

const ServicesSection = () => {
  return (
    <section id="leistungen" className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-script text-4xl md:text-5xl lg:text-6xl text-primary text-center mb-4 md:mb-6">
            Meine Leistungen
          </h2>

          <p className="text-center text-base md:text-lg text-foreground/80 mb-10 md:mb-14">
            Ich unterstütze dich dabei –{" "}
            <strong className="text-primary">du allein gibst das Tempo vor.</strong>
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-10 md:mb-14">
            {services.map((service, index) => (
              <div
                key={index}
                className="text-center p-5 md:p-6 rounded-lg glass-overlay border border-border/30 hover:border-primary/30 transition-colors"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 md:w-14 md:h-14 rounded-full bg-primary/10 text-primary mb-4 md:mb-5">
                  <service.icon size={24} className="md:w-7 md:h-7" strokeWidth={1.5} />
                </div>
                <h3 className="font-medium text-base md:text-lg text-primary mb-2 md:mb-3 hyphens-auto">
                  {service.title}
                </h3>
                <p className="text-sm md:text-base text-foreground/75 leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center p-6 md:p-8 rounded-lg glass-overlay border border-primary/20 max-w-xs mx-auto">
            <p className="text-xl md:text-2xl font-medium text-primary mb-1">
              60,– € pro Stunde
            </p>
            <p className="text-sm md:text-base text-foreground/70">
              Sitzungsdauer: 60 – 90 Minuten
            </p>
            <p className="text-xs text-muted-foreground mt-3">
              Gemäß § 19 UStG wird keine Umsatzsteuer ausgewiesen.
            </p>
          </div>

          <p className="text-xs text-center text-muted-foreground mt-6 max-w-xl mx-auto px-4">
            Die angebotenen Leistungen ersetzen keine ärztliche oder therapeutische Behandlung
            und stellen keine Heilkunde im Sinne des Heilpraktikergesetzes dar.
          </p>

          <SectionDivider className="mt-10 md:mt-14" />
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
