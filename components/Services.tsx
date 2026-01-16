"use client";

import { Brain, Sparkles, Heart, Shield } from "lucide-react";

const services = [
  {
    icon: Brain,
    title: "Psychiatric Evaluation",
    description:
      "Comprehensive mental health assessments to understand your unique needs and develop personalized treatment plans.",
  },
  {
    icon: Sparkles,
    title: "Clinical Hypnotherapy",
    description:
      "Evidence-based hypnosis techniques to help overcome anxiety, phobias, habits, and unlock your subconscious potential.",
  },
  {
    icon: Heart,
    title: "Therapy & Counseling",
    description:
      "Supportive talk therapy sessions combining multiple therapeutic approaches tailored to your healing journey.",
  },
  {
    icon: Shield,
    title: "Medication Management",
    description:
      "When appropriate, careful prescription and monitoring of medications as part of a comprehensive treatment approach.",
  },
];

const Services = () => {
  return (
    <section id="services" className="py-20 md:py-32 bg-card">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-16">
            <span className="text-sm font-medium text-primary uppercase tracking-wider">
              Services
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-foreground mt-4">
              How I Can Help You
            </h2>
            <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
              Combining traditional psychiatric care with the healing power of
              clinical hypnosis for a truly integrative approach to mental
              wellness.
            </p>
          </div>

          {/* Services grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-background rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-sage-light flex items-center justify-center mb-6">
                  <service.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-serif text-foreground mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
