"use client";

import { motion } from "framer-motion";
import { Heart, Target, Eye, Award, Users, Clock } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5 },
  }),
};

const stagger = { visible: { transition: { staggerChildren: 0.1 } } };

const values = [
  {
    icon: Heart,
    title: "Made with Love",
    desc: "Every item is crafted with passion and the finest ingredients",
    gradient: "from-red-500 to-pink-500",
  },
  {
    icon: Award,
    title: "Quality First",
    desc: "We never compromise on taste, freshness, or hygiene standards",
    gradient: "from-yellow-500 to-orange-500",
  },
  {
    icon: Users,
    title: "Community Focus",
    desc: "Proudly serving the Pocharam & Anurag University community",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: Clock,
    title: "Always Fresh",
    desc: "Baked and prepared fresh every day, morning to midnight",
    gradient: "from-green-500 to-emerald-500",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-primary/10 via-accent/5 to-transparent dark:from-dark-card dark:via-dark dark:to-dark py-20 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="text-center max-w-3xl mx-auto"
          >
            <motion.div
              variants={fadeUp}
              custom={0}
              className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/10 rounded-full text-primary text-sm font-medium mb-6"
            >
              <span>🧁</span> Our Story
            </motion.div>

            <motion.h1
              variants={fadeUp}
              custom={1}
              className="text-4xl md:text-5xl font-extrabold leading-tight"
            >
              About{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                Moksha Bakers
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              custom={2}
              className="text-gray-600 dark:text-gray-400 text-lg mt-6 leading-relaxed"
            >
              మోక్ష బేకర్స్ & ఫాస్ట్ ఫుడ్ — Born from a love for food and
              community, Moksha Bakers & Fast Food has become the go-to
              destination for students, families, and food lovers near Anurag
              University, Hyderabad.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white dark:bg-dark-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left — illustration */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="relative w-full aspect-square max-w-md mx-auto">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl rotate-3" />
                <div className="relative bg-gradient-to-br from-orange-100 to-amber-50 dark:from-dark-surface dark:to-dark rounded-3xl w-full h-full flex items-center justify-center overflow-hidden">
                  <div className="text-center">
                    <span className="text-[120px] block">🏪</span>
                    <p className="text-2xl font-bold text-primary mt-2">
                      Moksha Bakers
                    </p>
                    <p className="text-gray-500 text-sm">Since 2020</p>
                  </div>
                </div>
                {/* Decorative food emojis */}
                {["🍰", "🍕", "☕", "🥐"].map((e, i) => (
                  <motion.span
                    key={i}
                    animate={{ y: [0, -10, 0] }}
                    transition={{
                      repeat: Infinity,
                      duration: 2 + i * 0.5,
                      ease: "easeInOut",
                    }}
                    className={`absolute text-3xl ${
                      i === 0
                        ? "-top-3 -right-3"
                        : i === 1
                        ? "-bottom-3 -right-3"
                        : i === 2
                        ? "-top-3 -left-3"
                        : "-bottom-3 -left-3"
                    }`}
                  >
                    {e}
                  </motion.span>
                ))}
              </div>
            </motion.div>

            {/* Right — story text */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
            >
              <motion.h2
                variants={fadeUp}
                custom={0}
                className="text-3xl md:text-4xl font-extrabold mb-6"
              >
                Our Journey
              </motion.h2>

              <motion.p
                variants={fadeUp}
                custom={1}
                className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4"
              >
                What started as a small bakery on Venkatapur Road has grown into
                a beloved neighborhood spot for thousands. We opened our doors
                with a simple mission: to serve delicious, fresh, and affordable
                food to the vibrant community around Anurag University.
              </motion.p>

              <motion.p
                variants={fadeUp}
                custom={2}
                className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4"
              >
                From our famous butter croissants and cakes to sizzling burgers
                and refreshing cold coffee, every item on our menu is prepared
                with the freshest ingredients and served with warmth. Our
                customers are our family, and their smiles are our greatest
                reward.
              </motion.p>

              <motion.p
                variants={fadeUp}
                custom={3}
                className="text-gray-600 dark:text-gray-400 leading-relaxed"
              >
                Today, Moksha Bakers & Fast Food is more than just a restaurant —
                it&apos;s a gathering place where students grab their morning chai,
                families celebrate with our cakes, and friends share a pizza
                after class. We&apos;re proud to be part of this wonderful
                community.
              </motion.p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gray-50 dark:bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-12"
          >
            <motion.h2
              variants={fadeUp}
              custom={0}
              className="text-3xl md:text-4xl font-extrabold"
            >
              Mission & Vision
            </motion.h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-8 rounded-2xl bg-white dark:bg-dark-card border border-gray-100 dark:border-gray-800 shadow-sm"
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-4">
                <Target size={28} className="text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">Our Mission</h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                To bring joy through food by serving freshly baked goods and
                delicious fast food at affordable prices, creating a welcoming
                space where everyone feels at home.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-8 rounded-2xl bg-white dark:bg-dark-card border border-gray-100 dark:border-gray-800 shadow-sm"
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mb-4">
                <Eye size={28} className="text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">Our Vision</h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                To become Hyderabad&apos;s most loved neighborhood bakery &
                fast food chain, expanding our reach while keeping the soul of
                home-cooked food and community connection alive.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white dark:bg-dark-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-12"
          >
            <motion.h2
              variants={fadeUp}
              custom={0}
              className="text-3xl md:text-4xl font-extrabold"
            >
              What We Stand For
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                variants={fadeUp}
                custom={i}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group relative p-6 rounded-2xl bg-gray-50 dark:bg-dark-surface border border-gray-100 dark:border-gray-800 text-center overflow-hidden"
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${v.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                />
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${v.gradient} flex items-center justify-center mx-auto mb-4`}
                >
                  <v.icon size={24} className="text-white" />
                </div>
                <h3 className="font-bold mb-2">{v.title}</h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm">
                  {v.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
