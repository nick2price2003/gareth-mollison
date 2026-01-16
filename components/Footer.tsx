"use client";

import { Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-background py-16">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 mb-12">
            {/* Brand */}
            <div>
              <h3 className="font-serif text-2xl mb-4">Gareth Mollison</h3>
              <p className="text-background/70 leading-relaxed">
                Integrating psychiatric care with clinical hypnotherapy for
                comprehensive mental wellness.
              </p>
            </div>

            {/* Contact Info */}
            <div className="space-y-4">
              <h4 className="font-medium text-sm uppercase tracking-wider mb-4">
                Get in Touch
              </h4>
              <div className="flex items-center gap-3 text-background/70">
                <Mail className="w-5 h-5" />
                <a
                  href="mailto:hypno@gareth-mollison.com"
                  className="hover:text-background transition-colors"
                >
                  hypno@gareth-mollison.com
                </a>
              </div>
              <div className="flex items-center gap-3 text-background/70">
                <Phone className="w-5 h-5" />
                <a
                  href="tel:+1234567890"
                  className="hover:text-background transition-colors"
                >
                  (123) 456-7890
                </a>
              </div>
              <div className="flex items-start gap-3 text-background/70">
                <MapPin className="w-5 h-5 mt-0.5" />
                <span>
                  123 Fake Street
                  <br />
                  London
                </span>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-background/20 pt-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-background/50 text-sm">
                © {currentYear} Gareth Mollison. All rights reserved.
              </p>
              <div className="flex items-center gap-6 text-sm">
                <a
                  href="#"
                  className="text-background/50 hover:text-background transition-colors"
                >
                  Privacy Policy
                </a>
                <a
                  href="#"
                  className="text-background/50 hover:text-background transition-colors"
                >
                  Terms of Service
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
