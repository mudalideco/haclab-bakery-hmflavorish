"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function AboutSection() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-surface">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=800&auto=format&fit=crop"
                alt="H&M Flavorish Bakery - Artisan baker at work"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2D1810]/20 to-transparent" />
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground rounded-xl p-5 shadow-xl hidden lg:block">
              <p className="font-heading text-3xl font-bold">2023</p>
              <p className="text-sm text-primary-foreground/80">
                Established
              </p>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-primary font-semibold text-sm tracking-wider uppercase">
              Our Story
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mt-3 mb-6 leading-tight">
              Baking Joy, One{" "}
              <span className="text-secondary">Loaf at a Time</span>
            </h2>

            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                H&M Flavorish Bakery was founded in 2023 by Ainembabazi Mari in
                the heart of Nsambya, Makindye. What started as a passion for
                home baking has grown into a beloved neighborhood bakery known
                for quality, taste, and heart.
              </p>
              <p>
                We believe in the power of fresh, honest ingredients. Every loaf
                of bread, every pastry, and every cake that leaves our kitchen
                is made from scratch using the finest locally sourced
                ingredients. No shortcuts, no preservatives — just pure baking
                love.
              </p>
              <p>
                Beyond serving delicious treats, we are committed to empowering
                our community through baking classes that create real job
                opportunities. We also cater to everyone with a full range of
                gluten-free and vegan options.
              </p>
            </div>

            {/* Signature qualities */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-8">
              {[
                { icon: "🥖", label: "Artisan Breads" },
                { icon: "🧁", label: "Handcrafted Cakes" },
                { icon: "🌾", label: "Gluten-Free" },
                { icon: "🌱", label: "Vegan Options" },
                { icon: "👩‍🍳", label: "Baking Classes" },
                { icon: "❤️", label: "Made with Love" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-2 bg-muted rounded-lg px-3 py-2.5"
                >
                  <span className="text-lg">{item.icon}</span>
                  <span className="text-sm font-medium text-foreground">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
