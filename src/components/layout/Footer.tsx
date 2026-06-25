import { Phone, Mail, MapPin, Clock } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-footer text-footer-foreground">
      <div className="container mx-auto px-4 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <h3 className="font-heading text-2xl font-bold text-white mb-4">
              H&M{" "}
              <span className="text-secondary">Flavorish</span>
            </h3>
            <p className="text-footer-muted text-sm leading-relaxed mb-6">
              Fresh baked with love. Artisan bakery in Nsambya, Makindye,
              Kampala. Bringing joy through delicious baked goods since 2023.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg font-semibold text-white mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {["About", "Products", "Gallery", "Classes", "Contact"].map(
                (item) => (
                  <li key={item}>
                    <a
                      href={`#${item.toLowerCase()}`}
                      className="text-sm text-footer-muted hover:text-secondary transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading text-lg font-semibold text-white mb-4">
              Contact Us
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="tel:+256756619106"
                  className="flex items-start gap-3 text-sm text-footer-muted hover:text-secondary transition-colors"
                >
                  <Phone size={16} className="mt-0.5 shrink-0 text-secondary" />
                  <span>+256 756 619 106</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:info.hmflavorishbakery1@gmail.com"
                  className="flex items-start gap-3 text-sm text-footer-muted hover:text-secondary transition-colors"
                >
                  <Mail size={16} className="mt-0.5 shrink-0 text-secondary" />
                  <span className="break-all">
                    info.hmflavorishbakery1@gmail.com
                  </span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-sm text-footer-muted">
                  <MapPin size={16} className="mt-0.5 shrink-0 text-secondary" />
                  <span>
                    Nsambya Ave Maria, Makindye
                    <br />
                    Kampala, Uganda
                  </span>
                </div>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-heading text-lg font-semibold text-white mb-4">
              Opening Hours
            </h4>
            <ul className="space-y-2.5 text-sm text-footer-muted">
              <li className="flex items-start gap-3">
                <Clock size={16} className="mt-0.5 shrink-0 text-secondary" />
                <div>
                  <p className="text-white font-medium">Mon – Sat</p>
                  <p>7:00 AM – 7:00 PM</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock size={16} className="mt-0.5 shrink-0 text-secondary" />
                <div>
                  <p className="text-white font-medium">Sunday</p>
                  <p>8:00 AM – 5:00 PM</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-footer-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-footer-muted">
            &copy; {new Date().getFullYear()} H&M Flavorish Bakery. All rights
            reserved.
          </p>
          <p className="text-sm text-footer-muted">
            Powered by{" "}
            <a
              href="https://haclab.net"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline font-medium text-secondary hover:text-secondary/80 transition-colors"
            >
              Haclab Co Ltd
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
