import SectionDivider from "./SectionDivider";

const WhyMeSection = () => {
  return (
    <section id="ueber-mich" className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-script text-4xl md:text-5xl lg:text-6xl text-primary text-center mb-10 md:mb-14">
            Über mich
          </h2>

          <div className="space-y-5 text-base md:text-lg leading-relaxed text-foreground/85">
            <p>
              Ich heiße Sabine Holland, bin Jahrgang 74, Mutter von zwei Kindern
              und seit über 30 Jahren Erzieherin.
            </p>
            <p>
              Als ich Hilfe für meine Tochter suchte – die mündlichen
              Abiturprüfungen brachten sie in großen psychischen Stress, sie
              konnte nicht mehr klar denken, bekam immer wieder Weinanfälle und
              wollte sogar abbrechen – stieß ich auf eine Bekannte, die
              begleitende kinesiologische Begleitung lernte.
            </p>
            <p>
              Ich schickte meine Tochter zu ihr. Nach mehreren Sitzungen konnte
              sie die Prüfungen ohne Stress erfolgreich abschließen.
            </p>
            <p>
              Das war für mich sehr eindrucksvoll. So habe ich mich näher mit
              Kinesiologie beschäftigt und{" "}
              <strong>2021 selbst eine Ausbildung zur begleitenden Kinesiologin</strong>{" "}
              gemacht.
            </p>
            <p>
              Ich bin immer wieder begeistert, dass unser Körper selbst am besten
              weiß, was er braucht, um seine Energien wieder fließen zu lassen und
              Körper, Geist und Seele ins Gleichgewicht zu bringen.
            </p>
            <p className="text-primary font-medium">
              So, wie uns damals geholfen wurde, so helfe ich auch dir sehr gern.
            </p>
          </div>

          <SectionDivider className="mt-12 md:mt-16" />
        </div>
      </div>
    </section>
  );
};

export default WhyMeSection;
