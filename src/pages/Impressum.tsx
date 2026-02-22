import { Link } from "react-router-dom";
import backgroundTexture from "@/assets/background-texture.jpg";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_TEL,
  CONTACT_PHONE_DISPLAY,
  ADDRESS_STREET,
  ADDRESS_ZIP,
  ADDRESS_CITY,
  TAX_NUMBER,
} from "@/lib/contact";

const Impressum = () => {
  return (
    <div className="relative min-h-screen">
      <div
        className="fixed inset-0 bg-cover bg-center bg-no-repeat -z-20"
        style={{ backgroundImage: `url(${backgroundTexture})` }}
      />
      <div className="fixed inset-0 bg-cream/80 -z-10" />

      <div className="container mx-auto px-4 py-16 max-w-2xl">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-10"
        >
          ← Zurück zur Startseite
        </Link>

        <h1 className="font-script text-4xl md:text-5xl text-primary mb-8">Impressum</h1>

        <div className="space-y-8 text-foreground/80 text-sm md:text-base leading-relaxed">

          <section>
            <h2 className="text-base font-semibold text-foreground mb-2">
              Angaben gemäß § 5 DDG
            </h2>
            <p>Sabine Holland</p>
            <p>{ADDRESS_STREET}</p>
            <p>{ADDRESS_ZIP} {ADDRESS_CITY}</p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-foreground mb-2">Kontakt</h2>
            <p>
              Telefon:{" "}
              <a href={`tel:${CONTACT_PHONE_TEL}`} className="hover:text-primary transition-colors">
                {CONTACT_PHONE_DISPLAY}
              </a>
            </p>
            <p>
              E-Mail:{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="hover:text-primary transition-colors"
              >
                {CONTACT_EMAIL}
              </a>
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-foreground mb-2">Steuerliche Angaben</h2>
            <p>Steuernummer: {TAX_NUMBER}</p>
            <p className="mt-1">
              Gemäß § 19 UStG wird keine Umsatzsteuer berechnet (Kleinunternehmerregelung).
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-foreground mb-2">Berufsbezeichnung</h2>
            <p>Life Coach &amp; Kinesiologin</p>
            <p>Tätigkeitsbereich: Kinesiologie, Energiearbeit, Coaching</p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-foreground mb-2">
              Inhaltlich Verantwortliche gemäß § 18 Abs. 2 MStV
            </h2>
            <p>Sabine Holland (Anschrift wie oben)</p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-foreground mb-2">Haftungsausschluss</h2>
            <p>
              Die Inhalte dieser Website wurden mit größtmöglicher Sorgfalt erstellt. Für die
              Richtigkeit, Vollständigkeit und Aktualität der Inhalte kann jedoch keine Gewähr
              übernommen werden. Die angebotenen Leistungen ersetzen keine medizinische oder
              therapeutische Behandlung.
            </p>
          </section>

        </div>
      </div>
    </div>
  );
};

export default Impressum;
