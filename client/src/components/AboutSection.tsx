import aboutImage from "@assets/generated_images/shravan-drums.jpg";

export default function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-32 bg-muted/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="order-2 lg:order-1">
            <p
              className="text-primary font-semibold text-sm uppercase tracking-wider mb-3"
              data-testid="text-about-label"
            >
              About Me
            </p>
            <h2
              className="font-display font-bold text-4xl md:text-5xl mb-6"
              data-testid="text-about-title"
            >
              From beats to bytes, Rhythm is how I connect
            </h2>
            <div className="space-y-4 text-lg text-foreground/90">
              <p data-testid="text-about-paragraph-1">
                Hey! I’m Shravan — a musician, drummer, and tech enthusiast who
                loves blending creativity with technology. Music has always been
                a huge part of my life, from performing at festivals like the
                Atlanta India Festival, Access Life America, Senior Living
                Homes, GAMA, ATM, GATS to leading youth bands and teaching
                others how to play instruments like guitar and piano.
              </p>
              <p data-testid="text-about-paragraph-2">
                Beyond performing, I’m passionate about the technical side of
                music. I’ve been developing custom AI-powered software that
                helps musicians mix, record, and produce more efficiently. It’s
                my way of combining coding and sound to make the creative
                process smoother and smarter.
              </p>
              <p data-testid="text-about-paragraph-3">
                For me, music isn’t just about performing — it’s about
                connection. It’s about bringing people together, creating
                something meaningful, and constantly pushing boundaries through
                rhythm, design, and innovation.
              </p>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <div className="relative">
              <div className="aspect-[4/5] rounded-lg overflow-hidden">
                <img
                  src={aboutImage}
                  alt="Student drummer portrait"
                  className="w-full h-full object-cover"
                  data-testid="img-about-portrait"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-primary/10 rounded-lg -z-10" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
