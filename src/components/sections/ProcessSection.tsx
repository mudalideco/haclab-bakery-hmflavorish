"use client";

import { motion } from "framer-motion";
import { Phone, ClipboardCheck, Cake, Truck } from "lucide-react";

const steps = [
  {
    icon: <Phone size={28} />,
    step: "01",
    title: "Reach Out",
    desc: "Call or message us with your order. Tell us what you need — bread, pastries, cakes, or a custom creation.",
  },
  {
    icon: <ClipboardCheck size={28} />,
    step: "02",
    title: "We Plan It",
    desc: "We discuss your preferences, dietary needs, and deadline. For custom cakes, we design it together.",
  },
  {
    icon: <Cake size={28} />,
    step: "03",
    title: "Freshly Baked",
    desc: "We bake your order fresh on the day of pickup or delivery using the finest ingredients.",
  },
  {
    icon: <Truck size={28} />,
    step: "04",
    title: "Pick Up or Delivered",
    desc: "Collect from our Nsambya location or arrange delivery within Kampala. Freshness guaranteed.",
  },
];

export default function ProcessSection() {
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
            How It Works
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mt-3 mb-4 leading-tight">
            From Your Craving to{" "}
            <span className="text-secondary">Your Table</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Ordering from us is simple. Four easy steps from the first call to
            enjoying fresh-baked goodness.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid md:grid-cols-4 gap-6 lg:gap-8 relative">
          {/* Connecting line */}
          <div className="hidden md:block absolute top-12 left-[12.5%] right-[12.5%] h-0.5 bg-border">
            <div className="h-full w-0 bg-primary transition-all duration-1000" />
          </div>

          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative text-center"
            >
              <div className="w-24 h-24 bg-white border-2 border-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-sm relative z-10">
                <div className="text-primary">{step.icon}</div>
              </div>
              <span className="text-xs font-bold text-primary tracking-widest">
                {step.step}
              </span>
              <h3 className="font-heading text-lg font-bold text-foreground mt-1 mb-2">
                {step.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed max-w-xs mx-auto">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
