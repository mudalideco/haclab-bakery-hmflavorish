"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Grace N.",
    role: "Regular Customer",
    text: "The best bread in Makindye! I drive from Bukoto just to get their sourdough. Absolutely worth it every time.",
    rating: 5,
  },
  {
    name: "Samuel O.",
    role: "Wedding Client",
    text: "They made our wedding cake and it was nothing short of spectacular. Beautiful design and incredibly moist. Thank you, Mari!",
    rating: 5,
  },
  {
    name: "Patience K.",
    role: "Baking Class Graduate",
    text: "I took their baking class and now run my own small pastry business from home. Life-changing skills and wonderful teachers.",
    rating: 5,
  },
  {
    name: "David M.",
    role: "Local Business Owner",
    text: "We order pastries for our office every week. Always fresh, always delicious. H&M Flavorish never disappoints.",
    rating: 5,
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-20 lg:py-28 bg-surface">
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
            Testimonials
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mt-3 mb-4 leading-tight">
            What Our Customers{" "}
            <span className="text-secondary">Say</span>
          </h2>
        </motion.div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white border border-border rounded-2xl p-6 lg:p-8 relative"
            >
              <Quote
                className="absolute top-6 right-6 text-primary/10"
                size={48}
              />
              {/* Stars */}
              <div className="flex items-center gap-0.5 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className="fill-secondary text-secondary"
                  />
                ))}
              </div>

              <p className="text-muted-foreground leading-relaxed mb-6 italic">
                &ldquo;{t.text}&rdquo;
              </p>

              <div>
                <p className="font-heading font-bold text-foreground">
                  {t.name}
                </p>
                <p className="text-sm text-muted-foreground">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
