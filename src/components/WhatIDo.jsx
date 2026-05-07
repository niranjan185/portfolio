import { motion } from "framer-motion";
import { whatIDo } from "../data/portfolio";

const cardGradients = [
  "from-blue-500/10 to-violet-500/10",
  "from-violet-500/10 to-purple-500/10",
  "from-purple-500/10 to-pink-500/10",
];
const cardBorders = [
  "border-blue-400/20",
  "border-violet-400/20",
  "border-purple-400/20",
];
const cardGlows = [
  "rgba(96,165,250,0.1)",
  "rgba(139,92,246,0.1)",
  "rgba(168,85,247,0.1)",
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.13, delayChildren: 0.1 } },
};
const card = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function WhatIDo() {
  return (
    <section id="whatido" className="section-padding max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="text-center mb-14"
      >
        <p className="section-label">Focus</p>
        <h2 className="text-4xl font-bold">
          What I <span className="gradient-text">Do</span>
        </h2>
        <div className="glow-divider mt-4" />
      </motion.div>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-60px" }}
        className="grid sm:grid-cols-3 gap-6"
      >
        {whatIDo.map((item, i) => (
          <motion.div
            key={item.title}
            variants={card}
            whileHover={{
              y: -8,
              boxShadow: `0 24px 56px ${cardGlows[i]}`,
              transition: { type: "spring", stiffness: 280, damping: 22 },
            }}
            className={`relative overflow-hidden rounded-2xl border ${cardBorders[i]} p-7 flex flex-col gap-4 group`}
            style={{
              background: "rgba(255,255,255,0.03)",
              backdropFilter: "blur(12px)",
            }}
          >
            {/* Gradient bg */}
            <div
              className={`absolute inset-0 bg-gradient-to-br ${cardGradients[i]} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}
            />

            {/* Top shimmer line */}
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            {/* Icon circle */}
            <div className="relative z-10 w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform duration-300">
              {item.icon}
            </div>

            <h3 className="relative z-10 font-semibold text-base text-white group-hover:text-blue-300 transition-colors duration-300">
              {item.title}
            </h3>
            <p className="relative z-10 text-sm text-white/50 leading-relaxed group-hover:text-white/70 transition-colors duration-300">
              {item.desc}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
