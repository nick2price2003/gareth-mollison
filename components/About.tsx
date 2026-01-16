"use client";

const About = () => {
  return (
    <section id="about" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-16">
            <span className="text-sm font-medium text-primary uppercase tracking-wider">
              About Me
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-foreground mt-4">
              A Holistic Approach to Mental Wellness
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Image placeholder */}
            <div className="aspect-[4/5] bg-sage-light rounded-2xl overflow-hidden">
              <div className="w-full h-full bg-gradient-to-br from-sage-light to-sage/20 flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-24 h-24 rounded-full bg-primary/10 mx-auto mb-4 flex items-center justify-center">
                    <span className="text-3xl font-serif text-primary">Dr</span>
                  </div>
                  <p className="text-muted-foreground text-sm">
                    Professional Photo
                  </p>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="space-y-6">
              <p className="text-lg text-foreground leading-relaxed">
                With over 15 years of experience in psychiatry and clinical
                hypnotherapy, I believe in treating the whole person—not just
                the symptoms.
              </p>

              <p className="text-muted-foreground leading-relaxed">
                My practice combines evidence-based psychiatric treatment with
                the transformative power of clinical hypnosis. This integrated
                approach allows me to address mental health concerns from
                multiple angles, helping you achieve lasting positive change.
              </p>

              <p className="text-muted-foreground leading-relaxed">
                Whether you&#39;re dealing with anxiety, depression, trauma, or
                seeking personal growth, I&#39;m here to guide you on your journey
                toward emotional well-being and inner peace.
              </p>

              <div className="pt-4 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <span className="text-foreground">
                    Board Certified Psychiatrist
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <span className="text-foreground">
                    Certified Clinical Hypnotherapist
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <span className="text-foreground">
                    15+ Years of Experience
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
