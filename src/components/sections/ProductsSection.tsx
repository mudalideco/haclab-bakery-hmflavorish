"use client";

import { motion } from "framer-motion";
import { Package, Cake, CroissantIcon as Croissant, Cookie, Heart, Sparkles } from "lucide-react";

const products = [
  {
    icon: <Package size={28} />,
    title: "Fresh Breads",
    desc: "Artisan loaves baked daily — white, whole wheat, sourdough, and specialty breads with the perfect crust.",
  },
  {
    icon: <Croissant size={28} />,
    title: "Pastries",
    desc: "Flaky croissants, buttery Danishes, savory pies, and sweet turnovers — made from scratch each morning.",
  },
  {
    icon: <Cake size={28} />,
    title: "Celebration Cakes",
    desc: "Custom birthday cakes, wedding cakes, and occasion cakes designed to your taste and theme.",
  },
  {
    icon: <Cookie size={28} />,
    title: "Cookies & Treats",
    desc: "Crunchy cookies, brownies, muffins, and bite-sized delights perfect for any time of day.",
  },
  {
    icon: <Heart size={28} />,
    title: "Specialty Pies",
    desc: "Sweet and savory pies — fruit pies, meat pies, and our signature Ugandan-inspired flavours.",
  },
  {
    icon: <Sparkles size={28} />,
    title: "Custom Orders",
    desc: "Need something unique? We custom-bake for events, corporate orders, and special dietary needs.",
  },
];

const containerVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function ProductsSection() {
  return (
    <section id="products" className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="text-primary font-semibold text-sm tracking-wider uppercase">
            What We Bake
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mt-3 mb-4 leading-tight">
            Our Delicious{" "}
            <span className="text-secondary">Selection</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            From daily bread to celebration cakes — every item is baked fresh
            with premium ingredients and a whole lot of love.
          </p>
        </motion.div>

        {/* Products Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {products.map((product) => (
            <motion.div
              key={product.title}
              variants={itemVariants}
              className="group bg-white border border-border rounded-2xl p-6 lg:p-8 hover:shadow-lg hover:border-primary/20 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-5 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                {product.icon}
              </div>
              <h3 className="font-heading text-xl font-bold text-foreground mb-3">
                {product.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {product.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-12"
        >
          <a
            href="tel:+256756619106"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3.5 rounded-full text-base font-semibold hover:bg-primary/90 transition-all hover:shadow-lg"
          >
            <Package size={18} />
            <span>Place Your Order</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
