import SectionDivider from "./SectionDivider";

const sessionSteps = [
  "Wir klären in einem Gespräch dein Anliegen und deine Bedürfnisse und legen gemeinsam ein positives Ziel fest.",
  "Dein Anliegen wird in der kinesiologischen Sitzung behandelt. Gemeinsam spüren wir mit dem Muskeltest die Blockaden auf und erkennen Zusammenhänge zwischen deinem Verhalten und deinem Anliegen.",
  "Durch kinesiologische Techniken kommst du mit deinen eigenen Ressourcen der Selbstheilung in Kontakt – die Energieblockaden lösen sich, die Energie kann frei fließen.",
  "Nicht jedes Anliegen lässt sich nach einer einzigen Sitzung in Fluss bringen. Manchmal braucht es etwas Geduld. Oft ist es auch hilfreich, aus der Sitzung abgeleitete Techniken oder Übungen zu Hause weiterzuführen.",
];

const AboutSection = () => {
  return (
    <section id="kinesiologie" className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <SectionDivider />

          <h2 className="font-script text-4xl md:text-5xl lg:text-6xl text-primary text-center mb-4 md:mb-6">
            Kinesiologie
          </h2>

          <p className="text-center text-sm md:text-base text-muted-foreground italic mb-8 md:mb-10 px-2">
            die „Lehre der Bewegung" – zusammengesetzt aus{" "}
            <em>kinesis</em> = Bewegung und <em>Logos</em> = Lehre
          </p>

          <div className="space-y-4 text-base md:text-lg leading-relaxed text-foreground/85 mb-12 md:mb-16">
            <p>
              Die Kinesiologie spürt mit dem Muskeltest, als Biofeedback-System,
              die Stellen im Körper auf, an denen die Energie nicht frei fließen
              kann. Das kann auf physischer, emotionaler und mentaler Ebene sein.
            </p>
            <p>
              Um das Gleichgewicht im Körper wieder herzustellen und die
              Selbstheilungskräfte zu aktivieren, nutzt die Kinesiologie modernes
              westliches Wissen und traditionelles fernöstliches Wissen.
            </p>
          </div>

          <h3 className="font-script text-2xl md:text-3xl text-primary text-center mb-8 md:mb-10">
            Der Ablauf einer kinesiologischen Sitzung
          </h3>

          <ol className="space-y-5 md:space-y-6">
            {sessionSteps.map((step, i) => (
              <li
                key={i}
                className="flex items-start gap-4 md:gap-5 text-base md:text-lg text-foreground/85 leading-relaxed"
              >
                <span className="flex-shrink-0 w-7 h-7 md:w-8 md:h-8 rounded-full bg-primary/10 text-primary text-sm font-semibold flex items-center justify-center mt-0.5">
                  {i + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>

          <SectionDivider className="mt-12 md:mt-16" />
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
