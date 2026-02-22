import { Link } from "react-router-dom";
import backgroundTexture from "@/assets/background-texture.jpg";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_TEL,
  CONTACT_PHONE_DISPLAY,
  ADDRESS_STREET,
  ADDRESS_ZIP,
  ADDRESS_CITY,
} from "@/lib/contact";

const Datenschutz = () => {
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

        <h1 className="font-script text-4xl md:text-5xl text-primary mb-8">
          Datenschutzerklärung
        </h1>

        <div className="space-y-8 text-foreground/80 text-sm md:text-base leading-relaxed">

          <section>
            <h2 className="text-base font-semibold text-foreground mb-2">1. Verantwortlicher</h2>
            <p>Verantwortlich für die Datenverarbeitung auf dieser Website ist:</p>
            <p className="mt-2">
              Sabine Holland<br />
              {ADDRESS_STREET}<br />
              {ADDRESS_ZIP} {ADDRESS_CITY}<br />
              Telefon:{" "}
              <a href={`tel:${CONTACT_PHONE_TEL}`} className="hover:text-primary transition-colors">
                {CONTACT_PHONE_DISPLAY}
              </a>
              <br />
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
            <h2 className="text-base font-semibold text-foreground mb-2">
              2. Allgemeines zur Datenverarbeitung
            </h2>
            <p>
              Diese Website erhebt und verarbeitet personenbezogene Daten nur im technisch
              notwendigen Umfang. Es werden keine Cookies gesetzt, kein Tracking durchgeführt
              und keine Analyse-Werkzeuge eingesetzt.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-foreground mb-2">
              3. Hosting &amp; Server-Logdateien
            </h2>
            <p>
              Diese Website wird bei <strong>1&amp;1 IONOS SE</strong> gehostet:
            </p>
            <p className="mt-2">
              1&amp;1 IONOS SE<br />
              Elgendorfer Str. 57<br />
              56410 Montabaur<br />
              Deutschland
            </p>
            <p className="mt-3">
              Beim Besuch dieser Website werden automatisch folgende Daten in Server-Logdateien
              gespeichert:
            </p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>IP-Adresse des anfragenden Rechners (anonymisiert)</li>
              <li>Datum und Uhrzeit des Zugriffs</li>
              <li>Name und URL der abgerufenen Datei</li>
              <li>Verwendeter Browser und Betriebssystem</li>
              <li>Übertragene Datenmenge und HTTP-Statuscode</li>
            </ul>
            <p className="mt-3">
              Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse am sicheren
              und stabilen Betrieb der Website). Die Daten werden nicht mit anderen
              Datenquellen zusammengeführt und nach spätestens 7 Tagen gelöscht. Es besteht
              ein Auftragsverarbeitungsvertrag (AVV) mit 1&amp;1 IONOS SE.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-foreground mb-2">
              4. Kontaktaufnahme per E-Mail oder Telefon
            </h2>
            <p>
              Wenn Sie per E-Mail oder Telefon Kontakt aufnehmen, werden Ihre übermittelten
              Daten (Name, Kontaktdaten, Nachrichteninhalt) zum Zweck der Bearbeitung Ihrer
              Anfrage verarbeitet. Rechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO
              (Vertragsanbahnung) bzw. Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse).
              Die Daten werden nicht an Dritte weitergegeben und nach Abschluss der Anfrage
              gelöscht, sofern keine gesetzlichen Aufbewahrungspflichten bestehen.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-foreground mb-2">
              5. Cookies &amp; Tracking
            </h2>
            <p>
              Diese Website verwendet keine Cookies und setzt keinerlei Tracking- oder
              Analyse-Tools ein. Es werden keine personenbezogenen Daten für Werbezwecke
              verarbeitet.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-foreground mb-2">6. Ihre Rechte</h2>
            <p>
              Sie haben gegenüber uns folgende Rechte hinsichtlich Ihrer personenbezogenen
              Daten:
            </p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Recht auf Auskunft (Art. 15 DSGVO)</li>
              <li>Recht auf Berichtigung (Art. 16 DSGVO)</li>
              <li>Recht auf Löschung (Art. 17 DSGVO)</li>
              <li>Recht auf Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
              <li>Recht auf Widerspruch gegen die Verarbeitung (Art. 21 DSGVO)</li>
              <li>Recht auf Datenübertragbarkeit (Art. 20 DSGVO)</li>
            </ul>
            <p className="mt-3">
              Zur Ausübung Ihrer Rechte wenden Sie sich bitte an:{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="hover:text-primary transition-colors"
              >
                {CONTACT_EMAIL}
              </a>
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-foreground mb-2">
              7. Beschwerderecht bei der Aufsichtsbehörde
            </h2>
            <p>
              Sie haben das Recht, sich bei einer Datenschutz-Aufsichtsbehörde zu beschweren.
              Für Hessen ist dies:
            </p>
            <p className="mt-2">
              Der Hessische Beauftragte für Datenschutz und Informationsfreiheit<br />
              Postfach 3163<br />
              65021 Wiesbaden<br />
              <a
                href="https://www.datenschutz.hessen.de"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
              >
                www.datenschutz.hessen.de
              </a>
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-foreground mb-2">8. Aktualität</h2>
            <p>Stand: Februar 2026</p>
          </section>

        </div>
      </div>
    </div>
  );
};

export default Datenschutz;
