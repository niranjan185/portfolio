import { motion } from "framer-motion";
import { Award, Trophy, Users } from "lucide-react";
import { achievements } from "../data/portfolio";

const iconMap = { certification: Award, achievement: Trophy, team: Users };

const cardStyles = [
  {
    gradient: "from-yellow-500/10 to-orange-500/10",
    border: "border-yellow-400/20",
    iconBg: "bg-yellow-400/10",
    iconBorder: "border-yellow-400/20",
    iconText: "text-yellow-400",
    glow: "rgba(250,204,21,0.1)",
  },
  {
    gradient: "from-blue-500/10 to-violet-500/10",
    border: "border-blue-400/20",
    iconBg: "bg-blue-400/10",
    iconBorder: "border-blue-400/20",
    iconText: "text-blue-400",
    glow: "rgba(96,165,250,0.1)",
  },
  {
    gradient: "from-purple-500/10 to-pink-500/10",
    border: "border-purple-400/20",
    iconBg: "bg-purple-400/10",
    iconBorder: "border-purple-400/20",
    iconText: "text-purple-400",
    glow: "rgba(168,85,247,0.1)",
  },
];

export default function Achievements() {
  return (
    <section id="achievements" className="section-padding max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="text-center mb-14"
      >
        <p className="section-label">Recognition</p>
        <h2 className="text-4xl font-bold">
          Achievements &amp;{" "}
          <span className="gradient-text">Certifications</span>
        </h2>
        <div className="glow-divider mt-4" />
      </motion.div>

      <div className="grid sm:grid-cols-3 gap-5 max-w-4xl mx-auto">
        {achievements.map((item, i) => {
          const Icon = iconMap[item.type] || Trophy;
          const s = cardStyles[i % cardStyles.length];
          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: i * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{
                y: -7,
                boxShadow: `0 20px 52px ${s.glow}`,
                transition: { type: "spring", stiffness: 280, damping: 22 },
              }}
              className={`relative overflow-hidden rounded-2xl border ${s.border} p-5 flex flex-col gap-3 group`}
              style={{
                background: "rgba(255,255,255,0.03)",
                backdropFilter: "blur(12px)",
              }}
            >
              {/* Gradient bg on hover */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${s.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}
              />

              {/* Top shimmer */}
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <motion.div
                whileHover={{ rotate: 10, scale: 1.12 }}
                transition={{ type: "spring", stiffness: 300 }}
                className={`relative z-10 w-11 h-11 rounded-xl ${s.iconBg} border ${s.iconBorder} ${s.iconText} flex items-center justify-center`}
              >
                <Icon size={18} />
              </motion.div>

              <div className="relative z-10">
                <p className="font-semibold text-sm leading-snug mb-1 text-white">
                  {item.title}
                </p>
                <p className="text-xs text-white/45">{item.issuer}</p>
                <p className="text-xs text-white/25 mt-0.5">{item.year}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
