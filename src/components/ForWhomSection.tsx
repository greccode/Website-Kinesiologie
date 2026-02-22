import SectionDivider from "./SectionDivider";

const ForWhomSection = () => {
  return (
    <section id="fuer-wen" className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          {/* Headline */}
          <h2 className="font-script text-3xl md:text-4xl lg:text-5xl text-primary mb-6 md:mb-8 px-2">
            Für wen ist Kinesiologie geeignet?
          </h2>

          {/* Description */}
          <p className="text-lg md:text-xl lg:text-2xl text-foreground/85 font-light">
            für alle, die ihr Wohlbefinden stärken wollen.
          </p>

          {/* Divider */}
          <SectionDivider className="mt-10 md:mt-12" />
        </div>
      </div>
    </section>
  );
};

export default ForWhomSection;
