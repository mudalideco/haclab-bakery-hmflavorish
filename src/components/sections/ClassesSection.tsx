"use client";

import { motion } from "framer-motion";
import { GraduationCap, Users, Award, ArrowRight } from "lucide-react";

const features = [
  {
    icon: <GraduationCap size={28} />,
    stat: "Beginner-Friendly",
    desc: "No experience needed. Learn from master bakers in a hands-on, supportive environment.",
  },
  {
    icon: <Users size={28} />,
    stat: "Community Focus",
    desc: "Our classes create real job opportunities and empower local entrepreneurs in Kampala.",
  },
  {
    icon: <Award size={28} />,
    stat: "Certification",
    desc: "Earn a certificate of completion and gain skills that open doors in the baking industry.",
  },
];

export default function ClassesSection() {
  return (
    <section id="classes" className="py-20 lg:py-28 bg-muted relative overflow-hidden">
      {/* Decorative bg */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="text-primary font-semibold text-sm tracking-wider uppercase">
            Skill Building
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mt-3 mb-4 leading-tight">
            Learn to Bake with{" "}
            <span className="text-secondary">Purpose</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Our baking classes go beyond recipes — we teach skills that create
            livelihoods. Join our community and turn your passion for baking
            into a career.
          </p>
        </motion.div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 mb-12">
          {features.map((feature, index) => (
            <motion.div
              key={feature.stat}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl p-6 lg:p-8 shadow-sm border border-border/50 hover:shadow-lg transition-all"
            >
              <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-5">
                {feature.icon}
              </div>
              <h3 className="font-heading text-xl font-bold text-foreground mb-2">
                {feature.stat}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-primary rounded-2xl p-8 lg:p-12 text-center text-primary-foreground"
        >
          <h3 className="font-heading text-2xl sm:text-3xl font-bold mb-3">
            Ready to Start Your Baking Journey?
          </h3>
          <p className="text-primary-foreground/80 mb-6 max-w-lg mx-auto">
            Sign up for our next class. Spaces are limited to ensure
            personalized attention.
          </p>
          <a
            href="tel:+256756619106"
            className="inline-flex items-center gap-2 bg-white text-primary px-8 py-3.5 rounded-full text-base font-semibold hover:bg-white/90 transition-all"
          >
            <span>Enroll Today</span>
            <ArrowRight size={18} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
