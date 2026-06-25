"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Cake, Heart, Star } from "lucide-react";

const specialties = [
  {
    title: "Wedding Cakes",
    desc: "Elegant, multi-tiered wedding cakes that are as beautiful as they are delicious. Custom design consultation included.",
    image:
      "https://images.unsplash.com/photo-1535254973040-607b474cb50d?q=80&w=800&auto=format&fit=crop",
    icon: <Heart size={20} />,
  },
  {
    title: "Birthday Cakes",
    desc: "From kids' themed cakes to sophisticated adult designs — we bring your vision to life in buttercream and fondant.",
    image:
      "https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?q=80&w=800&auto=format&fit=crop",
    icon: <Star size={20} />,
  },
  {
    title: "Custom Events",
    desc: "Corporate events, anniversaries, graduation parties — we cater celebrations of every size with custom bakes.",
    image:
      "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?q=80&w=800&auto=format&fit=crop",
    icon: <Cake size={20} />,
  },
];

export default function SpecialtySection() {
  return (
    <section className="py-20 lg:py-28 bg-muted">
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
            Specialty Bakes
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mt-3 mb-4 leading-tight">
            Cakes for Every{" "}
            <span className="text-secondary">Celebration</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Whether it&apos;s a wedding, birthday, or corporate event, our custom
            cakes are designed to impress and delight.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid lg:grid-cols-3 gap-8">
          {specialties.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500"
            >
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 1024px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 text-primary font-semibold text-sm mb-2">
                  {item.icon}
                  <span>Specialty</span>
                </div>
                <h3 className="font-heading text-xl font-bold text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
