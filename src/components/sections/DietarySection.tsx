"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";

const dietaryOptions = [
  {
    title: "Gluten-Free Breads",
    desc: "Our gluten-free loaves are made with alternative flours like rice, sorghum, and teff — delicious and celiac-friendly.",
  },
  {
    title: "Gluten-Free Pastries",
    desc: "Flaky, buttery pastries remade without gluten so everyone can enjoy that perfect morning treat.",
  },
  {
    title: "Vegan Cakes",
    desc: "Rich, moist cakes made without eggs or dairy. No one will guess they're vegan.",
  },
  {
    title: "Vegan Cookies & Muffins",
    desc: "Plant-based cookies and muffins that are every bit as indulgent as the originals.",
  },
  {
    title: "Sugar-Free Options",
    desc: "Sweetened naturally with fruits and alternatives — perfect for health-conscious customers.",
  },
  {
    title: "Nut-Free Bakes",
    desc: "Prepared with care in a dedicated space for customers with nut allergies.",
  },
];

export default function DietarySection() {
  return (
    <section className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-primary font-semibold text-sm tracking-wider uppercase">
              Inclusive Baking
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mt-3 mb-6 leading-tight">
              Good Food for{" "}
              <span className="text-secondary">Everyone</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              At H&M Flavorish, we believe everyone deserves delicious baked
              goods. That&apos;s why we offer a wide range of gluten-free, vegan,
              sugar-free, and nut-free options — all made with the same care and
              quality as our regular bakes.
            </p>

            <div className="space-y-3">
              {dietaryOptions.map((option, i) => (
                <motion.div
                  key={option.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2
                    className="text-primary shrink-0 mt-0.5"
                    size={20}
                  />
                  <div>
                    <span className="font-semibold text-foreground">
                      {option.title}
                    </span>
                    <p className="text-sm text-muted-foreground">
                      {option.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Visual */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="bg-muted rounded-2xl aspect-square overflow-hidden relative">
                  <Image
                    src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=600&auto=format&fit=crop"
                    alt="Fresh salad bowl - vegan options"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 50vw, 25vw"
                  />
                </div>
                <div className="bg-primary/5 rounded-2xl p-5">
                  <p className="font-heading text-3xl font-bold text-primary">
                    100%
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Baked from scratch daily
                  </p>
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="bg-primary/5 rounded-2xl p-5">
                  <p className="font-heading text-3xl font-bold text-primary">
                    10+
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Dietary-friendly options
                  </p>
                </div>
                <div className="bg-muted rounded-2xl aspect-square overflow-hidden relative">
                  <Image
                    src="https://images.unsplash.com/photo-1517433670267-08bbd4be890f?q=80&w=600&auto=format&fit=crop"
                    alt="Gluten-free baked goods"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 50vw, 25vw"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
