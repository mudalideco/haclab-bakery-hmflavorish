"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "Do you take custom orders?",
    a: "Absolutely! Custom orders are our specialty. Whether it's a wedding cake, birthday cake, or corporate event, just give us a call or send us an email and we'll bring your vision to life.",
  },
  {
    q: "How far in advance should I order?",
    a: "For breads and pastries, 24 hours' notice is ideal. For custom cakes and large orders, we recommend at least 3–5 days in advance, especially during peak seasons.",
  },
  {
    q: "Do you offer gluten-free and vegan options?",
    a: "Yes! We have a full range of gluten-free breads, pastries, and cakes as well as vegan treats. We believe everyone deserves delicious baked goods.",
  },
  {
    q: "Do you deliver?",
    a: "Yes, we offer delivery within Kampala. Delivery fees depend on your location. Contact us to arrange delivery for your order.",
  },
  {
    q: "Can I visit the bakery to place an order?",
    a: "Of course! We're located in Nsambya Ave Maria, Makindye. Drop by during our opening hours and our team will help you with your order.",
  },
  {
    q: "What baking classes do you offer?",
    a: "We offer beginner to intermediate baking classes covering bread making, cake decoration, pastry techniques, and more. Classes are designed to teach practical skills for personal enjoyment or small business start-up.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-20 lg:py-28 bg-muted">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <span className="text-primary font-semibold text-sm tracking-wider uppercase">
              FAQ
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mt-3 leading-tight">
              Got{" "}
              <span className="text-secondary">Questions?</span>
            </h2>
          </motion.div>

          {/* FAQ Items */}
          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="bg-white border border-border rounded-xl overflow-hidden"
              >
                <button
                  onClick={() =>
                    setOpenIndex(openIndex === index ? null : index)
                  }
                  className="w-full flex items-center justify-between p-5 text-left"
                  aria-expanded={openIndex === index}
                >
                  <span className="font-heading font-bold text-foreground pr-4">
                    {faq.q}
                  </span>
                  <ChevronDown
                    size={18}
                    className={`shrink-0 text-primary transition-transform duration-300 ${
                      openIndex === index ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-5 text-muted-foreground text-sm leading-relaxed">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
