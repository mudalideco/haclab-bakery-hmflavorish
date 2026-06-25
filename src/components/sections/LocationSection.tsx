"use client";

import { motion } from "framer-motion";
import { MapPin, Clock, Phone, Navigation } from "lucide-react";

export default function LocationSection() {
  return (
    <section id="location" className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="text-primary font-semibold text-sm tracking-wider uppercase">
            Visit Us
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mt-3 mb-4 leading-tight">
            Find Us in{" "}
            <span className="text-secondary">Nsambya</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Drop by our bakery in Ave Maria, Nsambya — we&apos;d love to meet
            you and share our fresh-baked treats.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Map Embed */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl overflow-hidden shadow-lg h-[350px] lg:h-[450px]"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.753789613837!2d32.5885!3d0.3054!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x177dbc5a3e9f2f3b%3A0x8e5f3b2c1a0d9e7f!2sNsambya%2C%20Kampala!5e0!3m2!1sen!2sug!4v1"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="H&M Flavorish Bakery Location - Nsambya, Makindye"
            />
          </motion.div>

          {/* Info Cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="space-y-5"
          >
            <div className="bg-white border border-border rounded-2xl p-6 flex items-start gap-4">
              <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                <MapPin size={20} className="text-primary" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-foreground mb-1">
                  Address
                </h3>
                <p className="text-muted-foreground text-sm">
                  Nsambya Ave Maria
                  <br />
                  Makindye, Kampala
                  <br />
                  Uganda
                </p>
                <a
                  href="https://maps.google.com/?q=Nsambya+Ave+Maria+Makindye+Kampala+Uganda"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-primary text-sm font-medium mt-2 hover:underline"
                >
                  <Navigation size={14} />
                  <span>Get Directions</span>
                </a>
              </div>
            </div>

            <div className="bg-white border border-border rounded-2xl p-6 flex items-start gap-4">
              <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                <Clock size={20} className="text-primary" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-foreground mb-1">
                  Opening Hours
                </h3>
                <div className="text-muted-foreground text-sm space-y-1">
                  <p>
                    <span className="font-medium text-foreground">Mon – Sat:</span> 7:00 AM – 7:00 PM
                  </p>
                  <p>
                    <span className="font-medium text-foreground">Sunday:</span> 8:00 AM – 5:00 PM
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white border border-border rounded-2xl p-6 flex items-start gap-4">
              <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                <Phone size={20} className="text-primary" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-foreground mb-1">
                  Call or WhatsApp
                </h3>
                <a
                  href="tel:+256756619106"
                  className="text-muted-foreground text-sm hover:text-primary transition-colors"
                >
                  +256 756 619 106
                </a>
                <br />
                <a
                  href="mailto:info.hmflavorishbakery1@gmail.com"
                  className="text-muted-foreground text-sm hover:text-primary transition-colors"
                >
                  info.hmflavorishbakery1@gmail.com
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
